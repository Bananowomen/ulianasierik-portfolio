'use strict';

const menu = document.getElementById('menu-toggle');
const nav = document.getElementById('navigation');
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav?.addEventListener('click', event => {
  if (event.target.closest('a')) {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

const form = document.getElementById('brief-form');
const status = document.getElementById('form-status');
const copy = JSON.parse(document.getElementById('form-copy').textContent);
form?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const button = form.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(form));
  if (data._honey) return;
  button.disabled = true;
  form.classList.remove('is-sent', 'is-failed');
  status.textContent = copy.sending;
  try {
    const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || String(result.success) === 'false') throw new Error(result.message || 'Send failed');
    form.reset();
    form.classList.add('is-sent');
    status.textContent = copy.sent;
  } catch {
    form.classList.add('is-failed');
    status.textContent = copy.failed;
  } finally {
    button.disabled = false;
  }
});
