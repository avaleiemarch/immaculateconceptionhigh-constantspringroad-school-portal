# Immaculate Conception High School Portal

A school portal web app for **Immaculate Conception High School, 152 Constant Spring Road, Kingston, Jamaica**, built for the CIT2011 Web Programming group project at the University of Technology, Jamaica.

**Live site:** [[LIVE-SITE-LINK](https://avaleiemarch.github.io/immaculateconceptionhigh-constantspringroad-school-portal/html/immaculateconceptionhigh-constantspringroad-index.html)]
**Repository:** [REPO-LINK](https://github.com/avaleiemarch/immaculateconceptionhigh-constantspringroad-school-portal)

---

## About the project

The portal has public pages for visitors and a login that sends each user to the right view for their role. It is built only with HTML5, CSS3 and vanilla JavaScript. There is no server: all records are saved in the browser with `localStorage` and `sessionStorage`.

## Features

**Public pages**
- **Home:** school banner and site navigation
- **About:** school history since 1858, achievements and school management
- **Contact:** school address, phone, email and hours, plus a message form that uses HTML5 validation (required fields, a name pattern, a Jamaican phone pattern and email checks)

**Login and roles**
- First-time setup: the first account created becomes the administrator
- Passwords are hashed with PBKDF2 and a random salt, never stored as plain text
- Administrators and teachers are sent to separate views, and each page checks the user's role

**Administrator**
- Student registry: add, edit, search, filter by semester and remove students
- Grades matrix: manage subjects and enter, edit, search and filter results (scores 0 to 100, no duplicate results)
- Teacher accounts: create sign-in accounts for teachers
- Tuition ledger: fees, payments and balances with Paid, Pending and Outstanding statuses

**Teacher**
- Subject filter, batch grade entry and a printable report card

**Read-only reporting**
- Search across student profiles, grades and finance records
- Reports that can be filtered but not edited

## How to open it

Use the live site link above. To run it on your own computer, open the folder in VS Code and start **Live Server** on `index.html`. Sign-in needs a secure address, so double-clicking the file will not work.

On first use, create the administrator account. Then sign in as the administrator to create teacher accounts.

Sample login details are in the submission PDF.

## Browser storage

| Key | Holds |
| --- | --- |
| `cit2011.accounts` | Administrator and teacher accounts |
| `cit2011.students` | Student records |
| `cit2011.subjects` | Subject list |
| `cit2011.grades` | Grade records |
| `cit2011.session` | The signed-in user (sessionStorage) |

Data stays in the browser and device where it was entered.

## Folder structure

```
index.html            redirects to the home page
assets/images/        logo and school photo
css/                  shared site stylesheet
html/                 all pages, page styles and scripts
```

## Group members

CIT2011 Web Programming · Lab: Friday 8–9:50AM

| Name | ID | Role |
| --- | --- | --- |
| Avalei March | 2509865 | UI/UX and core layout: shared CSS, navigation, responsive layout, Home, About and Contact |
| Brandon Cole | 2405942 | Admin dashboard: student registry and grades matrix |
| Gerry Brown | 2506281 | Teacher workflow: subject filters, grade entry and report card |
| Antonique Tulloch | 2401011 | Finance and reporting: tuition ledger, search and read-only reports |

The login and data setup was completed by Brandon Cole, Antonique Tulloch and Avalei March.

## Technologies

HTML5 · CSS3 (Flexbox, Grid, media queries) · Vanilla JavaScript · Web Storage API · Web Crypto API
