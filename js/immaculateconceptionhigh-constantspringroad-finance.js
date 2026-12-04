/*
 Course: CIT2011 Web Programming
 Project: Group Project - Immaculate Conception High School Portal
 File: immaculateconceptionhigh-constantspringroad-finance.js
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
    const reportsPage = 'immaculateconceptionhigh-constantspringroad-reports.html';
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

    function statusFor(student) {
        const balance = student.fees - student.paid;

        if (balance <= 0) {
            return 'Paid';
        }

        return student.paid > 0 ? 'Pending' : 'Outstanding';
    }

    if (!currentUser) {
        window.location.replace(loginPage);
        return;
    }

    if (currentUser.role !== 'administrator') {
        const destination = currentUser.role === 'viewer'
            ? reportsPage
            : currentUser.role === 'teacher'
                ? 'teacher.html'
                : loginPage;

        window.location.replace(destination);
        return;
    }

    let students = readList('cit2011.students').map(function (student) {
        const saved = readList('financeStudents').find(function (record) {
            return String(record.id) === String(student.studentId);
        });

        return {
            id: student.studentId,
            name: student.fullName,
            fees: saved ? Number(saved.fees) : DEFAULT_FEE,
            paid: saved ? Number(saved.paid) : 0
        };
    });

    const paymentForm = document.getElementById('paymentForm');
    const searchInput = document.getElementById('search');
    const statusFilter = document.getElementById('statusFilter');
    const table = document.getElementById('finance-table');
    const emptyState = document.getElementById('finance-empty');
    const resultCount = document.getElementById('finance-result-count');
    const paymentStatus = document.getElementById('payment-status');

    function save() {
        try {
            localStorage.setItem('financeStudents', JSON.stringify(students));
            return true;
        } catch (error) {
            showStatus('The payment could not be saved in this browser.', true);
            return false;
        }
    }

    function showStatus(text, isError) {
        paymentStatus.textContent = text;
        paymentStatus.classList.toggle('error', Boolean(isError));
    }

    function updateFinance() {
        const search = searchInput.value.trim().toLowerCase();
        const filter = statusFilter.value;
        const rows = document.getElementById('financeRecords');
        let visible = 0;

        rows.replaceChildren();

        students.forEach(function (student) {
            const balance = student.fees - student.paid;
            const status = statusFor(student);
            const matchesSearch = !search ||
                student.name.toLowerCase().includes(search) ||
                String(student.id).toLowerCase().includes(search);

            if (!matchesSearch || (filter !== 'All' && status !== filter)) {
                return;
            }

            visible += 1;

            const row = rows.insertRow();
            row.insertCell().textContent = student.id;
            row.insertCell().textContent = student.name;
            row.insertCell().textContent = money(student.fees);
            row.insertCell().textContent = money(student.paid);
            row.insertCell().textContent = money(balance);
            row.insertCell().textContent = status;
        });

        resultCount.textContent = visible + (visible === 1 ? ' student' : ' students');
        table.style.display = visible ? 'table' : 'none';
        emptyState.classList.toggle('visible', visible === 0);

        const totalFees = students.reduce(function (total, student) {
            return total + student.fees;
        }, 0);

        const totalPayments = students.reduce(function (total, student) {
            return total + student.paid;
        }, 0);

        document.getElementById('totalFees').textContent = money(totalFees);
        document.getElementById('totalPayments').textContent = money(totalPayments);
        document.getElementById('totalBalance').textContent = money(totalFees - totalPayments);
    }

    paymentForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const id = document.getElementById('studentId').value.trim();
        const amount = Number(document.getElementById('amount').value);
        const student = students.find(function (record) {
            return String(record.id).toLowerCase() === id.toLowerCase();
        });

        if (!id) {
            showStatus('Enter the student ID first.', true);
            return;
        }

        if (!student) {
            showStatus('No student with ID ' + id + ' is registered. Check the ID in the dashboard.', true);
            return;
        }

        const balance = student.fees - student.paid;

        if (balance <= 0) {
            showStatus(student.name + ' has already paid the full fee of ' + money(student.fees) + '.', true);
            return;
        }

        if (!Number.isFinite(amount) || amount <= 0) {
            showStatus('Enter a payment amount greater than zero.', true);
            return;
        }

        if (amount > balance) {
            showStatus('That is more than the ' + money(balance) + ' still owed by ' + student.name + '.', true);
            return;
        }

        student.paid += amount;

        if (!save()) {
            student.paid -= amount;
            return;
        }

        paymentForm.reset();
        showStatus('Payment of ' + money(amount) + ' recorded for ' + student.name + '.');
        updateFinance();
    });

    searchInput.addEventListener('input', updateFinance);
    statusFilter.addEventListener('change', updateFinance);

    updateFinance();
})();
