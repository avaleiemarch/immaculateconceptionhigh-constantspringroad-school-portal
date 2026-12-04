/*
Course: CIT2011 Web Programming
Project: Group Project - Immaculate Conception High School Portal
File: immaculateconceptionhigh-constantspringroad-reports.js
Lab: Friday 8-9:50AM

Group Members:
1. Avalei March - 2509865
2. Brandon Cole - 2405942
3. Gerry Brown - 2506281
4. Antonique Tulloch - 2401011
*/

(function () {
    'use strict';

    const auth = window.portalAuth;
    const currentUser = auth ? auth.currentUser() : null;
    const loginPage = 'immaculateconceptionhigh-constantspringroad-login.html';
    const DEFAULT_FEE = 20000;

    function readList(key) {
        try {
            const value = JSON.parse(localStorage.getItem(key) || '[]');
            return Array.isArray(value) ? value : [];
        } catch (error) {
            return [];
        }
    }

    function money(amount) {
        return 'J$' + Number(amount || 0).toLocaleString();
    }

    function escapeHTML(value) {
        return String(value ?? '').replace(/[&<>"']/g, function (char) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[char];
        });
    }

    function detailList(rows) {
        return '<ul class="detail-list">' + rows.map(function (row) {
            return '<li><span class="detail-label">' + escapeHTML(row[0]) +
                '</span><span>' + escapeHTML(row[1]) + '</span></li>';
        }).join('') + '</ul>';
    }

    if (!currentUser) {
        window.location.replace(loginPage);
        return;
    }

    if (currentUser.role !== 'administrator' && currentUser.role !== 'viewer') {
        window.location.replace(
            currentUser.role === 'teacher' ? 'teacher.html' : loginPage
        );
        return;
    }

    const form = document.getElementById('reportForm');
    const searchInput = document.getElementById('reportSearch');
    const statusMessage = document.getElementById('report-status');
    const studentInformation = document.getElementById('studentInformation');
    const academicReport = document.getElementById('academicReport');
    const financialStatement = document.getElementById('financialStatement');

    function showStatus(text, isError) {
        statusMessage.textContent = text;
        statusMessage.classList.toggle('error', Boolean(isError));
    }

    function clearReport() {
        studentInformation.innerHTML = '';
        academicReport.innerHTML = '';
        financialStatement.innerHTML = '';
    }

    function studentReport(search) {
        const registry = readList('cit2011.students');
        const finance = readList('financeStudents');

        const student = registry.find(function (record) {
            return String(record.studentId).toLowerCase() === search ||
                String(record.fullName).toLowerCase().includes(search);
        });

        if (!student) {
            return null;
        }

        return {
            student: student,
            account: finance.find(function (record) {
                return String(record.id) === String(student.studentId);
            })
        };
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        showStatus('');

        const search = searchInput.value.trim().toLowerCase();

        if (!search) {
            clearReport();
            showStatus('Enter a student name or ID to search.', true);
            return;
        }

        const report = studentReport(search);

        if (!report) {
            clearReport();
            showStatus('No student matches "' + searchInput.value.trim() + '". Check the name or ID in the registry.', true);
            return;
        }

        const student = report.student;
        const account = report.account;

        const fees = account ? Number(account.fees) : DEFAULT_FEE;
        const paid = account ? Number(account.paid) : 0;
        const balance = fees - paid;
        const paymentStatus = balance <= 0 ? 'Paid' : paid > 0 ? 'Pending' : 'Outstanding';

        studentInformation.innerHTML = detailList([
            ['Student ID', student.studentId],
            ['Student name', student.fullName],
            ['Email', student.email || 'Not recorded'],
            ['Semester', student.activeSemester || 'Not set']
        ]);

        const grades = readList('cit2011.grades').filter(function (grade) {
            return String(grade.studentId) === String(student.studentId);
        });

        if (grades.length === 0) {
            academicReport.innerHTML = '<p class="muted">No academic grades have been recorded for this student.</p>';
        } else {
            academicReport.innerHTML = grades
                .slice()
                .sort(function (a, b) {
                    return String(a.subject).localeCompare(String(b.subject)) ||
                        String(a.semester).localeCompare(String(b.semester));
                })
                .map(function (grade) {
                    return '<p>' + escapeHTML(grade.subject) + ' &middot; ' +
                        escapeHTML(grade.semester) + ' &middot; ' +
                        escapeHTML(grade.score) + '%' +
                        window.portalGrades.badge(grade.score) + '</p>';
                })
                .join('');
        }

        financialStatement.innerHTML = detailList([
            ['Total fees', money(fees)],
            ['Amount paid', money(paid)],
            ['Outstanding balance', money(balance)],
            ['Payment status', paymentStatus]
        ]);

        showStatus('Report loaded for ' + student.fullName + '.');
    });

    document.getElementById('printReport').addEventListener('click', function () {
        if (studentInformation.innerHTML.trim() === '') {
            showStatus('Search for a student before printing the report.', true);
            return;
        }

        window.print();
    });
})();
