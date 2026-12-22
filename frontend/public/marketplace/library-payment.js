/* Library paid access and KHQR payment flow.
   Loaded after app.js so it reuses the existing Marketplace session, API and reader. */
(() => {
  const tx = value => marketplaceUiText(value);
  const $id = id => document.getElementById(id);
  let selectedBook = null, paymentSettings = null, paymentType = 'book', accessCache = null;

  function translateUi() {
    if ($id('libraryPaymentTitle')) $id('libraryPaymentTitle').textContent = tx('សិទ្ធិអានសៀវភៅ');
    if ($id('libraryPaymentHistoryTitle')) $id('libraryPaymentHistoryTitle').textContent = tx('ប្រវត្តិបង់ប្រាក់');
    if ($id('libraryPaymentHistoryDrawerTitle')) $id('libraryPaymentHistoryDrawerTitle').textContent = tx('ប្រវត្តិបង់ប្រាក់');
    if ($id('libraryPaymentHistoryOpen')) $id('libraryPaymentHistoryOpen').textContent = tx('ប្រវត្តិបង់ប្រាក់');
    if ($id('libraryPaymentAdminTitle')) $id('libraryPaymentAdminTitle').textContent = tx('កំណត់ KHQR');
    if ($id('libraryAdminSettingsTitle')) $id('libraryAdminSettingsTitle').textContent = 'Admin';
    if ($id('libraryAdminSettingsBack')) { $id('libraryAdminSettingsBack').textContent = '← ' + tx('បញ្ជី'); $id('libraryAdminSettingsBack').setAttribute('aria-label', tx('ត្រឡប់ទៅបញ្ជី')); }
    if ($id('libraryAdminSettingsClose')) $id('libraryAdminSettingsClose').setAttribute('aria-label', tx('បិទ'));
    document.querySelector('.admin-chat-list-col')?.setAttribute('aria-label', tx('ម៉ឺនុយគ្រប់គ្រងបណ្ណាល័យ'));
    document.querySelector('.admin-chat-tabs')?.setAttribute('aria-label', tx('ផ្នែកបណ្ណាល័យ'));
    document.querySelector('.admin-chat-detail-col')?.setAttribute('aria-label', tx('ព័ត៌មានលម្អិត'));
    $id('libraryAdminSearch')?.setAttribute('aria-label', tx('ស្វែងរកសំណើទូទាត់...'));
    document.querySelectorAll('[data-library-admin-tab]').forEach(button => { const label = button.querySelector('span:last-child'); if (label) label.textContent = tx(({requests:'សំណើទូទាត់',books:'សៀវភៅ',users:'អ្នកប្រើប្រាស់',khqr:'កំណត់ KHQR'})[button.dataset.libraryAdminTab]); });
    if ($id('libraryAdminSearch')) $id('libraryAdminSearch').placeholder = tx('ស្វែងរកសំណើទូទាត់...');
    if ($id('libraryAdminDetailEmpty')) { $id('libraryAdminDetailEmpty').querySelector('b').textContent = tx('ជ្រើសរើសសំណើទូទាត់'); $id('libraryAdminDetailEmpty').querySelector('small').textContent = tx('ជ្រើសរើសធាតុពីបញ្ជីខាងឆ្វេង ដើម្បីមើលព័ត៌មានលម្អិត។'); }
    if ($id('bookAccessAdminOpen')) $id('bookAccessAdminOpen').textContent = '⚙️ ' + tx('កំណត់ KHQR និងការទូទាត់');
    document.querySelectorAll('[data-book-access-pick="free"]').forEach(el => { el.textContent = tx('Free · អានឥតគិតថ្លៃ'); });
    document.querySelectorAll('[data-book-access-pick="paid"]').forEach(el => { el.textContent = tx('Paid · ត្រូវបង់ប្រាក់'); });
    document.querySelectorAll('.admin-library-payment-label').forEach(el => { el.textContent = tx('គ្រប់គ្រង KHQR និងការទូទាត់'); });
    if (state.adminPanel === 'library-payments' && $id('adminPageTitle')) $id('adminPageTitle').textContent = tx('KHQR និងការទូទាត់សៀវភៅ');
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
    if (paymentRequestsCache?.length) renderPaymentRequestList();
    if (selectedPaymentRequestId) renderPaymentRequestDetail();
  }
  function setDrawer(el, open) {
    if (!el) return;
    el.classList.toggle('open', open);
    el.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (typeof syncBodyScrollLock === 'function') syncBodyScrollLock();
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
  async function reloadPaymentHistory(targetId = 'libraryPaymentHistory') {
    const root = $id(targetId);
    if (!root) return;
    if (!state.session?.user?.id) { root.textContent = tx('សូមចូលគណនី Phsar ដើម្បីមើលប្រវត្តិបង់ប្រាក់។'); return; }
    root.textContent = tx('កំពុងផ្ទុកប្រវត្តិបង់ប្រាក់…');
    try {
      const data = await loadMyAccess(true);
      const rows = data?.payments || [];
      const statusLabels = { pending: tx('កំពុងរង់ចាំ'), approved: tx('បានអនុម័ត'), rejected: tx('បានបដិសេធ') };
      root.replaceChildren();
      if (!rows.length) { const empty = document.createElement('p'); empty.className = 'library-payment-history-empty'; empty.textContent = tx('មិនទាន់មានប្រវត្តិបង់ប្រាក់ទេ។'); root.append(empty); return; }
      rows.forEach(row => {
        const item = document.createElement('article'); item.className = 'library-payment-history-item';
        const title = document.createElement('b'); title.textContent = row.payment_type === 'membership' ? tx('សមាជិកភាព') + ' ' + row.months + ' ' + tx('ខែ') : (row.book_title || tx('ទិញសៀវភៅ'));
        const meta = document.createElement('span'); meta.className = 'library-payment-history-meta'; meta.textContent = Number(row.amount).toFixed(2) + ' USD · ' + (row.created_at || '');
        const status = document.createElement('span'); status.className = 'library-payment-status is-' + row.status; status.textContent = statusLabels[row.status] || row.status;
        item.append(title, meta, status);
        if (row.status === 'rejected' && row.rejection_note) { const note = document.createElement('span'); note.className = 'library-payment-rejection-note'; note.textContent = tx('មូលហេតុ៖') + ' ' + row.rejection_note; item.append(note); }
        root.append(item);
      });
    } catch (error) { root.textContent = tx(error.message || 'មិនអាចផ្ទុកប្រវត្តិបង់ប្រាក់បានទេ។'); }
  }
  function openPaymentHistory() {
    if (!state.session?.user?.id) {
      toast(tx('សូមចូលគណនី Phsar ដើម្បីមើលប្រវត្តិបង់ប្រាក់។'), 'warning');
      return;
    }
    setDrawer($id('libraryPaymentHistoryDrawer'), true);
    void reloadPaymentHistory('libraryPaymentHistoryStandalone');
  }
  async function requestBookOpen(id) {
    const book = library.list.find(item => item.id === id);
    if (!book) return;
    if (book.access_type !== 'paid') { void openBook(id); return; }
    try {
      const access = await loadMyAccess(true);
      if (hasAccess(book, access)) { void openBook(id); return; }
      const pendingRequest = (access?.payments || []).some(row =>
        row.payment_type === 'book' && row.book_id === book.id && row.status === 'pending'
      );
      if (pendingRequest) {
        toast(tx('កំពុងរង់ចាំការពិនិត្យ'), 'warning');
        return;
      }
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
  let paymentRequestsCache = [];
  let selectedPaymentRequestId = null;
  let libraryAdminTab = 'requests';
  function paymentRequestLabel(row) {
    return row.payment_type === 'membership'
      ? tx('សមាជិកភាព') + ' ' + row.months + ' ' + tx('ខែ')
      : tx('ទិញសៀវភៅ') + (row.book_title ? ' · ' + row.book_title : '');
  }
  let receiptPreviewBackRelease = null;
  function closePaymentReceiptPreview() {
    const overlay = document.querySelector('.library-receipt-preview');
    if (!overlay) return;
    const release = receiptPreviewBackRelease;
    receiptPreviewBackRelease = null;
    release?.();
    overlay.remove();
    syncBodyScrollLock();
  }
  function openPaymentReceiptPreview(url) {
    if (!url) return;
    closePaymentReceiptPreview();
    const overlay = document.createElement('div');
    overlay.className = 'seller-chat-image-preview library-receipt-preview';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', tx('បើកបង្កាន់ដៃ'));
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'seller-chat-image-preview-close';
    close.setAttribute('aria-label', tx('បិទ'));
    close.textContent = '×';
    const image = document.createElement('img');
    image.src = url;
    image.alt = tx('បើកបង្កាន់ដៃ');
    overlay.append(close, image);
    overlay.addEventListener('click', event => {
      if (event.target === overlay || event.target === close) closePaymentReceiptPreview();
    });
    document.body.append(overlay);
    syncBodyScrollLock();
    receiptPreviewBackRelease = overlayBackGuard(closePaymentReceiptPreview);
    close.focus({ preventScroll: true });
  }
  function renderPaymentRequestDetail() {
    const root = $id('libraryPaymentDetail');
    const empty = $id('libraryAdminDetailEmpty');
    if (!root) return;
    const row = paymentRequestsCache.find(item => String(item.id) === String(selectedPaymentRequestId));
    if (!row) {
      root.hidden = true;
      if (empty) empty.hidden = libraryAdminTab !== 'requests';
      root.innerHTML = '';
      return;
    }
    if (empty) empty.hidden = true;
    root.hidden = libraryAdminTab !== 'requests';
    const status = { pending: tx('កំពុងរង់ចាំ'), approved: tx('បានអនុម័ត'), rejected: tx('បានបដិសេធ') }[row.status] || row.status;
    root.innerHTML = '<div class="admin-chat-detail-head"><div><small>' + esc(tx('ព័ត៌មានលម្អិត')) + '</small><h3>' + esc(row.user?.display_name || row.user?.email || row.user_id) + '</h3><p>' + esc(row.user?.email || '') + '</p></div><span class="library-payment-status is-' + esc(row.status) + '">' + esc(status) + '</span></div>' +
      '<dl class="admin-chat-detail-info"><div><dt>' + esc(tx('ប្រភេទ')) + '</dt><dd>' + esc(paymentRequestLabel(row)) + '</dd></div><div><dt>' + esc(tx('ចំនួនទឹកប្រាក់')) + '</dt><dd>$' + Number(row.amount || 0).toFixed(2) + ' USD</dd></div><div><dt>' + esc(tx('កាលបរិច្ឆេទ')) + '</dt><dd>' + esc(row.created_at || '—') + '</dd></div><div><dt>KHQR</dt><dd>v' + esc(String(row.khqr_version || '—')) + '</dd></div><div><dt>SHA-256</dt><dd class="admin-chat-hash">' + esc(row.receipt_sha256 || '—') + '</dd></div></dl>' +
      (row.receipt_url ? '<button type="button" class="admin-chat-receipt" data-payment-receipt-preview="' + esc(row.receipt_url) + '">' + esc(tx('បើកបង្កាន់ដៃ')) + '</button>' : '') +
      (row.status === 'pending' ? '<div class="admin-chat-detail-actions"><button type="button" data-payment-approve="' + esc(row.id) + '">' + esc(tx('អនុម័ត')) + '</button><button type="button" data-payment-reject="' + esc(row.id) + '">' + esc(tx('បដិសេធ')) + '</button></div>' : '');
  }
  function renderPaymentRequestList() {
    const root = $id('libraryPaymentRequests');
    if (!root) return;
    const query = String($id('libraryAdminSearch')?.value || '').trim().toLocaleLowerCase();
    const rows = paymentRequestsCache.filter(row => {
      const haystack = [row.user?.display_name, row.user?.email, row.user_id, row.book_title, paymentRequestLabel(row), row.status].join(' ').toLocaleLowerCase();
      return !query || haystack.includes(query);
    });
    root.innerHTML = rows.length ? rows.map(row => {
      const active = String(row.id) === String(selectedPaymentRequestId);
      const status = { pending: tx('កំពុងរង់ចាំ'), approved: tx('បានអនុម័ត'), rejected: tx('បានបដិសេធ') }[row.status] || row.status;
      return '<button type="button" class="admin-chat-request' + (active ? ' is-active' : '') + '" data-payment-select="' + esc(row.id) + '" aria-pressed="' + String(active) + '">' +
        '<span class="admin-chat-request-main"><b>' + esc(row.user?.display_name || row.user?.email || row.user_id) + '</b><small>' + esc(paymentRequestLabel(row)) + '</small><small>' + esc(row.created_at || '') + '</small></span>' +
        '<span class="admin-chat-request-meta"><b>$' + Number(row.amount || 0).toFixed(2) + '</b><small class="library-payment-status is-' + esc(row.status) + '">' + esc(status) + '</small></span></button>';
    }).join('') : '<p class="admin-chat-empty">' + esc(tx(query ? 'មិនមានលទ្ធផលស្វែងរកទេ។' : 'មិនទាន់មានសំណើទូទាត់ទេ។')) + '</p>';
  }
  async function reloadPaymentRequests() {
    const root = $id('libraryPaymentRequests');
    if (root) root.textContent = tx('កំពុងផ្ទុក…');
    try {
      const result = await api('/api/admin/library/payment-requests', { silent: true });
      paymentRequestsCache = result?.data || [];
      if (!paymentRequestsCache.some(row => String(row.id) === String(selectedPaymentRequestId))) {
        selectedPaymentRequestId = paymentRequestsCache.find(row => row.status === 'pending')?.id || paymentRequestsCache[0]?.id || null;
      }
      renderPaymentRequestList();
      renderPaymentRequestDetail();
    } catch (error) {
      if (root) root.textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។');
    }
  }
  function syncLibraryAdminDrawerPanels() {
    const drawer = $id('adminDrawer');
    if (!drawer) return;
    // Inside the Admin page the tabs must stay usable: the list column is only put aside for a chosen payment request on a phone.
    const inline = drawer.classList.contains('is-inline');
    const detailOpen = drawer.classList.contains('is-detail-open') && (!inline || (libraryAdminTab === 'requests' && window.matchMedia('(max-width: 1023px)').matches));
    const list = drawer.querySelector('.admin-chat-list-col');
    const detail = drawer.querySelector('.admin-chat-detail-col');
    if (list) {
      list.inert = detailOpen;
      list.setAttribute('aria-hidden', String(detailOpen));
    }
    if (detail) {
      detail.inert = !detailOpen && !inline;
      detail.setAttribute('aria-hidden', String(!detailOpen && !inline));
    }
  }
  function setLibraryAdminTab(tab) {
    libraryAdminTab = ['requests', 'books', 'users', 'khqr'].includes(tab) ? tab : 'requests';
    if ($id('adminDrawer')) $id('adminDrawer').dataset.libraryTab = libraryAdminTab;
    document.querySelectorAll('[data-library-admin-tab]').forEach(button => {
      const active = button.dataset.libraryAdminTab === libraryAdminTab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const isRequests = libraryAdminTab === 'requests';
    if ($id('libraryPaymentRequests')) $id('libraryPaymentRequests').hidden = !isRequests;
    if ($id('libraryAdminSearchWrap')) $id('libraryAdminSearchWrap').hidden = !isRequests;
    if ($id('libraryAdminDetailEmpty')) $id('libraryAdminDetailEmpty').hidden = !isRequests || Boolean(selectedPaymentRequestId);
    if ($id('libraryPaymentDetail')) $id('libraryPaymentDetail').hidden = !isRequests || !selectedPaymentRequestId;
    if ($id('libraryAdminBooksPanel')) $id('libraryAdminBooksPanel').hidden = libraryAdminTab !== 'books';
    if ($id('libraryAdminUsersPanel')) $id('libraryAdminUsersPanel').hidden = libraryAdminTab !== 'users';
    if ($id('libraryAdminKhqrPanel')) $id('libraryAdminKhqrPanel').hidden = libraryAdminTab !== 'khqr';
    if (libraryAdminTab === 'books') void loadLibraryAdminBooks();
    if (libraryAdminTab === 'users') void loadLibraryAdminUsers();
    $id('adminDrawer')?.classList.toggle('is-detail-open', libraryAdminTab !== 'requests' || Boolean(selectedPaymentRequestId));
    syncLibraryAdminDrawerPanels();
    if (isRequests) { renderPaymentRequestList(); renderPaymentRequestDetail(); }
  }
  let libraryAdminPanelPlaceholder = null;
  let libraryAdminDrawerBackRelease = null;
  let libraryAdminOpener = null;
  function closeLibraryAdminSettingsDrawer() {
    const drawer = $id('adminDrawer');
    if (drawer?.classList.contains('is-inline')) { returnLibraryAdminToList(); return; }
    setDrawer(drawer, false);
    if (drawer) drawer.inert = true;
    const panel = $id('adminLibraryPaymentPanel');
    if (panel && libraryAdminPanelPlaceholder?.parentNode) {
      libraryAdminPanelPlaceholder.parentNode.replaceChild(panel, libraryAdminPanelPlaceholder);
    }
    libraryAdminPanelPlaceholder = null;
    const release = libraryAdminDrawerBackRelease;
    libraryAdminDrawerBackRelease = null;
    release?.();
    if (typeof syncBodyScrollLock === 'function') syncBodyScrollLock();
    libraryAdminOpener?.focus?.({ preventScroll: true });
    libraryAdminOpener = null;
  }
  // KHQR settings form shown inside the book post drawer's «KHQR និងការទូទាត់» tab (moved there, put back when leaving)
  let libraryKhqrFormPlaceholder = null;
  function restoreLibraryKhqrSettings() {
    const form = $id('libraryPaymentSettingsForm');
    if (form && libraryKhqrFormPlaceholder?.parentNode) libraryKhqrFormPlaceholder.parentNode.replaceChild(form, libraryKhqrFormPlaceholder);
    libraryKhqrFormPlaceholder = null;
  }
  function mountLibraryKhqrSettings(mount) {
    const form = $id('libraryPaymentSettingsForm');
    if (!isAdmin() || !form || !mount) return;
    if (form.parentNode !== mount) {
      if (!libraryKhqrFormPlaceholder) {
        libraryKhqrFormPlaceholder = document.createComment('library-khqr-form-position');
        form.parentNode.insertBefore(libraryKhqrFormPlaceholder, form);
      }
      mount.appendChild(form);
    }
    translateUi();
    void openPaymentAdmin();
  }
  window.mountLibraryKhqrSettings = mountLibraryKhqrSettings;
  window.restoreLibraryKhqrSettings = restoreLibraryKhqrSettings;
  // Admin page «គ្រប់គ្រង KHQR និងការទូទាត់» (decision 2026-12-22, owner): the Library Admin (requests, books, users, KHQR)
  // is shown inside the Admin page, not as a drawer. The same #adminDrawer markup is moved into the Admin panel once and
  // marked .is-inline (no .open, so it never locks page scroll); all its tab / list / detail code keeps working.
  function showLibraryAdminInline(tab) {
    if (!isAdmin()) return;
    restoreLibraryKhqrSettings();
    const panel = $id('adminLibraryPaymentPanel'), mount = $id('libraryAdminSettingsMount'), drawer = $id('adminDrawer');
    const section = document.querySelector('#view-admin [data-admin-panel="library-payments"]');
    if (!panel || !mount || !drawer || !section) return;
    if (panel.parentNode !== mount) mount.appendChild(panel);
    if (drawer.parentNode !== section) section.prepend(drawer);
    drawer.classList.add('is-inline'); drawer.classList.remove('open');
    drawer.inert = false; drawer.setAttribute('aria-hidden', 'false');
    drawer.querySelector('.admin-chat-panel')?.removeAttribute('aria-modal');
    drawer.querySelector('.admin-chat-panel')?.setAttribute('role', 'region');
    selectedPaymentRequestId = null;
    drawer.classList.remove('is-detail-open');
    setLibraryAdminTab(typeof tab === 'string' ? tab : libraryAdminTab || 'requests');
    translateUi();
    void openPaymentAdmin();
  }
  window.showLibraryAdminInline = showLibraryAdminInline;
  // ===== «សៀវភៅ» and «អ្នកប្រើប្រាស់» tabs of the Library Admin (decision 2026-12-22, owner) =====
  let adminBooksCache = [], adminBooksFilter = 'all', adminUsersCache = null, adminUsersFilter = 'all';
  const money = v => '$' + Number(v || 0).toFixed(2);
  const shortDate = v => { const d = new Date(v); return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString(state.locale === 'en' ? 'en-GB' : state.locale === 'zh-CN' ? 'zh-CN' : 'km-KH', { day: 'numeric', month: 'short', year: 'numeric' }); };
  async function loadLibraryAdminBooks() {
    const list = $id('libraryAdminBooksList'); if (!list) return;
    if (!adminBooksCache.length) list.innerHTML = '<div class="library-admin-empty">' + esc(tx('កំពុងផ្ទុក…')) + '</div>';
    try { const res = await api('/api/admin/library/books'); adminBooksCache = Array.isArray(res?.data) ? res.data : []; }
    catch (error) { list.innerHTML = '<div class="library-admin-empty">' + esc(error.message || tx('មិនអាចផ្ទុកបានទេ។')) + '</div>'; return; }
    renderLibraryAdminBooks();
  }
  function renderLibraryAdminBooks() {
    const list = $id('libraryAdminBooksList'); if (!list) return;
    const q = String($id('libraryAdminBooksSearch')?.value || '').trim().toLowerCase();
    const rows = adminBooksCache.filter(b => {
      if (adminBooksFilter === 'pdf' && b.content_type === 'audiobook') return false;
      if (adminBooksFilter === 'audiobook' && b.content_type !== 'audiobook') return false;
      if (adminBooksFilter === 'paid' && b.access_type !== 'paid') return false;
      if (adminBooksFilter === 'hidden' && b.status === 'published') return false;
      return !q || (bookTitle(b) + ' ' + (b.author || '')).toLowerCase().includes(q);
    });
    $id('libraryAdminBooksCount').textContent = tx('សៀវភៅ') + ' ' + rows.length + ' / ' + adminBooksCache.length;
    list.innerHTML = rows.length ? rows.map(b => {
      const hidden = b.status === 'hidden', draft = b.status === 'draft', paid = b.access_type === 'paid', audio = b.content_type === 'audiobook';
      const price = paid ? (b.sale_price != null ? money(b.sale_price) : money(b.original_price)) : tx('ឥតគិតថ្លៃ');
      return '<article class="library-admin-row' + (hidden || draft ? ' is-hidden' : '') + '">' +
        '<div class="library-admin-thumb">' + bookCoverHtml(b) + '</div>' +
        '<div class="library-admin-main"><b data-user-content>' + esc(bookTitle(b)) + '</b><small data-user-content>' + esc(b.author || '—') + '</small>' +
        '<span class="library-admin-tags"><i>' + (audio ? '🎧 ' + esc(tx('សំឡេង')) : 'PDF') + '</i><i class="' + (paid ? 'is-paid' : '') + '">' + esc(price) + '</i>' + (hidden ? '<i class="is-hidden">' + esc(tx('លាក់')) + '</i>' : '') + (draft ? '<i class="is-hidden">' + esc(tx('ព្រាង · មិនទាន់មានឯកសារ')) + '</i>' : '') + '</span></div>' +
        '<div class="library-admin-stat"><b>' + Number(b.read_count || 0).toLocaleString() + '</b><small>' + esc(tx('អ្នកអាន')) + '</small></div>' +
        '<div class="library-admin-actions">' +
          '<button type="button" data-library-book-act="edit" data-id="' + esc(b.id) + '" aria-label="' + esc(tx('កែ')) + '" title="' + esc(tx('កែ')) + '">' + ic('edit', 17) + '</button>' +
          (draft ? '' : '<button type="button" data-library-book-act="' + (hidden ? 'show' : 'hide') + '" data-id="' + esc(b.id) + '" aria-label="' + esc(tx(hidden ? 'បង្ហាញ' : 'លាក់')) + '" title="' + esc(tx(hidden ? 'បង្ហាញ' : 'លាក់')) + '">' + ic(hidden ? 'eye' : 'ban', 17) + '</button>') +
          '<button type="button" class="is-danger" data-library-book-act="delete" data-id="' + esc(b.id) + '" aria-label="' + esc(tx('លុប')) + '" title="' + esc(tx('លុប')) + '">' + ic('trash', 17) + '</button>' +
        '</div></article>';
    }).join('') : '<div class="library-admin-empty">' + esc(tx('រកមិនឃើញសៀវភៅទេ។')) + '</div>';
  }
  async function libraryBookAction(button) {
    const id = button.dataset.id, act = button.dataset.libraryBookAct, book = adminBooksCache.find(b => String(b.id) === String(id));
    if (!book) return;
    if (act === 'edit') {
      // the edit drawer reads the book from the library list; load it first when the Admin page was opened directly
      if (!library.list.some(b => String(b.id) === String(id))) { const busy = uxBusy(button); await loadLibraryBooks(true); uxDone(busy, true); }
      void openBookDrawer(id); return;
    }
    if (act === 'delete') {
      const ok = await appDialog({ title: tx('លុបសៀវភៅ?'), message: '«' + bookTitle(book) + '» ' + tx('នឹងត្រូវលុបជាអចិន្ត្រៃយ៍ ហើយមិនអាចយកមកវិញបានទេ។'), confirmLabel: tx('លុប'), danger: true });
      if (!ok) return;
    }
    const busy = uxBusy(button);
    try {
      if (act === 'delete') await api('/api/admin/library/books/' + encodeURIComponent(id), { method: 'DELETE' });
      else await api('/api/admin/library/books/' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ status: act === 'hide' ? 'hidden' : 'published' }) });
      uxDone(busy, true);
      toast(tx(act === 'delete' ? 'បានលុបសៀវភៅ។' : act === 'hide' ? 'បានលាក់សៀវភៅ។' : 'បានបង្ហាញសៀវភៅ។'));
      await loadLibraryAdminBooks();
      void window.loadLibraryBooks?.(true);
    } catch (error) { uxDone(busy, false); toast(error.message || tx('មិនអាចរក្សាទុកបានទេ។'), 'error'); }
  }
  async function loadLibraryAdminUsers() {
    const list = $id('libraryAdminUsersList'); if (!list) return;
    if (!adminUsersCache) list.innerHTML = '<div class="library-admin-empty">' + esc(tx('កំពុងផ្ទុក…')) + '</div>';
    try { const res = await api('/api/admin/library/users'); adminUsersCache = Array.isArray(res?.data) ? res.data : []; }
    catch (error) { list.innerHTML = '<div class="library-admin-empty">' + esc(error.message || tx('មិនអាចផ្ទុកបានទេ។')) + '</div>'; return; }
    renderLibraryAdminUsers();
  }
  function renderLibraryAdminUsers() {
    const list = $id('libraryAdminUsersList'); if (!list || !adminUsersCache) return;
    const q = String($id('libraryAdminUsersSearch')?.value || '').trim().toLowerCase(), now = Date.now();
    const rows = adminUsersCache.filter(u => {
      const active = u.membership_expires_at && new Date(u.membership_expires_at).getTime() > now;
      if (adminUsersFilter === 'active' && !active) return false;
      if (adminUsersFilter === 'expired' && (active || !u.membership_expires_at)) return false;
      if (adminUsersFilter === 'books' && !(u.book_count > 0)) return false;
      return !q || ((u.name || '') + ' ' + (u.email || '')).toLowerCase().includes(q);
    });
    $id('libraryAdminUsersCount').textContent = tx('អ្នកប្រើប្រាស់') + ' ' + rows.length + ' / ' + adminUsersCache.length;
    list.innerHTML = rows.length ? rows.map(u => {
      const active = u.membership_expires_at && new Date(u.membership_expires_at).getTime() > now;
      const member = !u.membership_expires_at ? '<i>' + esc(tx('មិនមែនសមាជិក')) + '</i>' : '<i class="' + (active ? 'is-paid' : 'is-hidden') + '">' + esc(tx(active ? 'សមាជិកដល់' : 'ផុតកំណត់')) + ' ' + esc(shortDate(u.membership_expires_at)) + '</i>';
      const initial = esc(String(u.name || u.email || '?').trim().charAt(0).toUpperCase());
      return '<article class="library-admin-row is-user">' +
        '<div class="library-admin-avatar">' + (u.avatar_url ? '<img src="' + esc(u.avatar_url) + '" alt="" loading="lazy">' : initial) + '</div>' +
        '<div class="library-admin-main"><b data-user-content>' + esc(u.name || '—') + '</b><small data-user-content>' + esc(u.email || '') + '</small><span class="library-admin-tags">' + member + (u.book_count ? '<i>' + esc(tx('ទិញ')) + ' ' + u.book_count + ' ' + esc(tx('ក្បាល')) + '</i>' : '') + '</span></div>' +
        '<div class="library-admin-stat"><b>' + money(u.total_paid) + '</b><small>' + esc(tx('បានបង់សរុប')) + '</small></div>' +
        '<div class="library-admin-stat is-soft"><b>' + esc(shortDate(u.last_paid_at)) + '</b><small>' + esc(tx('បង់ចុងក្រោយ')) + '</small></div>' +
        '</article>';
    }).join('') : '<div class="library-admin-empty">' + esc(tx('មិនទាន់មានអ្នកបង់ប្រាក់ទេ។')) + '</div>';
  }
  document.addEventListener('click', event => {
    const f = event.target.closest('[data-library-books-filter]');
    if (f) { adminBooksFilter = f.dataset.libraryBooksFilter; f.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('is-active', b === f)); renderLibraryAdminBooks(); return; }
    const uf = event.target.closest('[data-library-users-filter]');
    if (uf) { adminUsersFilter = uf.dataset.libraryUsersFilter; uf.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('is-active', b === uf)); renderLibraryAdminUsers(); return; }
    const act = event.target.closest('[data-library-book-act]');
    if (act) void libraryBookAction(act);
  });
  document.addEventListener('input', event => {
    if (event.target.id === 'libraryAdminBooksSearch') renderLibraryAdminBooks();
    if (event.target.id === 'libraryAdminUsersSearch') renderLibraryAdminUsers();
  });
  function openLibraryAdminSettingsDrawer(opener, tab) {
    if (!isAdmin()) return;
    if ($id('adminDrawer')?.classList.contains('is-inline')) { showLibraryAdminInline(tab); return; }
    restoreLibraryKhqrSettings();
    const panel = $id('adminLibraryPaymentPanel');
    const mount = $id('libraryAdminSettingsMount');
    const drawer = $id('adminDrawer');
    if (!panel || !mount || !drawer) return;
    libraryAdminOpener = opener?.currentTarget || opener || document.activeElement;
    if (panel.parentNode !== mount) {
      libraryAdminPanelPlaceholder = document.createComment('library-admin-panel-position');
      panel.parentNode.insertBefore(libraryAdminPanelPlaceholder, panel);
      mount.appendChild(panel);
    }
    drawer.inert = false;
    selectedPaymentRequestId = null;
    drawer.classList.remove('is-detail-open');
    setLibraryAdminTab(typeof tab === 'string' ? tab : 'requests');
    setDrawer(drawer, true);
    libraryAdminDrawerBackRelease?.();
    libraryAdminDrawerBackRelease = overlayBackGuard(() => closeLibraryAdminSettingsDrawer());
    translateUi();
    void openPaymentAdmin();
  }
  window.openLibraryAdminSettingsDrawer = openLibraryAdminSettingsDrawer;
  function returnLibraryAdminToList() {
    setLibraryAdminTab('requests');
    $id('adminDrawer')?.classList.remove('is-detail-open');
    syncLibraryAdminDrawerPanels();
  }
  async function openPaymentAdmin() {
    if (!isAdmin()) return;
    const status = $id('libraryPaymentAdminStatus');
    if (status) status.textContent = tx('កំពុងផ្ទុក…');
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
      if (status) status.textContent = '';
    } catch (error) {
      if (status) status.textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។');
      else $id('libraryPaymentRequests').textContent = error.message || tx('មិនអាចដំណើរការសំណើបានទេ។');
    }
  }
  window.loadLibraryPaymentAdminPanel = openPaymentAdmin;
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
    window.addEventListener('resize', syncLibraryAdminDrawerPanels, { passive: true });
    $id('bookAccessAdminOpen')?.addEventListener('click', openLibraryAdminSettingsDrawer);
    $id('libraryAdminSettingsBack')?.addEventListener('click', returnLibraryAdminToList);
    $id('libraryAdminSettingsClose')?.addEventListener('click', closeLibraryAdminSettingsDrawer);
    $id('adminDrawer')?.addEventListener('click', e => { if (e.target === $id('adminDrawer')) closeLibraryAdminSettingsDrawer(); });
    document.querySelectorAll('[data-library-admin-tab]').forEach(button => button.addEventListener('click', () => {
      setLibraryAdminTab(button.dataset.libraryAdminTab);
      if (button.dataset.libraryAdminTab === 'khqr') void openPaymentAdmin();
    }));
    $id('libraryAdminSearch')?.addEventListener('input', renderPaymentRequestList);
    $id('libraryPaymentRequests')?.addEventListener('click', event => {
      const row = event.target.closest('[data-payment-select]');
      if (!row) return;
      selectedPaymentRequestId = row.dataset.paymentSelect;
      setLibraryAdminTab('requests');
      $id('adminDrawer')?.classList.add('is-detail-open');
    });
    $id('libraryPaymentHistoryOpen')?.addEventListener('click', openPaymentHistory);
    $id('libraryPaymentHistoryClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentHistoryDrawer'), false));
    $id('libraryPaymentHistoryDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentHistoryDrawer')) setDrawer($id('libraryPaymentHistoryDrawer'), false); });
    $id('libraryPaymentClose')?.addEventListener('click', closePaymentDrawer);
    $id('libraryPaymentDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentDrawer')) closePaymentDrawer(); });
    document.querySelectorAll('[data-library-payment-type]').forEach(el => el.addEventListener('click', () => setPaymentType(el.dataset.libraryPaymentType)));
    $id('libraryMembershipMonths')?.addEventListener('change', renderAmount);
    $id('libraryPaymentSubmit')?.addEventListener('click', () => void submitPayment());
    $id('libraryPaymentChat')?.addEventListener('click', () => void openSupportChat());
    $id('libraryPaymentChatClose')?.addEventListener('click', () => setDrawer($id('libraryPaymentChatDrawer'), false));
    $id('libraryPaymentChatReload')?.addEventListener('click', () => void loadSupportChat());
    $id('libraryPaymentChatDrawer')?.addEventListener('click', e => { if (e.target === $id('libraryPaymentChatDrawer')) setDrawer($id('libraryPaymentChatDrawer'), false); });
    $id('libraryPaymentChatForm')?.addEventListener('submit', sendSupportChatMessage);
    $id('libraryPaymentReload')?.addEventListener('click', () => void reloadPaymentRequests());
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
    $id('libraryPaymentDetail')?.addEventListener('click', async e => {
      const receipt = e.target.closest('[data-payment-receipt-preview]');
      if (receipt) {
        e.preventDefault();
        openPaymentReceiptPreview(receipt.dataset.paymentReceiptPreview);
        return;
      }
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
        if (document.querySelector('.library-receipt-preview')) { closePaymentReceiptPreview(); return; }
        if ($id('adminDrawer')?.classList.contains('open')) closeLibraryAdminSettingsDrawer();
        if ($id('libraryPaymentDrawer')?.classList.contains('open')) closePaymentDrawer();
        if ($id('libraryPaymentHistoryDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentHistoryDrawer'), false);
        if ($id('libraryPaymentChatDrawer')?.classList.contains('open')) setDrawer($id('libraryPaymentChatDrawer'), false);
      }
    });
    new MutationObserver(() => translateUi()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-locale'] });
  }
  bind();
})();
