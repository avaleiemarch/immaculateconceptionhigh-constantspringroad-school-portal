# Immaculate Conception High School Portal

A school portal web app for **Immaculate Conception High School, 152 Constant Spring Road, Kingston, Jamaica**, built for the CIT2011 Web Programming group project at the University of Technology, Jamaica.

**Live site:** [Immaculate Conception High School Portal](https://avaleiemarch.github.io/immaculateconceptionhigh-constantspringroad-school-portal/html/immaculateconceptionhigh-constantspringroad-index.html)
**Repository:** [avaleiemarch/immaculateconceptionhigh-constantspringroad-school-portal](https://github.com/avaleiemarch/immaculateconceptionhigh-constantspringroad-school-portal)

---

## About the project

The portal has public pages for visitors and a login that sends each user to the right view for their role. It is built only with HTML5, CSS3 and vanilla JavaScript. There is no server: all records are saved in the browser with `localStorage` and `sessionStorage`.

## Features

**Public pages**
- **Home:** school banner and site navigation
- **About:** school history since 1858, achievements, school management, and a faculty and subjects directory built from the teacher accounts and the subject list
- **Contact:** school address, phone, email and hours, plus a message form that uses HTML5 validation (required fields, a name pattern, a Jamaican phone pattern and email checks). A valid message is saved to `cit2011.messages` and confirmed on the page

**Login and roles**
- First-time setup: the first account created becomes the administrator
- Passwords are hashed with PBKDF2 and a random salt, never stored as plain text
- Each dashboard checks the signed-in user's role and redirects anyone who does not hold it
- The administration links (Admin home, Students & Grades, Finance, Reports) stay out of the
  menu until someone signs in
- Signing out clears the stored session

**Administrator**
- Student registry: add, edit, search, filter by semester and remove students
- Grades matrix: manage subjects and enter, edit, search and filter results (scores 0 to 100, no duplicate results)
- Portal accounts: create teacher and viewer sign-in accounts and assign a teacher's subject
- Tuition ledger: fees, payments and balances with Paid, Pending and Outstanding statuses
- Reports: the shared read-only reporting page

**Teacher**
- Grade overview for every subject on the school list, with a subject filter
- Batch grade entry and a printable report card with the average, letter grade and GPA

**Viewer**
- Read-only reporting page: search across student profiles, grades and finance records, with filters but no editing

**Letter grades**
- The scale is A 80–100, B 70–79, C 60–69, D 50–59, E 40–49 and F below 40
- `js/immaculateconceptionhigh-constantspringroad-grading.js` exposes `window.portalGrades` so every page uses the same scale, colours and legend

## Site map

```
index.html (root)                  redirects to the public home page
|
+-- Public pages (no sign-in)
|   +-- immaculateconceptionhigh-constantspringroad-index.html     Home
|   +-- immaculateconceptionhigh-constantspringroad-about.html     About, faculty and subjects
|   +-- immaculateconceptionhigh-constantspringroad-contact.html   Contact and message form
|   +-- immaculateconceptionhigh-constantspringroad-login.html     Sign in and first-time setup
|
+-- Administrator only
|   +-- admin-view.html                                            Admin home, links to every admin page
|   +-- index.html                                                 Students and grades dashboard
|   +-- teacher-accounts.html                                      Portal accounts
|   +-- immaculateconceptionhigh-constantspringroad-finance.html   Tuition ledger
|
+-- Administrator and viewer
|   +-- immaculateconceptionhigh-constantspringroad-reports.html   Read-only reports
|
+-- Teacher only
    +-- teacher.html                                               Grade entry and report card
```

Signing in sends each role to its own starting page: administrator to `admin-view.html`, teacher to `teacher.html` and viewer to the reports page. Every other dashboard page then checks the role again before it shows any data.

## Sample sign-in details

The demo data lives in the browser, so the accounts below only exist in a browser where the demo data has been seeded. Create them through the login page and the accounts page, never by writing to `localStorage` by hand.

| Name | Role | Email | Password | Lands on |
| --- | --- | --- | --- | --- |
| Brandon Cole | Administrator | `admin@demo.school` | `Admin#2026` | Admin home |
| Gerry Brown | Teacher (Mathematics) | `teacher@demo.school` | `Teacher#2026` | Teacher view |
| Antonique Tulloch | Viewer | `viewer@demo.school` | `Viewer#2026` | Reports |

Demo records used on the pages:

| Data | Values |
| --- | --- |
| Students | `2301458` Shanice Reid, `2411906` Mikayla Thompson, `2503167` Brianna Clarke, `2508742` Tianna Campbell |
| Subjects | Mathematics, English Language, Information Technology |
| Grades | One or more results per student in the subjects above |

The students are fictional people with ordinary names and ID numbers, so the demo data is never mistaken for real student records.

## Preparing the demo browser

1. Open the site and use the first-time setup on the login page to create the administrator account.
2. Sign in as the administrator, open **Portal accounts** and create the teacher account (Mathematics) and the viewer account.
3. Sign out, then add the demo students, subjects and grades from the dashboard pages.
4. Reload and sign in as each role to check that each one reaches its own pages.

The GitHub Pages address and a local Live Server address are different origins, so each one needs its own demo data.

## Demo walkthrough (10 minutes)

| Time | Member | Shows |
| --- | --- | --- |
| 0:00–2:30 | Avalei March | Hosted link, home, about (faculty and subjects), contact form confirmation |
| 2:30–5:00 | Brandon Cole | Sign in as administrator, student registry, grades matrix, portal accounts |
| 5:00–7:00 | Gerry Brown | Sign in as teacher, grade entry, report card with letter grade and print view |
| 7:00–9:30 | Antonique Tulloch | Finance ledger, reports and search as administrator, then the viewer's read-only view |
| 9:30–10:00 | Close | Role summary, storage explanation, questions |

Start signed out with the demo data already loaded, keep the browser console open, and keep Live Server running as a backup in case the network drops.

## How to open it

Use the live site link above. To run it on your own computer, open the folder in VS Code and start **Live Server** on `index.html`. Sign-in needs a secure address, so double-clicking the file will not work.

On first use, create the administrator account. Then sign in as the administrator to create the other accounts.

## Browser storage

| Key | Holds |
| --- | --- |
| `cit2011.accounts` | Administrator, teacher and viewer accounts |
| `cit2011.students` | Student records |
| `cit2011.subjects` | Subject list |
| `cit2011.grades` | Grade records |
| `cit2011.messages` | Messages sent from the contact form |
| `cit2011.session` | The signed-in user (sessionStorage) |

The finance page keeps its ledger in the older `financeStudents` key and takes the student list from `cit2011.students`.

Data stays in the browser and device where it was entered. Passwords are stored only as PBKDF2 hashes with a random salt.

## Folder structure

```
index.html            redirects to the home page
assets/images/        logo and school photo
css/                  shared page styles and the modern skin
html/                 all pages, page styles and page scripts
js/                   grading, finance and reports scripts
```

## Group members

CIT2011 Web Programming · Lab: Friday 8–9:50AM

| Name | ID | BSc programme | Role |
| --- | --- | --- | --- |
| Avalei March | 2509865 | BSc Computer Science | UI/UX and core layout: shared CSS, navigation, responsive layout, Home, About and Contact |
| Brandon Cole | 2405942 | BSc Computer Science | Admin dashboard: student registry and grades matrix |
| Gerry Brown | 2506281 | BSc Computer Science | Teacher workflow: subject filters, grade entry and report card |
| Antonique Tulloch | 2401011 | BSc Computer Network and Security | Finance and reporting: tuition ledger, search and read-only reports |

Where each member's part of the code lives:

| Area | Owner | Files |
| --- | --- | --- |
| Shared layout and public pages | Avalei March | `css/`, `html/immaculateconceptionhigh-constantspringroad-index.html`, `-about.html`, `-contact.html` |
| Login, roles and accounts | Brandon Cole | `html/auth.js`, `html/login.js`, `html/login.css`, `html/admin-view.html`, `html/teacher-accounts.html` |
| Student registry and grades | Brandon Cole | `html/index.html`, `html/app.js`, `html/styles.css` |
| Teacher grade entry and report card | Gerry Brown | `html/teacher.html`, `html/teacher.js`, `html/portal.css` |
| Finance, reports and grading helpers | Antonique Tulloch | `js/`, `html/immaculateconceptionhigh-constantspringroad-finance.html`, `-reports.html` |

## Technologies

HTML5 · CSS3 (Flexbox, Grid, media queries) · Vanilla JavaScript · Web Storage API · Web Crypto API
