School Portal

## Sign in

Open `immaculateconceptionhigh-constantspringroad-login.html` from the school site or a local web server. On first use, create an administrator account. The administrator can create teacher accounts. Sign in sends administrators to `index.html` and teachers to `teacher.html`.

## Browser data

The portal starts with empty account, student, subject and grade lists. It saves them in browser storage using `cit2011.accounts`, `cit2011.students`, `cit2011.subjects` and `cit2011.grades`. All pages must use the same website address or local server to access the same data. The data stays in that browser on that device.

## Roles

- Administrators manage students, subjects, grades and teacher accounts.
- Teachers can view student grades.

## Files

- `immaculateconceptionhigh-constantspringroad-login.html`, `login.css` and `login.js`: account setup and sign in.
- `auth.js`: account checks, role routing and browser data setup.
- `index.html`, `styles.css` and `app.js`: administrator dashboard.
- `teacher.html` and `teacher.js`: teacher grade view.
