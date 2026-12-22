// «ដាក់ពាក្យ» on jobs: apply with a CV (PDF / photo) or by writing the answers, and the poster's list.
// Table and counting function: supabase/migrations/20261222100000_job_applications.sql.
// A CV is personal: its file id is never sent to the browser and the file is only streamed to the
// poster of that job and to the applicant.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_APPLICATIONS_PER_HOUR = 20;

export function createJobApplications({ supabase, deleteTelegramMessage }) {
  const notReady = error => ['42P01', 'PGRST205', 'PGRST202', '42883'].includes(error?.code);

  // Adds application_count and save_count to job rows. Before the migration is run the rows stay as they are.
  async function withJobCounts(rows, idOf = row => row.id) {
    const ids = [...new Set((rows || []).map(idOf).filter(id => UUID.test(String(id || ''))))];
    if (!supabase || !ids.length) return rows;
    const { data, error } = await supabase.rpc('job_engagement_counts', { p_job_ids: ids });
    if (error) {
      if (!notReady(error)) console.error('Job counts failed:', error.message);
      return rows;
    }
    const counts = new Map((data || []).map(row => [String(row.job_id), row]));
    return rows.map(row => {
      const count = counts.get(String(idOf(row)));
      return count ? { ...row, application_count: Number(count.application_count) || 0, save_count: Number(count.save_count) || 0 } : row;
    });
  }

  // Deleting a job also deletes its applications (cascade); the CV files have to go from Telegram too.
  // Read the list before the job is deleted, call the returned function after.
  async function cvCleanupFor(jobId) {
    const { data, error } = await supabase.from('job_applications').select('cv_message_id').eq('job_id', jobId).not('cv_message_id', 'is', null);
    if (error) {
      if (!notReady(error)) console.error('CV list for deleted job failed:', error.message);
      return async () => {};
    }
    return async () => { for (const row of data || []) await deleteTelegramMessage(row.cv_message_id).catch(() => {}); };
  }

  return { withJobCounts, cvCleanupFor, notReady };
}

