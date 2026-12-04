/*
    Course: CIT2011 Web Programming
    Project: Group Project - Immaculate Conception High School Portal
    File: html/teacher.js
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
  if (!auth || !auth.requireRole('teacher')) return;

  auth.ensureStores();

  const $ = (selector) => document.querySelector(selector);

  function readList(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function saveGrades() {
    try {
      localStorage.setItem('cit2011.grades', JSON.stringify(grades));
      return true;
    } catch {
      return false;
    }
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  function dateLabel(value) {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  }

  const students = readList('cit2011.students');
  const subjects = readList('cit2011.subjects');
  let grades = readList('cit2011.grades');

  const user = auth.currentUser();
  $('#teacher-name').textContent = user.fullName;
  $('#teacher-student-count').textContent = students.length;
  $('#teacher-grade-count').textContent = grades.length;
  $('#teacher-subject-count').textContent = subjects.length;

  $('#teacher-sign-out').addEventListener('click', () => auth.signOut());

  function renderGradeOverview() {
    const query = $('#teacher-search').value.trim().toLowerCase();

    const rows = grades.filter((grade) => {
      const student = students.find(
        (item) => String(item.studentId) === String(grade.studentId)
      );

      return student &&
        `${student.fullName} ${student.studentId} ${grade.subject} ${grade.semester}`
          .toLowerCase()
          .includes(query);
    }).sort((a, b) =>
      String(a.subject).localeCompare(String(b.subject)) ||
      String(a.studentId).localeCompare(String(b.studentId))
    );

    $('#teacher-results-count').textContent =
      `${rows.length} ${rows.length === 1 ? 'result' : 'results'}`;

    $('#teacher-grade-rows').innerHTML = rows.map((grade) => {
      const student = students.find(
        (item) => String(item.studentId) === String(grade.studentId)
      );

      return `<tr>
        <td>${escapeHTML(student.fullName)}</td>
        <td>${escapeHTML(student.studentId)}</td>
        <td>${escapeHTML(grade.subject)}</td>
        <td>${escapeHTML(grade.semester)}</td>
        <td><span class="grade-pill">${escapeHTML(grade.score)}%${window.portalGrades.badge(grade.score)}</span></td>
        <td>${escapeHTML(dateLabel(grade.updatedAt))}</td>
      </tr>`;
    }).join('');

    $('#teacher-empty').classList.toggle('visible', rows.length === 0);
    $('#teacher-grade-table').style.display = rows.length ? 'table' : 'none';
  }

  function subjectsForTeacher() {
    const assigned = String(user.subject || '').trim();
    const sorted = subjects
      .slice()
      .sort((a, b) => String(a).localeCompare(String(b)));

    if (!assigned) return sorted;

    // The teacher's own subject comes first and is selected; every other
    // subject on the school list stays available for grade entry.
    const own = sorted.filter(
      (subject) => String(subject).toLowerCase() === assigned.toLowerCase()
    );
    const others = sorted.filter(
      (subject) => String(subject).toLowerCase() !== assigned.toLowerCase()
    );

    return own.concat(others);
  }

  function renderSubjectOptions() {
    const select = $('#teacher-subject');
    const available = subjectsForTeacher();
    select.replaceChildren();

    available.forEach((subject) => {
      select.add(new Option(subject, subject));
    });

    select.disabled = available.length === 0;

    if (available.length === 0) {
      $('#teacher-grade-status').textContent =
        'An administrator needs to add subjects before grades can be entered.';
    }
  }

  function renderStudentOptions() {
    const select = $('#teacher-report-student');
    select.replaceChildren();

    students
      .slice()
      .sort((a, b) => String(a.fullName).localeCompare(String(b.fullName)))
      .forEach((student) => {
        select.add(new Option(
          `${student.fullName} · ${student.studentId}`,
          student.studentId
        ));
      });

    select.disabled = students.length === 0;
  }

  function renderGradeInputs() {
    const subject = $('#teacher-subject').value;
    const body = $('#teacher-grade-inputs');
    body.replaceChildren();

    if (!students.length || !subject) {
      const row = body.insertRow();
      const cell = row.insertCell();
      cell.colSpan = 4;
      cell.textContent = students.length
        ? 'Choose a subject to display students.'
        : 'No students are in the registry yet.';
      return;
    }

    students
      .slice()
      .sort((a, b) => String(a.fullName).localeCompare(String(b.fullName)))
      .forEach((student) => {
        const semester = String(student.activeSemester || '').trim();
        const existingGrade = grades.find((grade) =>
          String(grade.studentId) === String(student.studentId) &&
          grade.subject === subject &&
          grade.semester === semester
        );

        const row = body.insertRow();
        row.insertCell().textContent = student.fullName;
        row.insertCell().textContent = student.studentId;
        row.insertCell().textContent = semester || 'Set in admin dashboard';

        const input = document.createElement('input');
        input.type = 'number';
        input.min = '0';
        input.max = '100';
        input.step = '0.01';
        input.value = existingGrade ? existingGrade.score : '';
        input.dataset.studentId = student.studentId;
        input.dataset.semester = semester;
        input.setAttribute(
          'aria-label',
          `Score for ${student.fullName}`
        );
        input.disabled = !semester;

        const scoreCell = row.insertCell();
        scoreCell.append(input);
      });
  }

  function renderReportCard() {
    const studentId = $('#teacher-report-student').value;
    const student = students.find(
      (item) => String(item.studentId) === String(studentId)
    );
    const body = $('#teacher-report-rows');
    body.replaceChildren();

    if (!student) {
      $('#teacher-report-name').textContent = 'No student selected';
      $('#teacher-report-average').textContent = '—';
      return;
    }

    $('#teacher-report-name').textContent =
      `${student.fullName} · ${student.studentId}`;

    const studentGrades = grades
      .filter((grade) => String(grade.studentId) === String(student.studentId))
      .sort((a, b) =>
        String(a.subject).localeCompare(String(b.subject)) ||
        String(a.semester).localeCompare(String(b.semester))
      );

    studentGrades.forEach((grade) => {
      const row = body.insertRow();
      row.insertCell().textContent = grade.subject;
      row.insertCell().textContent = grade.semester;
      row.insertCell().innerHTML =
        `${escapeHTML(grade.score)}%${window.portalGrades.badge(grade.score)}`;
    });

    if (!studentGrades.length) {
      const row = body.insertRow();
      const cell = row.insertCell();
      cell.colSpan = 3;
      cell.textContent = 'No grades are saved for this student yet.';
      $('#teacher-report-average').textContent = '—';
      return;
    }

    const scores = studentGrades
      .map((grade) => Number(grade.score))
      .filter(Number.isFinite);
    const average = scores.reduce((total, score) => total + score, 0) / scores.length;
    $('#teacher-report-average').innerHTML =
      `${average.toFixed(1)}%${window.portalGrades.badge(average)} ` +
      `<small>· GPA ${window.portalGrades.gpa(scores).toFixed(2)}</small>`;
  }

  $('#teacher-search').addEventListener('input', renderGradeOverview);

  $('#teacher-subject').addEventListener('change', () => {
    $('#teacher-grade-status').textContent = '';
    renderGradeInputs();
  });

  $('#teacher-grade-form').addEventListener('submit', (event) => {
    event.preventDefault();

    const subject = $('#teacher-subject').value;
    if (!subject) {
      $('#teacher-grade-status').textContent = 'Choose a subject first.';
      return;
    }

    const inputs = [...$('#teacher-grade-inputs').querySelectorAll('input')];
    const changes = [];

    for (const input of inputs) {
      if (input.value === '') continue;

      const score = Number(input.value);
      if (!Number.isFinite(score) || score < 0 || score > 100) {
        $('#teacher-grade-status').textContent =
          'Enter a score from 0 to 100 for each completed field.';
        return;
      }

      if (!input.dataset.semester) {
        $('#teacher-grade-status').textContent =
          'Set each student’s active semester in the admin dashboard first.';
        return;
      }

      changes.push({
        studentId: input.dataset.studentId,
        subject,
        semester: input.dataset.semester,
        score,
        updatedAt: new Date().toISOString()
      });
    }

    if (!changes.length) {
      $('#teacher-grade-status').textContent =
        'Enter at least one score. Blank fields leave saved grades unchanged.';
      return;
    }

    for (const change of changes) {
      grades = grades.filter((grade) =>
        !(
          String(grade.studentId) === String(change.studentId) &&
          grade.subject === change.subject &&
          grade.semester === change.semester
        )
      );
      grades.push(change);
    }

    if (!saveGrades()) {
      $('#teacher-grade-status').textContent =
        'Grades could not be saved in this browser.';
      return;
    }

    $('#teacher-grade-count').textContent = grades.length;
    $('#teacher-grade-status').textContent =
      `Saved ${changes.length} ${changes.length === 1 ? 'grade' : 'grades'} for ${subject}.`;

    renderGradeInputs();
    renderGradeOverview();
    renderReportCard();
  });

  $('#teacher-report-student').addEventListener('change', renderReportCard);
  $('#teacher-print-report').addEventListener('click', () => window.print());

  renderSubjectOptions();
  renderStudentOptions();
  renderGradeInputs();
  renderGradeOverview();
  renderReportCard();
})();
