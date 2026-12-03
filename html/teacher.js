(() => {
  'use strict';
  const auth = window.portalAuth;
  if (!auth || !auth.requireRole('teacher')) return;
  auth.ensureStores();
  const user = auth.currentUser();
  const $ = (selector) => document.querySelector(selector);
  const read = (key) => {
    try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; }
    catch { return []; }
  };
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
  const dateLabel = (value) => { if (!value) return '—'; const date = new Date(value); return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat(undefined, { year:'numeric', month:'short', day:'numeric' }).format(date); };
  const students = read('cit2011.students');
  const grades = read('cit2011.grades');
  const subjects = read('cit2011.subjects');
  $('#teacher-name').textContent = user.fullName;
  $('#teacher-student-count').textContent = students.length;
  $('#teacher-grade-count').textContent = grades.length;
  $('#teacher-subject-count').textContent = subjects.length;
  $('#teacher-sign-out').addEventListener('click', () => auth.signOut());
  function render() {
    const query = $('#teacher-search').value.trim().toLowerCase();
    const rows = grades.filter((grade) => {
      const student = students.find((item) => item.studentId === grade.studentId);
      return student && `${student.fullName} ${student.studentId} ${grade.subject} ${grade.semester}`.toLowerCase().includes(query);
    }).sort((a,b) => a.subject.localeCompare(b.subject) || a.studentId.localeCompare(b.studentId));
    $('#teacher-results-count').textContent = `${rows.length} ${rows.length === 1 ? 'result' : 'results'}`;
    $('#teacher-grade-rows').innerHTML = rows.map((grade) => {
      const student = students.find((item) => item.studentId === grade.studentId);
      return `<tr><td>${escapeHTML(student.fullName)}</td><td>${escapeHTML(student.studentId)}</td><td>${escapeHTML(grade.subject)}</td><td>${escapeHTML(grade.semester)}</td><td><span class="grade-pill">${escapeHTML(grade.score)}%</span></td><td>${escapeHTML(dateLabel(grade.updatedAt))}</td></tr>`;
    }).join('');
    $('#teacher-empty').classList.toggle('visible', rows.length === 0);
    $('#teacher-grade-table').style.display = rows.length ? 'table' : 'none';
  }
  $('#teacher-search').addEventListener('input', render);
  render();
})();
