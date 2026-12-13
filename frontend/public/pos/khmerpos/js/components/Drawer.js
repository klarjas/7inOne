/**
 * DRAWER & CONFIRMATION MODAL CONTROLLER
 * Enforces Drawer-First UI for all normal workflows; small modal only for critical confirmations.
 */

export function openDrawer({ title, bodyHtml, footerHtml = '', wide = false, variant = 'default', onMount = null }) {
  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('app-drawer');
  const titleEl = document.getElementById('drawer-title');
  const bodyEl = document.getElementById('drawer-body');
  const footerEl = document.getElementById('drawer-footer');

  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;
  footerEl.innerHTML = footerHtml;
  footerEl.style.display = footerHtml ? 'flex' : 'none';

  drawer.classList.toggle('wide', Boolean(wide));
  drawer.classList.toggle('drawer-checkout', variant === 'checkout');
  backdrop.classList.add('open');
  drawer.classList.add('open');

  if (typeof onMount === 'function') {
    onMount(bodyEl, footerEl);
  }
}

export function closeDrawer() {
  document.getElementById('drawer-backdrop').classList.remove('open');
  document.getElementById('app-drawer').classList.remove('open', 'drawer-checkout', 'wide');
  document.getElementById('mobile-nav-more')?.classList.remove('active');
}

export function openConfirmModal({ title, message, confirmLabel = 'Confirm', onConfirm }) {
  const modal = document.getElementById('confirm-modal');
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-message').textContent = message;
  const confirmBtn = document.getElementById('confirm-action-btn');
  confirmBtn.textContent = confirmLabel;

  confirmBtn.onclick = () => {
    closeConfirmModal();
    if (typeof onConfirm === 'function') onConfirm();
  };
  modal.classList.add('open');
}

export function closeConfirmModal() {
  document.getElementById('confirm-modal').classList.remove('open');
}

let toastTimer = null;
export function showToast(message) {
  const toast = document.getElementById('app-toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