export function registerJobApplicationRoutes(app, {
  supabase, authenticate, upload, uploadToTelegram, documentUploadError, streamTelegramFile, deleteTelegramMessage, notifyUser, postingBlocked, applications
}) {
  const fail = (res, status, message) => res.status(status).json({ error: message });
  const text = (value, max) => String(value ?? '').trim().slice(0, max);
  const esc = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const problem = (res, label, error, message) => {
    console.error(label, error.message);
    return applications.notReady(error) ? fail(res, 503, 'មុខងារដាក់ពាក្យមិនទាន់រួចរាល់ទេ។ សូមព្យាយាមម្ដងទៀតពេលក្រោយ។') : fail(res, 500, message);
  };
  const countFor = async jobId => (await applications.withJobCounts([{ id: jobId }]))[0].application_count ?? null;

  async function ownJob(req, res) {
    if (!UUID.test(req.params.id)) { fail(res, 404, 'រកមិនឃើញការងារនេះទេ។'); return null; }
    const { data, error } = await supabase.from('jobs').select('id,title,user_id').eq('id', req.params.id).maybeSingle();
    if (error) throw error;
    // Same answer for «not found» and «not yours».
    if (!data || data.user_id !== req.user.id) { fail(res, 404, 'រកមិនឃើញការងារនេះទេ។'); return null; }
    return data;
  }

  app.post('/api/jobs/:id/applications', authenticate, upload.single('cv'), async (req, res) => {
    const jobId = req.params.id, body = req.body || {};
    if (!UUID.test(jobId)) return fail(res, 404, 'រកមិនឃើញការងារនេះទេ។');
    const kind = body.kind === 'form' ? 'form' : 'cv';
    const row = {
      job_id: jobId, applicant_id: req.user.id, kind,
      full_name: text(body.full_name, 120), phone: text(body.phone, 40), note: text(body.note, 1000),
      education: kind === 'form' ? text(body.education, 200) : '',
      experience: kind === 'form' ? text(body.experience, 2000) : '',
      skills: kind === 'form' ? text(body.skills, 500) : ''
    };
    if (row.full_name.length < 2) return fail(res, 400, 'សូមបំពេញឈ្មោះ។');
    if (!/^[+\d][\d\s\-().]{5,30}$/.test(row.phone)) return fail(res, 400, 'លេខទូរស័ព្ទមិនត្រឹមត្រូវទេ។');
    if (kind === 'form' && !row.experience) return fail(res, 400, 'សូមសរសេរបទពិសោធន៍ការងារ។');
    if (kind === 'cv' && !req.file) return fail(res, 400, 'សូមភ្ជាប់ CV ឬចុច «សរសេរផ្ទាល់»។');
    if (kind === 'cv' && documentUploadError(req.file)) return fail(res, 400, 'CV ត្រូវជា PDF ឬរូបភាព JPG, PNG, WEBP មិនលើស 20MB។');
    let stored = null;
    try {
      if (await postingBlocked(supabase, req.user.id)) return fail(res, 403, 'គណនីនេះមិនអាចដាក់ពាក្យបានទេ។');
      const { data: job, error: jobError } = await supabase.from('jobs').select('id,title,user_id,status,expires_at').eq('id', jobId).maybeSingle();
      if (jobError) throw jobError;
      if (!job || job.status !== 'active' || (job.expires_at && Date.parse(job.expires_at) <= Date.now())) return fail(res, 404, 'ការងារនេះលែងទទួលពាក្យហើយ។');
      if (job.user_id === req.user.id) return fail(res, 400, 'អ្នកមិនអាចដាក់ពាក្យលើការងារដែលអ្នកផុសខ្លួនឯងបានទេ។');
      const { data: mine, error: mineError } = await supabase.from('job_applications').select('id').eq('job_id', jobId).eq('applicant_id', req.user.id).maybeSingle();
      if (mineError) throw mineError;
      if (mine) return fail(res, 409, 'អ្នកបានដាក់ពាក្យលើការងារនេះរួចហើយ។');
      const { count, error: countError } = await supabase.from('job_applications').select('id', { count: 'exact', head: true })
        .eq('applicant_id', req.user.id).gte('created_at', new Date(Date.now() - 3600000).toISOString());
      if (countError) throw countError;
      if ((count || 0) >= MAX_APPLICATIONS_PER_HOUR) return fail(res, 429, 'អ្នកបានដាក់ពាក្យច្រើនពេក។ សូមព្យាយាមម្ដងទៀតក្រោយ 1 ម៉ោង។');

      if (kind === 'cv') {
        stored = await uploadToTelegram({ ...req.file, originalname: 'cv' }, 20 * 1024 * 1024, { allowPdf: true });
        Object.assign(row, { cv_file_id: stored.fileId, cv_message_id: stored.messageId, cv_mime_type: stored.mimeType });
      }
      const { data: saved, error } = await supabase.from('job_applications').insert(row).select('id,created_at').single();
      if (error) {
        if (stored) await deleteTelegramMessage(stored.messageId).catch(() => {});
        stored = null;
        // Two taps at once: the unique (job, person) rule keeps the first one.
        if (error.code === '23505') return fail(res, 409, 'អ្នកបានដាក់ពាក្យលើការងារនេះរួចហើយ។');
        throw error;
      }
      void Promise.resolve(notifyUser?.(job.user_id, '📄 <b>មានអ្នកដាក់ពាក្យថ្មី</b>\nការងារ៖ ' + esc(job.title) + '\nសូមចូលមើលក្នុង 7inOne › គណនី › ប្រកាសរបស់ខ្ញុំ។')).catch(() => {});
      return res.status(201).json({ data: { job_id: jobId, created_at: saved.created_at, viewed_at: null, application_count: await countFor(jobId) } });
    } catch (error) {
      return problem(res, 'Job application failed:', error, 'មិនអាចផ្ញើពាក្យបានទេ។ សូមព្យាយាមម្ដងទៀត។');
    }
  });

  // Jobs this person applied to (so the button reads «បានដាក់ពាក្យ») and whether the poster has looked.
  app.get('/api/me/job-applications', authenticate, async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    const { data, error } = await supabase.from('job_applications').select('job_id,created_at,viewed_at').eq('applicant_id', req.user.id).order('created_at', { ascending: false }).limit(500);
    if (error) return applications.notReady(error) ? res.json({ data: [] }) : problem(res, 'My job applications failed:', error, 'មិនអាចផ្ទុកពាក្យរបស់អ្នកបានទេ។');
    return res.json({ data: data || [] });
  });

  // The poster's list.
  app.get('/api/jobs/:id/applications', authenticate, async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    try {
      const job = await ownJob(req, res); if (!job) return;
      const { data, error } = await supabase.from('job_applications')
        .select('id,full_name,phone,kind,cv_mime_type,education,experience,skills,note,viewed_at,created_at')
        .eq('job_id', job.id).order('created_at', { ascending: false }).limit(500);
      if (error) throw error;
      return res.json({ data: data || [], job: { id: job.id, title: job.title } });
    } catch (error) { return problem(res, 'Job applicants failed:', error, 'មិនអាចផ្ទុកបញ្ជីអ្នកដាក់ពាក្យបានទេ។'); }
  });

  const markViewed = async (jobId, id) => {
    const { error } = await supabase.from('job_applications').update({ viewed_at: new Date().toISOString() }).eq('id', id).eq('job_id', jobId).is('viewed_at', null);
    if (error) throw error;
  };
  app.post('/api/jobs/:id/applications/:applicationId/viewed', authenticate, async (req, res) => {
    try {
      if (!UUID.test(req.params.applicationId)) return fail(res, 404, 'រកមិនឃើញពាក្យនេះទេ។');
      const job = await ownJob(req, res); if (!job) return;
      await markViewed(job.id, req.params.applicationId);
      return res.json({ success: true });
    } catch (error) { return problem(res, 'Mark application viewed failed:', error, 'មិនអាចបើកពាក្យនេះបានទេ។'); }
  });

  app.get('/api/jobs/:id/applications/:applicationId/cv', authenticate, async (req, res) => {
    try {
      if (!UUID.test(req.params.id) || !UUID.test(req.params.applicationId)) return fail(res, 404, 'រកមិនឃើញ CV នេះទេ។');
      const { data, error } = await supabase.from('job_applications').select('id,job_id,applicant_id,cv_file_id,cv_mime_type,jobs!inner(user_id)')
        .eq('id', req.params.applicationId).eq('job_id', req.params.id).maybeSingle();
      if (error) throw error;
      const poster = data?.jobs?.user_id === req.user.id;
      if (!data?.cv_file_id || (!poster && data.applicant_id !== req.user.id)) return fail(res, 404, 'រកមិនឃើញ CV នេះទេ។');
      await streamTelegramFile(data.cv_file_id, res, data.cv_mime_type || 'application/octet-stream', 'inline', 'private, no-store');
      // «បានមើល» only after the file really reached the poster.
      if (poster) await markViewed(data.job_id, data.id).catch(viewError => console.error('Mark CV viewed failed:', viewError.message));
      return;
    } catch (error) {
      if (res.headersSent) return;
      return problem(res, 'CV download failed:', error, 'មិនអាចបើក CV បានទេ។ សូមព្យាយាមម្ដងទៀត។');
    }
  });
}
