/*
    Course: CIT2011 Web Programming
    Project: Group Project - Immaculate Conception High School Portal
    File: html/about.js
    Lab: Friday 8-9:50AM

    Group Members:
    1. Avalei March - 2509865
    2. Brandon Cole - 2405942
    3. Gerry Brown - 2506281
    4. Antonique Tulloch - 2401011
*/

(() => {
  'use strict';

  const list = document.getElementById('faculty-directory');
  if (!list) return;

  const escapeHTML = (value) => String(value ?? '').replace(/[&<>\"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

  function readList(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  async function renderFaculty() {
    if (window.portalSeedPromise) await window.portalSeedPromise;

    const accounts = readList('cit2011.accounts');
    const subjects = readList('cit2011.subjects');
    const fallbackSubject = subjects.length ? subjects.join(', ') : 'To be assigned';
    const teachers = accounts.filter((account) => account.role === 'teacher');

    if (teachers.length === 0) {
      list.innerHTML =
        '<li>No teachers have been added to the portal yet. An administrator adds them from Login and data setup.</li>';
      return;
    }

    list.innerHTML = teachers
      .map((teacher) =>
        `<li><strong>${escapeHTML(teacher.fullName)}</strong>` +
        `<span class="faculty-email">${escapeHTML(teacher.email)}</span>` +
        `<span class="faculty-subject"><b>Subject:</b> ${escapeHTML(teacher.subject || fallbackSubject)}</span></li>`
      )
      .join('');
  }

  renderFaculty();
})();
