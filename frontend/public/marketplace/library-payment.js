/* Library paid access and KHQR payment flow.
   Loaded after app.js so it reuses the existing Marketplace session, API and reader. */
(() => {
  const tx = value => marketplaceUiText(value);
  const $id = id => document.getElementById(id);
  let selectedBook = null, paymentSettings = null, paymentType = 'book', accessCache = null;

  function translateUi() {
    if ($id('libraryPaymentTitle')) $id('libraryPaymentTitle').textContent = tx('សិទ្ធិអានសៀវភៅ');
    if ($id('libraryPaymentHistoryTitle')) $id('libraryPaymentHistoryTitle').textContent = tx('ប្រវត្តិបង់ប្រាក់');
    if ($id('libraryPaymentAdminTitle')) $id('libraryPaymentAdminTitle').textContent = tx('KHQR និងការទូទាត់សៀវភៅ');
    const options = document.querySelectorAll('[data-library-payment-type]');
    if (options[0]) options[0].innerHTML = '<b>' + esc(tx('ទិញសៀវភៅនេះ')) + '</b><small>' + esc(tx('បង់ម្ដង អានបានជារៀងរហូត')) + '</small>';
    if (options[1]) options[1].innerHTML = '<b>' + esc(tx('សមាជិកភាពប្រចាំខែ')) + '</b><small>' + esc(tx('អានសៀវភៅ Paid ទាំងអស់ដែលមានក្នុងគម្រោង')) + '</small>';
    const monthLabel = $id('libraryMembershipMonthsWrap')?.querySelector('.label');
    if (monthLabel) monthLabel.textContent = tx('រយៈពេលសមាជិកភាព');
    const months = $id('libraryMembershipMonths');
    if (months) [...months.options].forEach((o, i) => { o.textContent = tx(['១ ខែ','២ ខែ','៣ ខែ'][i] || o.textContent); });
    const amountLabel = document.querySelector('.library-payment-amount span');
    if (amountLabel) amountLabel.textContent = tx('ចំនួនត្រូវបង់');
    const warning = document.querySelector('.library-payment-warning');
    if (warning) warning.textContent = tx('សូមពិនិត្យឈ្មោះអ្នកទទួល KHQR នៅក្នុងកម្មវិធីធនាគារមុនបង់ប្រាក់។ រូបបង្កាន់ដៃតែមួយមុខមិនមែនជាភស្តុតាងថាប្រាក់បានចូលគណនីទេ។');
    const receiptLabel = document.querySelector('.library-payment-receipt span');
    if (receiptLabel) receiptLabel.textContent = tx('បង្ហោះបង្កាន់ដៃ (JPG / PNG / WEBP / PDF · មិនលើស 20MB)');
    if ($id('libraryPaymentSubmit')) $id('libraryPaymentSubmit').textContent = tx('ខ្ញុំបានបង់ប្រាក់ · ដាក់ស្នើបង្កាន់ដៃ');
    if ($id('libraryPaymentChat')) $id('libraryPaymentChat').innerHTML = '<span data-icon="chat" data-icon-size="17"></span> ' + esc(tx('ឆាតសួរ Admin អំពី KHQR'));
    if ($id('libraryPaymentChatTitle')) $id('libraryPaymentChatTitle').textContent = tx('ឆាតជាមួយ Admin');
    if ($id('libraryPaymentChatInput')) $id('libraryPaymentChatInput').placeholder = tx('សរសេរសារអំពីការទូទាត់ KHQR…');
    if ($id('libraryPaymentChatSend')) $id('libraryPaymentChatSend').textContent = tx('ផ្ញើសារ');
    const settingsHeading = document.querySelector('#libraryPaymentSettingsForm h3');
    if (settingsHeading) settingsHeading.textContent = tx('ការកំណត់ KHQR');
    const labels = document.querySelectorAll('#libraryPaymentSettingsForm label .label');
    if (labels[0]) labels[0].textContent = tx('តម្លៃសមាជិកភាព ១ ខែ (USD)');
    if (labels[1]) labels[1].textContent = tx('ឈ្មោះអ្នកទទួល KHQR');
    if (labels[2]) labels[2].textContent = tx('រូប KHQR សកម្ម');
    const save = document.querySelector('#libraryPaymentSettingsForm button[type="submit"]');
    if (save) save.textContent = tx('រក្សាទុកការកំណត់');
    const review = document.querySelector('.library-payment-review h3');
    if (review) review.textContent = tx('សំណើទូទាត់');
    if ($id('libraryPaymentReload')) $id('libraryPaymentReload').textContent = tx('ផ្ទុកឡើងវិញ');
    const accessLabel = document.querySelector('.book-pricing-fields > span');
    if (accessLabel) accessLabel.textContent = tx('សិទ្ធិចូលអាន');
    const access = $id('bookAccessType');
    if (access?.options[0]) access.options[0].textContent = tx('Free · អានឥតគិតថ្លៃ');
    if (access?.options[1]) access.options[1].textContent = tx('Paid · ត្រូវបង់ប្រាក់');
    const prices = document.querySelectorAll('.book-price-row label small');
    if (prices[0]) prices[0].textContent = tx('តម្លៃដើម (USD)');
    if (prices[1]) prices[1].textContent = tx('តម្លៃលក់ (USD) *');
    if ($id('bookOriginalPrice')) $id('bookOriginalPrice').placeholder = tx('មិនចាំបាច់');
    if ($id('bookPaymentAdminOpen')) $id('bookPaymentAdminOpen').textContent = tx('គ្រប់គ្រង KHQR និងការទូទាត់');
  }
  function setDrawer(el, open) {
    if (!el) return;
    el.classList.toggle('open', open);
    el.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  function amountDue() {
    if (!paymentSettings) return 0;
    return paymentType === 'membership'
      ? Number(paymentSettings.monthly_price || 0) * Number($id('libraryMembershipMonths')?.value || 1)
      : Number(selectedBook?.sale_price || 0);
  }
  function renderAmount() {
    const amount = amountDue();
    if ($id('libraryPaymentAmount')) $id('libraryPaymentAmount').textContent = amount > 0 ? '$' + amount.toFixed(2) : '—';
  }
  function setPaymentType(type) {
    paymentType = type === 'membership' ? 'membership' : 'book';
    document.querySelectorAll('[data-library-payment-type]').forEach(el => {
      const active = el.dataset.libraryPaymentType === paymentType;
      el.classList.toggle('is-selected', active);
      el.setAttribute('aria-pressed', String(active));
    });
    if ($id('libraryMembershipMonthsWrap')) $id('libraryMembershipMonthsWrap').hidden = paymentType !== 'membership';
    renderAmount();
  }
  async function loadMyAccess(force = false) {
    if (!state.session?.user?.id) { accessCache = null; return null; }
    if (!force && accessCache?.userId === state.session.user.id) return accessCache.data;
    const result = await api('/api/library/my-access', { silent: true });
    accessCache = { userId: state.session.user.id, data: result?.data || {} };
    return accessCache.data;
  }
  function hasAccess(book, data) {
    if (!book || book.access_type !== 'paid') return true;
    if (!state.session?.user?.id || !data) return false;
    if (data.membership?.expires_at && Date.parse(data.membership.expires_at) > Date.now()) return true;
    return (data.books || []).some(item => item.book_id === book.id);
  }
  async function reloadPaymentHistory() {
    const root = $id('libraryPaymentHistory');
    if (!root) return;
    if (!state.session?.user?.id) {
      root.textContent = tx('សូមចូលគណនី Phsar ដើម្បីមើលប្រវត្តិបង់ប្រាក់។');
      return;
    }
    root.textContent = tx('កំពុងផ្ទុកប្រវត្តិបង់ប្រាក់…');
    try {
      const data = await loadMyAccess(true);
      const rows = data?.payments || [];
      const statusLabels = {
        pending: tx('កំពុងរង់ចាំ'),
        approved: tx('បានអនុម័ត'),
        rejected: tx('បានបដិសេធ')
      };
      root.innerHTML = rows.length ? rows.map(row => {
        const label = row.payment_type === 'membership'
          ? tx('សមាជិកភាព') + ' ' + row.months + ' ' + tx('ខែ')
          : (row.book_title || tx('ទិញសៀវភៅ'));
        return [
          '<article class="library-payment-history-item">',
          '<b>' + esc(label) + '</b>',
          '<small>$' + Number(row.amount).toFixed(2) + ' · ' + esc(row.created_at || '') + '</small>',
          '<span class="library-payment-status is-' + esc(row.status) + '">' + esc(statusLabels[row.status] || row.status) + '</span>',
          row.status === 'rejected' && row.rejection_note ? '<small class="library-payment-rejection-note">' + esc(tx('មូលហេតុ៖')) + ' ' + esc(row.rejection_note) + '</small>' : '',
          '</article>'
        ].join('');
      }).join('') : '<p class="library-payment-history-empty">' + esc(tx('មិនទាន់មានប្រវត្តិបង់ប្រាក់ទេ។')) + '</p>';
    } catch (error) {
      root.textContent = tx(error.message || 'មិនអាចផ្ទុកប្រវត្តិបង់ប្រាក់បានទេ។');
    }
  }
  async function requestBookOpen(id) {
    const book = library.list.find(item => item.id === id);
    if (!book) return;
    if (book.access_type !== 'paid') { void openBook(id); return; }
    try {
      const access = await loadMyAccess(true);
      if (hasAccess(book, access)) { void openBook(id); return; }
    } catch {}
    void openPaymentDrawer(book);
  }
  async function openPaymentDrawer(book) {
    selectedBook = book;
    paymentSettings = null;
    $id('libraryPaymentStatus').textContent = '';
    $id('libraryPaymentReceipt').value = '';
    $id('libraryPaymentBook').innerHTML = '<b>' + esc(bookTitle(book)) + '</b><small>' + esc(book.author || '') + '</small>';
    setPaymentType('book');
    setDrawer($id('libraryPaymentDrawer'), true);
    void reloadPaymentHistory();
    $id('libraryPaymentQr').textContent = tx('កំពុងផ្ទុក KHQR…');
    try {
      const result = await api('/api/library/payment-settings', { silent: true });
      paymentSettings = result?.data || null;
      if (!paymentSettings?.khqr_url) throw new Error('KHQR មិនទាន់រួចរាល់ទេ។');
      $id('libraryPaymentQr').innerHTML = '<img src="' + esc(paymentSettings.khqr_url) + '" alt="KHQR" loading="eager"><b>' + esc(paymentSettings.khqr_recipient_name || '') + '</b><small>KHQR v' + esc(String(paymentSettings.khqr_version || '')) + '</small>';
      renderAmount();
    } catch (error) {
      $id('libraryPaymentQr').textContent = tx(error.message || 'KHQR មិនទាន់រួចរាល់ទេ។');
    }
  }
  function closePaymentDrawer() {
    setDrawer($id('libraryPaymentDrawer'), false);
    selectedBook = null;
  }
  async function submitPayment() {
    const status = $id('libraryPaymentStatus'), file = $id('libraryPaymentReceipt')?.files?.[0];
    if (!state.session?.user?.id) { status.textContent = tx('សូមចូលគណនី Phsar ជាមុនសិន។'); return; }
    if (!paymentSettings?.khqr_url) { status.textContent = tx('KHQR មិនទាន់រួចរាល់ទេ។'); return; }
    if (!file) { status.textContent = tx('សូមជ្រើសរើសបង្កាន់ដៃបង់ប្រាក់។'); return; }
    if (file.size > 20 * 1024 * 1024) { status.textContent = tx('ឯកសារមិនអាចលើស 20MB។'); return; }
    const amount = amountDue();
    if (!(amount > 0)) { status.textContent = tx('KHQR មិនទាន់រួចរាល់ទេ។'); return; }
    const form = new FormData();
    form.append('payment_type', paymentType);
    form.append('khqr_version', String(paymentSettings.khqr_version));
    form.append('expected_amount', amount.toFixed(2));
    if (paymentType === 'membership') form.append('months', $id('libraryMembershipMonths').value);
    else if (selectedBook) form.append('book_id', selectedBook.id);
    form.append('receipt', file);
    const button = $id('libraryPaymentSubmit');
    button.disabled = true;
    status.textContent = tx('កំពុងដាក់ស្នើ…');
    try {
      const result = await api('/api/library/payment-requests', { method: 'POST', body: form, silent: true });
      status.textContent = tx('បានដាក់ស្នើលេខ') + ' ' + (result?.data?.id || '') + '។ ' + tx('រង់ចាំ Admin ផ្ទៀងផ្ទាត់ការទទួលប្រាក់។');
      $id('libraryPaymentReceipt').value = '';
      accessCache = null;
      await reloadPaymentHistory();
    } catch (error) {
      status.textContent = tx(error.message || 'មិនអាចដាក់ស្នើបានទេ។');
    } finally { button.disabled = false; }
  }
  async function reloadPaymentRequests() {
    const root = $id('libraryPaymentRequests');
    try {
      const result = await api('/api/admin/library/payment-requests', { silent: true });
      const rows = result?.data || [];
      root.innerHTML = rows.length ? rows.map(row => {
        const label = row.payment_type === 'membership'
          ? tx('សមាជិកភាព') + ' ' + row.months + ' ' + tx('ខែ')
          : tx('ទិញសៀវភៅ') + (row.book_title ? ' · ' + row.book_title : '');
        return '<article class="library-payment-request" data-payment-request="' + esc(row.id) + '">' +
          '<b>' + esc(row.user?.display_name || row.user?.email || row.user_id) + '</b>' +
          '<small>' + esc(row.user?.email || '') + ' · ' + esc(label) + ' ·  +
          '<small>' + esc(row.created_at || '') + ' · KHQR v' + esc(String(row.khqr_version)) + '</small>' +
          '<a href="' + esc(row.receipt_url) + '" target="_blank" rel="noopener">' + esc(tx('បើកបង្កាន់ដៃ')) + '</a>' +
          '<small>SHA-256: ' + esc(row.receipt_sha256) + '</small>' +
          '<b class="library-payment-status">' + esc(row.status) + '</b>' +
          (row.status === 'pending' ? '<div><button type="button" data-payment-approve="' + esc(row.id) + '">' + esc(tx('អនុម័ត')) + '</button><button type="button" data-payment-reject="' + esc(row.id) + '">' + esc(tx('បដិសេធ')) + '</button></div>' : '') +
          '</article>';
      }).join('') : '<p>' + esc(tx('មិនទាន់មានសំណើទូទាត់ទេ។')) + '</p>';
    } catch (error) { root.textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។'); }
  }
  async function openPaymentAdmin() {
    if (!isAdmin()) return;
    setDrawer($id('libraryPaymentAdminDrawer'), true);
    $id('libraryKhqrCurrent').textContent = tx('កំពុងផ្ទុក KHQR…');
    try {
      const result = await api('/api/admin/library/payment-settings', { silent: true });
      const settings = result?.data || {};
      $id('libraryMonthlyPrice').value = settings.monthly_price ?? 3;
      $id('libraryKhqrRecipient').value = settings.khqr_recipient_name || '';
      $id('libraryKhqrCurrent').innerHTML = settings.khqr_url
        ? '<img src="' + esc(settings.khqr_url) + '" alt="KHQR"><b>' + esc(settings.khqr_recipient_name || '') + '</b><small>' + esc(tx('KHQR កំពុងប្រើ')) + ' · v' + esc(String(settings.khqr_version)) + '</small>'
        : '<small>' + esc(tx('មិនទាន់មាន KHQR')) + '</small>';
      await reloadPaymentRequests();
    } catch (error) { $id('libraryPaymentRequests').textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។'); }
  }
  async function loadSupportChat() {
    if (!state.session?.user?.id) {
      $id('libraryPaymentChatMessages').textContent = tx('សូមចូលគណនី Phsar ជាមុនសិន។');
      return;
    }
    const root = $id('libraryPaymentChatMessages');
    root.innerHTML = '<p class="library-support-chat-empty">' + esc(tx('កំពុងផ្ទុក…')) + '</p>';
    try {
      const result = await api('/api/chat', { silent: true });
      const messages = result?.data?.messages || [];
      root.innerHTML = messages.length ? messages.map(message => {
        const mine = message.sender_role !== 'admin';
        return '<article class="library-support-chat-message ' + (mine ? 'is-user' : 'is-admin') + '">' +
          '<span>' + esc(message.body || '') + '</span><small>' + esc(mine ? 'អ្នក' : 'Admin') + ' · ' + esc(message.created_at || '') + '</small></article>';
      }).join('') : '<p class="library-support-chat-empty">' + esc(tx('មិនទាន់មានសារទេ។')) + '</p>';
      root.scrollTop = root.scrollHeight;
    } catch (error) {
      root.textContent = tx(error.message || 'មិនអាចផ្ទុកប្រវត្តិឆាតបានទេ។');
    }
  }
  async function openSupportChat() {
    if (!state.session?.user?.id) {
      toast(tx('សូមចូលគណនី Phsar ជាមុនសិន។'), 'warning');
      return;
    }
    setDrawer($id('libraryPaymentChatDrawer'), true);
    translateUi();
    await loadSupportChat();
    const input = $id('libraryPaymentChatInput');
    if (input && !input.value.trim() && selectedBook) {
      input.value = 'ខ្ញុំចង់សួរអំពីការទូទាត់ KHQR សម្រាប់សៀវភៅ «' + bookTitle(selectedBook) + '»។';
    }
    input?.focus();
  }
  async function sendSupportChatMessage(event) {
    event.preventDefault();
    const input = $id('libraryPaymentChatInput');
    const body = String(input?.value || '').trim();
    if (!body) return;
    const button = $id('libraryPaymentChatSend');
    button.disabled = true;
    button.textContent = tx('កំពុងផ្ញើ…');
    try {
      await api('/api/chat/messages', { method: 'POST', body: JSON.stringify({ body }), silent: true });
      input.value = '';
      await loadSupportChat();
      toast(tx('ផ្ញើសារបានជោគជ័យ។'));
    } catch (error) {
      toast(tx(error.message || 'មិនអាចផ្ញើសារបានទេ។'), 'error');
    } finally {
      button.disabled = false;
      button.textContent = tx('ផ្ញើសារ');
    }
  }
  function bind() {
    if (document.documentElement.dataset.libraryPaymentBound === '1') return;
    document.documentElement.dataset.libraryPaymentBound = '1';
    translateUi();
    $id('libraryPaymentClose')?.addEventListener('click', closePaymentDrawer);
    $id('libraryPaymentDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentDrawer')) closePaymentDrawer(); });
    $id('libraryPaymentAdminClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentAdminDrawer'), false));
    $id('libraryPaymentAdminDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentAdminDrawer')) setDrawer($id('libraryPaymentAdminDrawer'), false); });
    document.querySelectorAll('[data-library-payment-type]').forEach(el => el.addEventListener('click', () => setPaymentType(el.dataset.libraryPaymentType)));
    $id('libraryMembershipMonths')?.addEventListener('change', renderAmount);
    $id('libraryPaymentSubmit')?.addEventListener('click', () => void submitPayment());
    $id('libraryPaymentChat')?.addEventListener('click', () => void openSupportChat());
    $id('libraryPaymentChatClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentChatDrawer'), false));
    $id('libraryPaymentChatReload')?.addEventListener('click', () => void loadSupportChat());
    $id('libraryPaymentChatDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentChatDrawer')) setDrawer($id('libraryPaymentChatDrawer'), false); });
    $id('libraryPaymentChatForm')?.addEventListener('submit', sendSupportChatMessage);
    $id('libraryPaymentReload')?.addEventListener('click', () => void reloadPaymentRequests());
    $id('bookPaymentAdminOpen')?.addEventListener('click', () => void openPaymentAdmin());
    $id('libraryPaymentSettingsForm')?.addEventListener('submit', async e => {
      e.preventDefault();
      const form = new FormData();
      form.append('monthly_price', $id('libraryMonthlyPrice').value);
      form.append('khqr_recipient_name', $id('libraryKhqrRecipient').value);
      const file = $id('libraryKhqrFile').files?.[0];
      if (file) form.append('khqr', file);
      const button = e.currentTarget.querySelector('[type="submit"]');
      button.disabled = true;
      try {
        await api('/api/admin/library/payment-settings', { method: 'PUT', body: form, silent: true });
        toast(tx('បានរក្សាទុក KHQR និងតម្លៃសមាជិកភាព'));
        $id('libraryKhqrFile').value = '';
        await openPaymentAdmin();
      } catch (error) { toast(tx(error.message || 'មិនអាចរក្សាទុកបានទេ។'), 'error'); }
      finally { button.disabled = false; }
    });
    $id('libraryPaymentRequests')?.addEventListener('click', async e => {
      const approve = e.target.closest('[data-payment-approve]'), reject = e.target.closest('[data-payment-reject]');
      const id = approve?.dataset.paymentApprove || reject?.dataset.paymentReject;
      if (!id) return;
      if (approve && !window.confirm(tx('តើបានផ្ទៀងផ្ទាត់ថាប្រាក់ចូលគណនីពិតប្រាកដហើយឬនៅ?'))) return;
      const rejectionNote = reject ? window.prompt(tx('សូមបញ្ចូលមូលហេតុនៃការបដិសេធ។')) : '';
      if (reject && rejectionNote === null) return;
      if (reject && !rejectionNote.trim()) { toast(tx('មូលហេតុបដិសេធមិនអាចទទេបានទេ។'), 'warning'); return; }
      const button = approve || reject;
      button.disabled = true;
      try {
        await api('/api/admin/library/payment-requests/' + encodeURIComponent(id) + (approve ? '/approve' : '/reject'), {
          method: 'POST', body: JSON.stringify(reject ? { note: rejectionNote.trim() } : {}), silent: true
        });
        await reloadPaymentRequests();
        toast(tx(approve ? 'បានអនុម័តសំណើ' : 'បានបដិសេធសំណើ'));
      } catch (error) { toast(tx(error.message || 'មិនអាចដំណើរការសំណើបានទេ។'), 'error'); }
      finally { button.disabled = false; }
    });
    // Intercept paid-book clicks before the existing reader handler; free-book behavior is untouched.
    document.addEventListener('click', e => {
      const target = e.target.closest?.('[data-book-open], [data-book-resume], [data-books-all-open]');
      if (!target) return;
      const id = target.dataset.bookOpen || target.dataset.bookResume || target.dataset.booksAllOpen;
      const book = library.list.find(item => item.id === id);
      if (!book || book.access_type !== 'paid') return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      void requestBookOpen(id);
    }, true);
    document.addEventListener('pointerdown', e => {
      const target = e.target.closest?.('[data-book-open], [data-book-resume], [data-books-all-open]');
      if (!target) return;
      const id = target.dataset.bookOpen || target.dataset.bookResume || target.dataset.booksAllOpen;
      const book = library.list.find(item => item.id === id);
      if (book?.access_type === 'paid') e.stopImmediatePropagation();
    }, true);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if ($id('libraryPaymentDrawer')?.classList.contains('open')) closePaymentDrawer();
        if ($id('libraryPaymentAdminDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentAdminDrawer'), false);
        if ($id('libraryPaymentChatDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentChatDrawer'), false);
      }
    });
    new MutationObserver(() => translateUi()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-locale'] });
  }
  bind();
})();
 + Number(row.amount).toFixed(2) + ' · ' + esc(row.created_at || '') + '</small>' +
          '<span class="library-payment-status is-' + esc(row.status) + '">' + esc(statusLabels[row.status] || row.status) + '</span>' +
          (row.status === 'rejected' && row.rejection_note ? '<small class="library-payment-rejection-note">' + esc(tx('មូលហេតុ៖')) + ' ' + esc(row.rejection_note) + '</small>' : '') +
          '</article>';
      }).join('') : '<p class="library-payment-history-empty">' + esc(tx('មិនទាន់មានប្រវត្តិបង់ប្រាក់ទេ។')) + '</p>';
    } catch (error) {
      root.textContent = tx(error.message || 'មិនអាចផ្ទុកប្រវត្តិបង់ប្រាក់បានទេ។');
    }
  }
  async function requestBookOpen(id) {
    const book = library.list.find(item => item.id === id);
    if (!book) return;
    if (book.access_type !== 'paid') { void openBook(id); return; }
    try {
      const access = await loadMyAccess(true);
      if (hasAccess(book, access)) { void openBook(id); return; }
    } catch {}
    void openPaymentDrawer(book);
  }
  async function openPaymentDrawer(book) {
    selectedBook = book;
    paymentSettings = null;
    $id('libraryPaymentStatus').textContent = '';
    $id('libraryPaymentReceipt').value = '';
    $id('libraryPaymentBook').innerHTML = '<b>' + esc(bookTitle(book)) + '</b><small>' + esc(book.author || '') + '</small>';
    setPaymentType('book');
    setDrawer($id('libraryPaymentDrawer'), true);
    $id('libraryPaymentQr').textContent = tx('កំពុងផ្ទុក KHQR…');
    try {
      const result = await api('/api/library/payment-settings', { silent: true });
      paymentSettings = result?.data || null;
      if (!paymentSettings?.khqr_url) throw new Error('KHQR មិនទាន់រួចរាល់ទេ។');
      $id('libraryPaymentQr').innerHTML = '<img src="' + esc(paymentSettings.khqr_url) + '" alt="KHQR" loading="eager"><b>' + esc(paymentSettings.khqr_recipient_name || '') + '</b><small>KHQR v' + esc(String(paymentSettings.khqr_version || '')) + '</small>';
      renderAmount();
    } catch (error) {
      $id('libraryPaymentQr').textContent = tx(error.message || 'KHQR មិនទាន់រួចរាល់ទេ។');
    }
  }
  function closePaymentDrawer() {
    setDrawer($id('libraryPaymentDrawer'), false);
    selectedBook = null;
  }
  async function submitPayment() {
    const status = $id('libraryPaymentStatus'), file = $id('libraryPaymentReceipt')?.files?.[0];
    if (!state.session?.user?.id) { status.textContent = tx('សូមចូលគណនី Phsar ជាមុនសិន។'); return; }
    if (!paymentSettings?.khqr_url) { status.textContent = tx('KHQR មិនទាន់រួចរាល់ទេ។'); return; }
    if (!file) { status.textContent = tx('សូមជ្រើសរើសបង្កាន់ដៃបង់ប្រាក់។'); return; }
    if (file.size > 20 * 1024 * 1024) { status.textContent = tx('ឯកសារមិនអាចលើស 20MB។'); return; }
    const amount = amountDue();
    if (!(amount > 0)) { status.textContent = tx('KHQR មិនទាន់រួចរាល់ទេ។'); return; }
    const form = new FormData();
    form.append('payment_type', paymentType);
    form.append('khqr_version', String(paymentSettings.khqr_version));
    form.append('expected_amount', amount.toFixed(2));
    if (paymentType === 'membership') form.append('months', $id('libraryMembershipMonths').value);
    else if (selectedBook) form.append('book_id', selectedBook.id);
    form.append('receipt', file);
    const button = $id('libraryPaymentSubmit');
    button.disabled = true;
    status.textContent = tx('កំពុងដាក់ស្នើ…');
    try {
      const result = await api('/api/library/payment-requests', { method: 'POST', body: form, silent: true });
      status.textContent = tx('បានដាក់ស្នើលេខ') + ' ' + (result?.data?.id || '') + '។ ' + tx('រង់ចាំ Admin ផ្ទៀងផ្ទាត់ការទទួលប្រាក់។');
      $id('libraryPaymentReceipt').value = '';
    } catch (error) {
      status.textContent = tx(error.message || 'មិនអាចដាក់ស្នើបានទេ។');
    } finally { button.disabled = false; }
  }
  async function reloadPaymentRequests() {
    const root = $id('libraryPaymentRequests');
    try {
      const result = await api('/api/admin/library/payment-requests', { silent: true });
      const rows = result?.data || [];
      root.innerHTML = rows.length ? rows.map(row => {
        const label = row.payment_type === 'membership'
          ? tx('សមាជិកភាព') + ' ' + row.months + ' ' + tx('ខែ')
          : tx('ទិញសៀវភៅ');
        return '<article class="library-payment-request" data-payment-request="' + esc(row.id) + '">' +
          '<b>' + esc(row.user?.display_name || row.user?.email || row.user_id) + '</b>' +
          '<small>' + esc(row.user?.email || '') + ' · ' + esc(label) + ' · $' + Number(row.amount).toFixed(2) + '</small>' +
          '<small>' + esc(row.created_at || '') + ' · KHQR v' + esc(String(row.khqr_version)) + '</small>' +
          '<a href="' + esc(row.receipt_url) + '" target="_blank" rel="noopener">' + esc(tx('បើកបង្កាន់ដៃ')) + '</a>' +
          '<small>SHA-256: ' + esc(row.receipt_sha256) + '</small>' +
          '<b class="library-payment-status">' + esc(row.status) + '</b>' +
          (row.status === 'pending' ? '<div><button type="button" data-payment-approve="' + esc(row.id) + '">' + esc(tx('អនុម័ត')) + '</button><button type="button" data-payment-reject="' + esc(row.id) + '">' + esc(tx('បដិសេធ')) + '</button></div>' : '') +
          '</article>';
      }).join('') : '<p>' + esc(tx('មិនទាន់មានសំណើទូទាត់ទេ។')) + '</p>';
    } catch (error) { root.textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។'); }
  }
  async function openPaymentAdmin() {
    if (!isAdmin()) return;
    setDrawer($id('libraryPaymentAdminDrawer'), true);
    $id('libraryKhqrCurrent').textContent = tx('កំពុងផ្ទុក KHQR…');
    try {
      const result = await api('/api/admin/library/payment-settings', { silent: true });
      const settings = result?.data || {};
      $id('libraryMonthlyPrice').value = settings.monthly_price ?? 3;
      $id('libraryKhqrRecipient').value = settings.khqr_recipient_name || '';
      $id('libraryKhqrCurrent').innerHTML = settings.khqr_url
        ? '<img src="' + esc(settings.khqr_url) + '" alt="KHQR"><b>' + esc(settings.khqr_recipient_name || '') + '</b><small>' + esc(tx('KHQR កំពុងប្រើ')) + ' · v' + esc(String(settings.khqr_version)) + '</small>'
        : '<small>' + esc(tx('មិនទាន់មាន KHQR')) + '</small>';
      await reloadPaymentRequests();
    } catch (error) { $id('libraryPaymentRequests').textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។'); }
  }
  async function loadSupportChat() {
    if (!state.session?.user?.id) {
      $id('libraryPaymentChatMessages').textContent = tx('សូមចូលគណនី Phsar ជាមុនសិន។');
      return;
    }
    const root = $id('libraryPaymentChatMessages');
    root.innerHTML = '<p class="library-support-chat-empty">' + esc(tx('កំពុងផ្ទុក…')) + '</p>';
    try {
      const result = await api('/api/chat', { silent: true });
      const messages = result?.data?.messages || [];
      root.innerHTML = messages.length ? messages.map(message => {
        const mine = message.sender_role !== 'admin';
        return '<article class="library-support-chat-message ' + (mine ? 'is-user' : 'is-admin') + '">' +
          '<span>' + esc(message.body || '') + '</span><small>' + esc(mine ? 'អ្នក' : 'Admin') + ' · ' + esc(message.created_at || '') + '</small></article>';
      }).join('') : '<p class="library-support-chat-empty">' + esc(tx('មិនទាន់មានសារទេ។')) + '</p>';
      root.scrollTop = root.scrollHeight;
    } catch (error) {
      root.textContent = tx(error.message || 'មិនអាចផ្ទុកប្រវត្តិឆាតបានទេ។');
    }
  }
  async function openSupportChat() {
    if (!state.session?.user?.id) {
      toast(tx('សូមចូលគណនី Phsar ជាមុនសិន។'), 'warning');
      return;
    }
    setDrawer($id('libraryPaymentChatDrawer'), true);
    translateUi();
    await loadSupportChat();
    const input = $id('libraryPaymentChatInput');
    if (input && !input.value.trim() && selectedBook) {
      input.value = 'ខ្ញុំចង់សួរអំពីការទូទាត់ KHQR សម្រាប់សៀវភៅ «' + bookTitle(selectedBook) + '»។';
    }
    input?.focus();
  }
  async function sendSupportChatMessage(event) {
    event.preventDefault();
    const input = $id('libraryPaymentChatInput');
    const body = String(input?.value || '').trim();
    if (!body) return;
    const button = $id('libraryPaymentChatSend');
    button.disabled = true;
    button.textContent = tx('កំពុងផ្ញើ…');
    try {
      await api('/api/chat/messages', { method: 'POST', body: JSON.stringify({ body }), silent: true });
      input.value = '';
      await loadSupportChat();
      toast(tx('ផ្ញើសារបានជោគជ័យ។'));
    } catch (error) {
      toast(tx(error.message || 'មិនអាចផ្ញើសារបានទេ។'), 'error');
    } finally {
      button.disabled = false;
      button.textContent = tx('ផ្ញើសារ');
    }
  }
  function bind() {
    if (document.documentElement.dataset.libraryPaymentBound === '1') return;
    document.documentElement.dataset.libraryPaymentBound = '1';
    translateUi();
    $id('libraryPaymentClose')?.addEventListener('click', closePaymentDrawer);
    $id('libraryPaymentDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentDrawer')) closePaymentDrawer(); });
    $id('libraryPaymentAdminClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentAdminDrawer'), false));
    $id('libraryPaymentAdminDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentAdminDrawer')) setDrawer($id('libraryPaymentAdminDrawer'), false); });
    document.querySelectorAll('[data-library-payment-type]').forEach(el => el.addEventListener('click', () => setPaymentType(el.dataset.libraryPaymentType)));
    $id('libraryMembershipMonths')?.addEventListener('change', renderAmount);
    $id('libraryPaymentSubmit')?.addEventListener('click', () => void submitPayment());
    $id('libraryPaymentChat')?.addEventListener('click', () => void openSupportChat());
    $id('libraryPaymentChatClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentChatDrawer'), false));
    $id('libraryPaymentChatReload')?.addEventListener('click', () => void loadSupportChat());
    $id('libraryPaymentChatDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentChatDrawer')) setDrawer($id('libraryPaymentChatDrawer'), false); });
    $id('libraryPaymentChatForm')?.addEventListener('submit', sendSupportChatMessage);
    $id('libraryPaymentReload')?.addEventListener('click', () => void reloadPaymentRequests());
    $id('bookPaymentAdminOpen')?.addEventListener('click', () => void openPaymentAdmin());
    $id('libraryPaymentSettingsForm')?.addEventListener('submit', async e => {
      e.preventDefault();
      const form = new FormData();
      form.append('monthly_price', $id('libraryMonthlyPrice').value);
      form.append('khqr_recipient_name', $id('libraryKhqrRecipient').value);
      const file = $id('libraryKhqrFile').files?.[0];
      if (file) form.append('khqr', file);
      const button = e.currentTarget.querySelector('[type="submit"]');
      button.disabled = true;
      try {
        await api('/api/admin/library/payment-settings', { method: 'PUT', body: form, silent: true });
        toast(tx('បានរក្សាទុក KHQR និងតម្លៃសមាជិកភាព'));
        $id('libraryKhqrFile').value = '';
        await openPaymentAdmin();
      } catch (error) { toast(tx(error.message || 'មិនអាចរក្សាទុកបានទេ។'), 'error'); }
      finally { button.disabled = false; }
    });
    $id('libraryPaymentRequests')?.addEventListener('click', async e => {
      const approve = e.target.closest('[data-payment-approve]'), reject = e.target.closest('[data-payment-reject]');
      const id = approve?.dataset.paymentApprove || reject?.dataset.paymentReject;
      if (!id) return;
      if (approve && !window.confirm(tx('តើបានផ្ទៀងផ្ទាត់ថាប្រាក់ចូលគណនីពិតប្រាកដហើយឬនៅ?'))) return;
      const button = approve || reject;
      button.disabled = true;
      try {
        await api('/api/admin/library/payment-requests/' + encodeURIComponent(id) + (approve ? '/approve' : '/reject'), {
          method: 'POST', body: JSON.stringify(reject ? { note: 'Rejected by Admin' } : {}), silent: true
        });
        await reloadPaymentRequests();
        toast(tx(approve ? 'បានអនុម័តសំណើ' : 'បានបដិសេធសំណើ'));
      } catch (error) { toast(tx(error.message || 'មិនអាចដំណើរការសំណើបានទេ។'), 'error'); }
      finally { button.disabled = false; }
    });
    // Intercept paid-book clicks before the existing reader handler; free-book behavior is untouched.
    document.addEventListener('click', e => {
      const target = e.target.closest?.('[data-book-open], [data-book-resume], [data-books-all-open]');
      if (!target) return;
      const id = target.dataset.bookOpen || target.dataset.bookResume || target.dataset.booksAllOpen;
      const book = library.list.find(item => item.id === id);
      if (!book || book.access_type !== 'paid') return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      void requestBookOpen(id);
    }, true);
    document.addEventListener('pointerdown', e => {
      const target = e.target.closest?.('[data-book-open], [data-book-resume], [data-books-all-open]');
      if (!target) return;
      const id = target.dataset.bookOpen || target.dataset.bookResume || target.dataset.booksAllOpen;
      const book = library.list.find(item => item.id === id);
      if (book?.access_type === 'paid') e.stopImmediatePropagation();
    }, true);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if ($id('libraryPaymentDrawer')?.classList.contains('open')) closePaymentDrawer();
        if ($id('libraryPaymentAdminDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentAdminDrawer'), false);
        if ($id('libraryPaymentChatDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentChatDrawer'), false);
      }
    });
    new MutationObserver(() => translateUi()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-locale'] });
  }
  bind();
})();
 + Number(row.amount).toFixed(2) + '</small>' +
          '<small>' + esc(row.created_at || '') + ' · KHQR v' + esc(String(row.khqr_version)) + '</small>' +
          '<a href="' + esc(row.receipt_url) + '" target="_blank" rel="noopener">' + esc(tx('បើកបង្កាន់ដៃ')) + '</a>' +
          '<small>SHA-256: ' + esc(row.receipt_sha256) + '</small>' +
          '<b class="library-payment-status">' + esc(row.status) + '</b>' +
          (row.status === 'pending' ? '<div><button type="button" data-payment-approve="' + esc(row.id) + '">' + esc(tx('អនុម័ត')) + '</button><button type="button" data-payment-reject="' + esc(row.id) + '">' + esc(tx('បដិសេធ')) + '</button></div>' : '') +
          '</article>';
      }).join('') : '<p>' + esc(tx('មិនទាន់មានសំណើទូទាត់ទេ។')) + '</p>';
    } catch (error) { root.textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។'); }
  }
  async function openPaymentAdmin() {
    if (!isAdmin()) return;
    setDrawer($id('libraryPaymentAdminDrawer'), true);
    $id('libraryKhqrCurrent').textContent = tx('កំពុងផ្ទុក KHQR…');
    try {
      const result = await api('/api/admin/library/payment-settings', { silent: true });
      const settings = result?.data || {};
      $id('libraryMonthlyPrice').value = settings.monthly_price ?? 3;
      $id('libraryKhqrRecipient').value = settings.khqr_recipient_name || '';
      $id('libraryKhqrCurrent').innerHTML = settings.khqr_url
        ? '<img src="' + esc(settings.khqr_url) + '" alt="KHQR"><b>' + esc(settings.khqr_recipient_name || '') + '</b><small>' + esc(tx('KHQR កំពុងប្រើ')) + ' · v' + esc(String(settings.khqr_version)) + '</small>'
        : '<small>' + esc(tx('មិនទាន់មាន KHQR')) + '</small>';
      await reloadPaymentRequests();
    } catch (error) { $id('libraryPaymentRequests').textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។'); }
  }
  async function loadSupportChat() {
    if (!state.session?.user?.id) {
      $id('libraryPaymentChatMessages').textContent = tx('សូមចូលគណនី Phsar ជាមុនសិន។');
      return;
    }
    const root = $id('libraryPaymentChatMessages');
    root.innerHTML = '<p class="library-support-chat-empty">' + esc(tx('កំពុងផ្ទុក…')) + '</p>';
    try {
      const result = await api('/api/chat', { silent: true });
      const messages = result?.data?.messages || [];
      root.innerHTML = messages.length ? messages.map(message => {
        const mine = message.sender_role !== 'admin';
        return '<article class="library-support-chat-message ' + (mine ? 'is-user' : 'is-admin') + '">' +
          '<span>' + esc(message.body || '') + '</span><small>' + esc(mine ? 'អ្នក' : 'Admin') + ' · ' + esc(message.created_at || '') + '</small></article>';
      }).join('') : '<p class="library-support-chat-empty">' + esc(tx('មិនទាន់មានសារទេ។')) + '</p>';
      root.scrollTop = root.scrollHeight;
    } catch (error) {
      root.textContent = tx(error.message || 'មិនអាចផ្ទុកប្រវត្តិឆាតបានទេ។');
    }
  }
  async function openSupportChat() {
    if (!state.session?.user?.id) {
      toast(tx('សូមចូលគណនី Phsar ជាមុនសិន។'), 'warning');
      return;
    }
    setDrawer($id('libraryPaymentChatDrawer'), true);
    translateUi();
    await loadSupportChat();
    const input = $id('libraryPaymentChatInput');
    if (input && !input.value.trim() && selectedBook) {
      input.value = 'ខ្ញុំចង់សួរអំពីការទូទាត់ KHQR សម្រាប់សៀវភៅ «' + bookTitle(selectedBook) + '»។';
    }
    input?.focus();
  }
  async function sendSupportChatMessage(event) {
    event.preventDefault();
    const input = $id('libraryPaymentChatInput');
    const body = String(input?.value || '').trim();
    if (!body) return;
    const button = $id('libraryPaymentChatSend');
    button.disabled = true;
    button.textContent = tx('កំពុងផ្ញើ…');
    try {
      await api('/api/chat/messages', { method: 'POST', body: JSON.stringify({ body }), silent: true });
      input.value = '';
      await loadSupportChat();
      toast(tx('ផ្ញើសារបានជោគជ័យ។'));
    } catch (error) {
      toast(tx(error.message || 'មិនអាចផ្ញើសារបានទេ។'), 'error');
    } finally {
      button.disabled = false;
      button.textContent = tx('ផ្ញើសារ');
    }
  }
  function bind() {
    if (document.documentElement.dataset.libraryPaymentBound === '1') return;
    document.documentElement.dataset.libraryPaymentBound = '1';
    translateUi();
    $id('libraryPaymentClose')?.addEventListener('click', closePaymentDrawer);
    $id('libraryPaymentDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentDrawer')) closePaymentDrawer(); });
    $id('libraryPaymentAdminClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentAdminDrawer'), false));
    $id('libraryPaymentAdminDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentAdminDrawer')) setDrawer($id('libraryPaymentAdminDrawer'), false); });
    document.querySelectorAll('[data-library-payment-type]').forEach(el => el.addEventListener('click', () => setPaymentType(el.dataset.libraryPaymentType)));
    $id('libraryMembershipMonths')?.addEventListener('change', renderAmount);
    $id('libraryPaymentSubmit')?.addEventListener('click', () => void submitPayment());
    $id('libraryPaymentChat')?.addEventListener('click', () => void openSupportChat());
    $id('libraryPaymentChatClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentChatDrawer'), false));
    $id('libraryPaymentChatReload')?.addEventListener('click', () => void loadSupportChat());
    $id('libraryPaymentChatDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentChatDrawer')) setDrawer($id('libraryPaymentChatDrawer'), false); });
    $id('libraryPaymentChatForm')?.addEventListener('submit', sendSupportChatMessage);
    $id('libraryPaymentReload')?.addEventListener('click', () => void reloadPaymentRequests());
    $id('bookPaymentAdminOpen')?.addEventListener('click', () => void openPaymentAdmin());
    $id('libraryPaymentSettingsForm')?.addEventListener('submit', async e => {
      e.preventDefault();
      const form = new FormData();
      form.append('monthly_price', $id('libraryMonthlyPrice').value);
      form.append('khqr_recipient_name', $id('libraryKhqrRecipient').value);
      const file = $id('libraryKhqrFile').files?.[0];
      if (file) form.append('khqr', file);
      const button = e.currentTarget.querySelector('[type="submit"]');
      button.disabled = true;
      try {
        await api('/api/admin/library/payment-settings', { method: 'PUT', body: form, silent: true });
        toast(tx('បានរក្សាទុក KHQR និងតម្លៃសមាជិកភាព'));
        $id('libraryKhqrFile').value = '';
        await openPaymentAdmin();
      } catch (error) { toast(tx(error.message || 'មិនអាចរក្សាទុកបានទេ។'), 'error'); }
      finally { button.disabled = false; }
    });
    $id('libraryPaymentRequests')?.addEventListener('click', async e => {
      const approve = e.target.closest('[data-payment-approve]'), reject = e.target.closest('[data-payment-reject]');
      const id = approve?.dataset.paymentApprove || reject?.dataset.paymentReject;
      if (!id) return;
      if (approve && !window.confirm(tx('តើបានផ្ទៀងផ្ទាត់ថាប្រាក់ចូលគណនីពិតប្រាកដហើយឬនៅ?'))) return;
      const button = approve || reject;
      button.disabled = true;
      try {
        await api('/api/admin/library/payment-requests/' + encodeURIComponent(id) + (approve ? '/approve' : '/reject'), {
          method: 'POST', body: JSON.stringify(reject ? { note: 'Rejected by Admin' } : {}), silent: true
        });
        await reloadPaymentRequests();
        toast(tx(approve ? 'បានអនុម័តសំណើ' : 'បានបដិសេធសំណើ'));
      } catch (error) { toast(tx(error.message || 'មិនអាចដំណើរការសំណើបានទេ។'), 'error'); }
      finally { button.disabled = false; }
    });
    // Intercept paid-book clicks before the existing reader handler; free-book behavior is untouched.
    document.addEventListener('click', e => {
      const target = e.target.closest?.('[data-book-open], [data-book-resume], [data-books-all-open]');
      if (!target) return;
      const id = target.dataset.bookOpen || target.dataset.bookResume || target.dataset.booksAllOpen;
      const book = library.list.find(item => item.id === id);
      if (!book || book.access_type !== 'paid') return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      void requestBookOpen(id);
    }, true);
    document.addEventListener('pointerdown', e => {
      const target = e.target.closest?.('[data-book-open], [data-book-resume], [data-books-all-open]');
      if (!target) return;
      const id = target.dataset.bookOpen || target.dataset.bookResume || target.dataset.booksAllOpen;
      const book = library.list.find(item => item.id === id);
      if (book?.access_type === 'paid') e.stopImmediatePropagation();
    }, true);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if ($id('libraryPaymentDrawer')?.classList.contains('open')) closePaymentDrawer();
        if ($id('libraryPaymentAdminDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentAdminDrawer'), false);
        if ($id('libraryPaymentChatDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentChatDrawer'), false);
      }
    });
    new MutationObserver(() => translateUi()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-locale'] });
  }
  bind();
})();
 + Number(row.amount).toFixed(2) + ' · ' + esc(row.created_at || '') + '</small>' +
          '<span class="library-payment-status is-' + esc(row.status) + '">' + esc(statusLabels[row.status] || row.status) + '</span>' +
          (row.status === 'rejected' && row.rejection_note ? '<small class="library-payment-rejection-note">' + esc(tx('មូលហេតុ៖')) + ' ' + esc(row.rejection_note) + '</small>' : '') +
          '</article>';
      }).join('') : '<p class="library-payment-history-empty">' + esc(tx('មិនទាន់មានប្រវត្តិបង់ប្រាក់ទេ។')) + '</p>';
    } catch (error) {
      root.textContent = tx(error.message || 'មិនអាចផ្ទុកប្រវត្តិបង់ប្រាក់បានទេ។');
    }
  }
  async function requestBookOpen(id) {
    const book = library.list.find(item => item.id === id);
    if (!book) return;
    if (book.access_type !== 'paid') { void openBook(id); return; }
    try {
      const access = await loadMyAccess(true);
      if (hasAccess(book, access)) { void openBook(id); return; }
    } catch {}
    void openPaymentDrawer(book);
  }
  async function openPaymentDrawer(book) {
    selectedBook = book;
    paymentSettings = null;
    $id('libraryPaymentStatus').textContent = '';
    $id('libraryPaymentReceipt').value = '';
    $id('libraryPaymentBook').innerHTML = '<b>' + esc(bookTitle(book)) + '</b><small>' + esc(book.author || '') + '</small>';
    setPaymentType('book');
    setDrawer($id('libraryPaymentDrawer'), true);
    $id('libraryPaymentQr').textContent = tx('កំពុងផ្ទុក KHQR…');
    try {
      const result = await api('/api/library/payment-settings', { silent: true });
      paymentSettings = result?.data || null;
      if (!paymentSettings?.khqr_url) throw new Error('KHQR មិនទាន់រួចរាល់ទេ។');
      $id('libraryPaymentQr').innerHTML = '<img src="' + esc(paymentSettings.khqr_url) + '" alt="KHQR" loading="eager"><b>' + esc(paymentSettings.khqr_recipient_name || '') + '</b><small>KHQR v' + esc(String(paymentSettings.khqr_version || '')) + '</small>';
      renderAmount();
    } catch (error) {
      $id('libraryPaymentQr').textContent = tx(error.message || 'KHQR មិនទាន់រួចរាល់ទេ។');
    }
  }
  function closePaymentDrawer() {
    setDrawer($id('libraryPaymentDrawer'), false);
    selectedBook = null;
  }
  async function submitPayment() {
    const status = $id('libraryPaymentStatus'), file = $id('libraryPaymentReceipt')?.files?.[0];
    if (!state.session?.user?.id) { status.textContent = tx('សូមចូលគណនី Phsar ជាមុនសិន។'); return; }
    if (!paymentSettings?.khqr_url) { status.textContent = tx('KHQR មិនទាន់រួចរាល់ទេ។'); return; }
    if (!file) { status.textContent = tx('សូមជ្រើសរើសបង្កាន់ដៃបង់ប្រាក់។'); return; }
    if (file.size > 20 * 1024 * 1024) { status.textContent = tx('ឯកសារមិនអាចលើស 20MB។'); return; }
    const amount = amountDue();
    if (!(amount > 0)) { status.textContent = tx('KHQR មិនទាន់រួចរាល់ទេ។'); return; }
    const form = new FormData();
    form.append('payment_type', paymentType);
    form.append('khqr_version', String(paymentSettings.khqr_version));
    form.append('expected_amount', amount.toFixed(2));
    if (paymentType === 'membership') form.append('months', $id('libraryMembershipMonths').value);
    else if (selectedBook) form.append('book_id', selectedBook.id);
    form.append('receipt', file);
    const button = $id('libraryPaymentSubmit');
    button.disabled = true;
    status.textContent = tx('កំពុងដាក់ស្នើ…');
    try {
      const result = await api('/api/library/payment-requests', { method: 'POST', body: form, silent: true });
      status.textContent = tx('បានដាក់ស្នើលេខ') + ' ' + (result?.data?.id || '') + '។ ' + tx('រង់ចាំ Admin ផ្ទៀងផ្ទាត់ការទទួលប្រាក់។');
      $id('libraryPaymentReceipt').value = '';
    } catch (error) {
      status.textContent = tx(error.message || 'មិនអាចដាក់ស្នើបានទេ។');
    } finally { button.disabled = false; }
  }
  async function reloadPaymentRequests() {
    const root = $id('libraryPaymentRequests');
    try {
      const result = await api('/api/admin/library/payment-requests', { silent: true });
      const rows = result?.data || [];
      root.innerHTML = rows.length ? rows.map(row => {
        const label = row.payment_type === 'membership'
          ? tx('សមាជិកភាព') + ' ' + row.months + ' ' + tx('ខែ')
          : tx('ទិញសៀវភៅ');
        return '<article class="library-payment-request" data-payment-request="' + esc(row.id) + '">' +
          '<b>' + esc(row.user?.display_name || row.user?.email || row.user_id) + '</b>' +
          '<small>' + esc(row.user?.email || '') + ' · ' + esc(label) + ' · $' + Number(row.amount).toFixed(2) + '</small>' +
          '<small>' + esc(row.created_at || '') + ' · KHQR v' + esc(String(row.khqr_version)) + '</small>' +
          '<a href="' + esc(row.receipt_url) + '" target="_blank" rel="noopener">' + esc(tx('បើកបង្កាន់ដៃ')) + '</a>' +
          '<small>SHA-256: ' + esc(row.receipt_sha256) + '</small>' +
          '<b class="library-payment-status">' + esc(row.status) + '</b>' +
          (row.status === 'pending' ? '<div><button type="button" data-payment-approve="' + esc(row.id) + '">' + esc(tx('អនុម័ត')) + '</button><button type="button" data-payment-reject="' + esc(row.id) + '">' + esc(tx('បដិសេធ')) + '</button></div>' : '') +
          '</article>';
      }).join('') : '<p>' + esc(tx('មិនទាន់មានសំណើទូទាត់ទេ។')) + '</p>';
    } catch (error) { root.textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។'); }
  }
  async function openPaymentAdmin() {
    if (!isAdmin()) return;
    setDrawer($id('libraryPaymentAdminDrawer'), true);
    $id('libraryKhqrCurrent').textContent = tx('កំពុងផ្ទុក KHQR…');
    try {
      const result = await api('/api/admin/library/payment-settings', { silent: true });
      const settings = result?.data || {};
      $id('libraryMonthlyPrice').value = settings.monthly_price ?? 3;
      $id('libraryKhqrRecipient').value = settings.khqr_recipient_name || '';
      $id('libraryKhqrCurrent').innerHTML = settings.khqr_url
        ? '<img src="' + esc(settings.khqr_url) + '" alt="KHQR"><b>' + esc(settings.khqr_recipient_name || '') + '</b><small>' + esc(tx('KHQR កំពុងប្រើ')) + ' · v' + esc(String(settings.khqr_version)) + '</small>'
        : '<small>' + esc(tx('មិនទាន់មាន KHQR')) + '</small>';
      await reloadPaymentRequests();
    } catch (error) { $id('libraryPaymentRequests').textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។'); }
  }
  async function loadSupportChat() {
    if (!state.session?.user?.id) {
      $id('libraryPaymentChatMessages').textContent = tx('សូមចូលគណនី Phsar ជាមុនសិន។');
      return;
    }
    const root = $id('libraryPaymentChatMessages');
    root.innerHTML = '<p class="library-support-chat-empty">' + esc(tx('កំពុងផ្ទុក…')) + '</p>';
    try {
      const result = await api('/api/chat', { silent: true });
      const messages = result?.data?.messages || [];
      root.innerHTML = messages.length ? messages.map(message => {
        const mine = message.sender_role !== 'admin';
        return '<article class="library-support-chat-message ' + (mine ? 'is-user' : 'is-admin') + '">' +
          '<span>' + esc(message.body || '') + '</span><small>' + esc(mine ? 'អ្នក' : 'Admin') + ' · ' + esc(message.created_at || '') + '</small></article>';
      }).join('') : '<p class="library-support-chat-empty">' + esc(tx('មិនទាន់មានសារទេ។')) + '</p>';
      root.scrollTop = root.scrollHeight;
    } catch (error) {
      root.textContent = tx(error.message || 'មិនអាចផ្ទុកប្រវត្តិឆាតបានទេ។');
    }
  }
  async function openSupportChat() {
    if (!state.session?.user?.id) {
      toast(tx('សូមចូលគណនី Phsar ជាមុនសិន។'), 'warning');
      return;
    }
    setDrawer($id('libraryPaymentChatDrawer'), true);
    translateUi();
    await loadSupportChat();
    const input = $id('libraryPaymentChatInput');
    if (input && !input.value.trim() && selectedBook) {
      input.value = 'ខ្ញុំចង់សួរអំពីការទូទាត់ KHQR សម្រាប់សៀវភៅ «' + bookTitle(selectedBook) + '»។';
    }
    input?.focus();
  }
  async function sendSupportChatMessage(event) {
    event.preventDefault();
    const input = $id('libraryPaymentChatInput');
    const body = String(input?.value || '').trim();
    if (!body) return;
    const button = $id('libraryPaymentChatSend');
    button.disabled = true;
    button.textContent = tx('កំពុងផ្ញើ…');
    try {
      await api('/api/chat/messages', { method: 'POST', body: JSON.stringify({ body }), silent: true });
      input.value = '';
      await loadSupportChat();
      toast(tx('ផ្ញើសារបានជោគជ័យ។'));
    } catch (error) {
      toast(tx(error.message || 'មិនអាចផ្ញើសារបានទេ។'), 'error');
    } finally {
      button.disabled = false;
      button.textContent = tx('ផ្ញើសារ');
    }
  }
  function bind() {
    if (document.documentElement.dataset.libraryPaymentBound === '1') return;
    document.documentElement.dataset.libraryPaymentBound = '1';
    translateUi();
    $id('libraryPaymentClose')?.addEventListener('click', closePaymentDrawer);
    $id('libraryPaymentDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentDrawer')) closePaymentDrawer(); });
    $id('libraryPaymentAdminClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentAdminDrawer'), false));
    $id('libraryPaymentAdminDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentAdminDrawer')) setDrawer($id('libraryPaymentAdminDrawer'), false); });
    document.querySelectorAll('[data-library-payment-type]').forEach(el => el.addEventListener('click', () => setPaymentType(el.dataset.libraryPaymentType)));
    $id('libraryMembershipMonths')?.addEventListener('change', renderAmount);
    $id('libraryPaymentSubmit')?.addEventListener('click', () => void submitPayment());
    $id('libraryPaymentChat')?.addEventListener('click', () => void openSupportChat());
    $id('libraryPaymentChatClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentChatDrawer'), false));
    $id('libraryPaymentChatReload')?.addEventListener('click', () => void loadSupportChat());
    $id('libraryPaymentChatDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentChatDrawer')) setDrawer($id('libraryPaymentChatDrawer'), false); });
    $id('libraryPaymentChatForm')?.addEventListener('submit', sendSupportChatMessage);
    $id('libraryPaymentReload')?.addEventListener('click', () => void reloadPaymentRequests());
    $id('bookPaymentAdminOpen')?.addEventListener('click', () => void openPaymentAdmin());
    $id('libraryPaymentSettingsForm')?.addEventListener('submit', async e => {
      e.preventDefault();
      const form = new FormData();
      form.append('monthly_price', $id('libraryMonthlyPrice').value);
      form.append('khqr_recipient_name', $id('libraryKhqrRecipient').value);
      const file = $id('libraryKhqrFile').files?.[0];
      if (file) form.append('khqr', file);
      const button = e.currentTarget.querySelector('[type="submit"]');
      button.disabled = true;
      try {
        await api('/api/admin/library/payment-settings', { method: 'PUT', body: form, silent: true });
        toast(tx('បានរក្សាទុក KHQR និងតម្លៃសមាជិកភាព'));
        $id('libraryKhqrFile').value = '';
        await openPaymentAdmin();
      } catch (error) { toast(tx(error.message || 'មិនអាចរក្សាទុកបានទេ។'), 'error'); }
      finally { button.disabled = false; }
    });
    $id('libraryPaymentRequests')?.addEventListener('click', async e => {
      const approve = e.target.closest('[data-payment-approve]'), reject = e.target.closest('[data-payment-reject]');
      const id = approve?.dataset.paymentApprove || reject?.dataset.paymentReject;
      if (!id) return;
      if (approve && !window.confirm(tx('តើបានផ្ទៀងផ្ទាត់ថាប្រាក់ចូលគណនីពិតប្រាកដហើយឬនៅ?'))) return;
      const button = approve || reject;
      button.disabled = true;
      try {
        await api('/api/admin/library/payment-requests/' + encodeURIComponent(id) + (approve ? '/approve' : '/reject'), {
          method: 'POST', body: JSON.stringify(reject ? { note: 'Rejected by Admin' } : {}), silent: true
        });
        await reloadPaymentRequests();
        toast(tx(approve ? 'បានអនុម័តសំណើ' : 'បានបដិសេធសំណើ'));
      } catch (error) { toast(tx(error.message || 'មិនអាចដំណើរការសំណើបានទេ។'), 'error'); }
      finally { button.disabled = false; }
    });
    // Intercept paid-book clicks before the existing reader handler; free-book behavior is untouched.
    document.addEventListener('click', e => {
      const target = e.target.closest?.('[data-book-open], [data-book-resume], [data-books-all-open]');
      if (!target) return;
      const id = target.dataset.bookOpen || target.dataset.bookResume || target.dataset.booksAllOpen;
      const book = library.list.find(item => item.id === id);
      if (!book || book.access_type !== 'paid') return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      void requestBookOpen(id);
    }, true);
    document.addEventListener('pointerdown', e => {
      const target = e.target.closest?.('[data-book-open], [data-book-resume], [data-books-all-open]');
      if (!target) return;
      const id = target.dataset.bookOpen || target.dataset.bookResume || target.dataset.booksAllOpen;
      const book = library.list.find(item => item.id === id);
      if (book?.access_type === 'paid') e.stopImmediatePropagation();
    }, true);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if ($id('libraryPaymentDrawer')?.classList.contains('open')) closePaymentDrawer();
        if ($id('libraryPaymentAdminDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentAdminDrawer'), false);
        if ($id('libraryPaymentChatDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentChatDrawer'), false);
      }
    });
    new MutationObserver(() => translateUi()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-locale'] });
  }
  bind();
})();
