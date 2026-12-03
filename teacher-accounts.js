(() => {
  'use strict';
  const auth = window.portalAuth;
  if (!auth || !auth.requireRole('administrator')) return;
  const $ = (selector) => document.querySelector(selector);
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
  function render() {
    const teachers = auth.listAccounts().filter((account) => account.role === 'teacher');
    $('#teacher-account-list').innerHTML = teachers.length
      ? teachers.map((account) => `<li><span>${escapeHTML(account.fullName)} · ${escapeHTML(account.email)}</span><span class="id-pill">Teacher</span></li>`).join('')
      : '<li class="empty-subjects">No teacher accounts yet.</li>';
  }
  $('#accounts-sign-out').addEventListener('click', () => auth.signOut());
  $('#teacher-account-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = $('#account-message');
    message.textContent = '';
    message.classList.remove('error');
    try {
      await auth.createTeacher({ fullName: $('#new-teacher-name').value, email: $('#new-teacher-email').value, password: $('#new-teacher-password').value });
      $('#teacher-account-form').reset();
      message.textContent = 'Account created. Give the sign-in details directly to the teacher.';
      render();
    } catch (error) {
      message.textContent = error.message || 'The account could not be created.';
      message.classList.add('error');
    }
  });
  render();
})();
