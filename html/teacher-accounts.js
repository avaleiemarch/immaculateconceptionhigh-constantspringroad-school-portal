/*
   Course: CIT2011 Web Programming
   Project: Group Project - Immaculate Conception High School Portal
   File: teacher-accounts.js
   Lab: Friday 8-9:50AM
   Group Members:
   1. Avalei March - 2509865
   2. Brandon Cole - 2405942
   3. Gerry Brown - 2506281
   4. Antonique Tulloch - 2401011
*/
(() => {
  'use strict';

  const auth = window.portalAuth;
  if (!auth || !auth.requireRole('administrator')) return;

  const $ = (selector) => document.querySelector(selector);
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

  function renderSubjectOptions() {
    const select = $('#new-teacher-subject');
    if (!select) return;

    let subjects = [];
    try {
      subjects = JSON.parse(localStorage.getItem('cit2011.subjects')) || [];
    } catch (error) {
      subjects = [];
    }

    select.innerHTML = '<option value="">All subjects</option>' +
      subjects.map((subject) =>
        `<option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>`
      ).join('');
  }

  function render() {
    const accounts = auth.listAccounts().filter((account) =>
      account.role === 'teacher' || account.role === 'viewer'
    );

    $('#teacher-account-list').innerHTML = accounts.length
      ? accounts.map((account) => {
          const roleName = account.role === 'viewer' ? 'Portal Viewer' : 'Teacher';
          return `<li><span>${escapeHTML(account.fullName)} · ${escapeHTML(account.email)}</span><span class="id-pill">${roleName}</span></li>`;
        }).join('')
      : '<li class="empty-subjects">No teacher or Portal Viewer accounts yet.</li>';
  }

  $('#accounts-sign-out').addEventListener('click', () => auth.signOut());

  $('#teacher-account-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const message = $('#account-message');
    const role = $('#new-account-role').value;
    const details = {
      fullName: $('#new-teacher-name').value,
      email: $('#new-teacher-email').value,
      password: $('#new-teacher-password').value,
      subject: $('#new-teacher-subject').value
    };

    message.textContent = '';
    message.classList.remove('error');

    try {
      if (role === 'viewer') {
        await auth.createViewer(details);
      } else {
        await auth.createTeacher(details);
      }

      $('#teacher-account-form').reset();
      message.textContent = 'Account created. Give the sign-in details directly to the account holder.';
      render();
    } catch (error) {
      message.textContent = error.message || 'The account could not be created.';
      message.classList.add('error');
    }
  });

  renderSubjectOptions();
  render();
})();
