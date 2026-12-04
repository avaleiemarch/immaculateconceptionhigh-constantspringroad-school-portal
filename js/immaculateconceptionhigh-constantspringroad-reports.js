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

const auth = window.portalAuth;
const currentUser = auth ? auth.currentUser() : null;
const loginPage = 'immaculateconceptionhigh-constantspringroad-login.html';

if (!currentUser) {
    window.location.replace(loginPage);
} else if (!['administrator', 'viewer'].includes(currentUser.role)) {
    window.location.replace(
        currentUser.role === 'teacher' ? 'teacher.html' : loginPage
    );
} else {
    document.getElementById("reportForm").addEventListener("submit", function(event) {
        event.preventDefault();

        let registry = JSON.parse(localStorage.getItem("cit2011.students")) || [];
        let finance = JSON.parse(localStorage.getItem("financeStudents")) || [];

        let students = registry.map(function(student) {
            let account = finance.find(function(record) {
                return String(record.id) === String(student.studentId);
            });

            return {
                id: student.studentId,
                name: student.fullName,
                fees: account ? account.fees : 0,
                paid: account ? account.paid : 0
            };
        });
        let search = document.getElementById("reportSearch").value.toLowerCase().trim();

        let student = students.find(function(student) {
            return String(student.id).toLowerCase() === search ||
                   student.name.toLowerCase().includes(search);
        });

        document.getElementById("studentInformation").textContent = "";
        document.getElementById("academicReport").textContent = "";
        document.getElementById("financialStatement").textContent = "";

        if (search === "" || !student) {
            alert("Student record not found.");
            return;
        }

        document.getElementById("studentInformation").textContent =
            "Student ID: " + student.id + "\n" +
            "Student Name: " + student.name;

        let grades = JSON.parse(localStorage.getItem("cit2011.grades")) || [];

        let studentGrades = grades.filter(function(grade) {
            return String(grade.studentId) === String(student.id);
        });

        let academicReport = document.getElementById("academicReport");

        if (studentGrades.length === 0) {
            academicReport.textContent = "No academic grades available.";
        } else {
            studentGrades.forEach(function(grade) {
                let result = document.createElement("p");
                result.textContent = grade.subject + ": " +
                    grade.score + "% (" + grade.semester + ") — Grade " +
                    window.portalGrades.letterFor(grade.score);
                academicReport.appendChild(result);
            });
        }

        let balance = student.fees - student.paid;
        let status;

        if (balance === 0) {
            status = "Paid";
        } else if (student.paid > 0) {
            status = "Pending";
        } else {
            status = "Outstanding";
        }

        document.getElementById("financialStatement").textContent =
            "Total Fees: J$" + student.fees.toLocaleString() + "\n" +
            "Amount Paid: J$" + student.paid.toLocaleString() + "\n" +
            "Outstanding Balance: J$" + balance.toLocaleString() + "\n" +
            "Payment Status: " + status;
    });

    document.getElementById("printReport").addEventListener("click", function() {
        if (document.getElementById("studentInformation").textContent === "") {
            alert("Please search for a student first.");
            return;
        }

        window.print();
    });
}
