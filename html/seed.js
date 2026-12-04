/*
    Course: CIT2011 Web Programming
    Project: Group Project - Immaculate Conception High School Portal
    File: seed.js
    Lab: Friday 8-9:50AM

    Group Members:
    1. Avalei March - 2509865
    2. Brandon Cole - 2405942
    3. Gerry Brown - 2506281
    4. Antonique Tulloch - 2401011
*/

(() => {
  'use strict';

  const STORAGE = Object.freeze({
    accounts: 'cit2011.accounts',
    students: 'cit2011.students',
    subjects: 'cit2011.subjects',
    grades: 'cit2011.grades',
    messages: 'cit2011.messages',
    finance: 'financeStudents',
    session: 'cit2011.session'
  });

  const DEMO_STUDENTS = [
    { fullName: 'Shanice Reid', studentId: '2301458', email: 'shanice.reid@demo.school', activeSemester: 'Semester 1 2025/2026', createdAt: '2025-09-01T08:00:00.000Z' },
    { fullName: 'Mikayla Thompson', studentId: '2411906', email: 'mikayla.thompson@demo.school', activeSemester: 'Semester 1 2025/2026', createdAt: '2025-09-02T08:00:00.000Z' },
    { fullName: 'Brianna Clarke', studentId: '2503167', email: 'brianna.clarke@demo.school', activeSemester: 'Semester 1 2025/2026', createdAt: '2025-09-03T08:00:00.000Z' },
    { fullName: 'Tianna Campbell', studentId: '2508742', email: 'tianna.campbell@demo.school', activeSemester: 'Semester 1 2025/2026', createdAt: '2025-09-04T08:00:00.000Z' }
  ];

  const DEMO_SUBJECTS = ['Mathematics', 'English Language', 'Information Technology'];

  const DEMO_GRADES = [
    { studentId: '2301458', subject: 'Mathematics', semester: 'Semester 1 2025/2026', score: 72, updatedAt: '2025-10-10T10:00:00.000Z' },
    { studentId: '2411906', subject: 'Mathematics', semester: 'Semester 1 2025/2026', score: 88, updatedAt: '2025-10-10T10:00:00.000Z' },
    { studentId: '2503167', subject: 'Mathematics', semester: 'Semester 1 2025/2026', score: 65, updatedAt: '2025-10-10T10:00:00.000Z' },
    { studentId: '2508742', subject: 'Mathematics', semester: 'Semester 1 2025/2026', score: 91, updatedAt: '2025-10-10T10:00:00.000Z' },
    { studentId: '2301458', subject: 'English Language', semester: 'Semester 1 2025/2026', score: 58, updatedAt: '2025-10-12T10:00:00.000Z' },
    { studentId: '2411906', subject: 'English Language', semester: 'Semester 1 2025/2026', score: 84, updatedAt: '2025-10-12T10:00:00.000Z' },
    { studentId: '2503167', subject: 'English Language', semester: 'Semester 1 2025/2026', score: 76, updatedAt: '2025-10-12T10:00:00.000Z' },
    { studentId: '2508742', subject: 'English Language', semester: 'Semester 1 2025/2026', score: 67, updatedAt: '2025-10-12T10:00:00.000Z' },
    { studentId: '2301458', subject: 'Information Technology', semester: 'Semester 1 2025/2026', score: 80, updatedAt: '2025-10-14T10:00:00.000Z' },
    { studentId: '2411906', subject: 'Information Technology', semester: 'Semester 1 2025/2026', score: 75, updatedAt: '2025-10-14T10:00:00.000Z' },
    { studentId: '2503167', subject: 'Information Technology', semester: 'Semester 1 2025/2026', score: 92, updatedAt: '2025-10-14T10:00:00.000Z' }
  ];

  const DEMO_FINANCE = [
    { id: '2301458', name: 'Shanice Reid', fees: 20000, paid: 20000 },
    { id: '2411906', name: 'Mikayla Thompson', fees: 20000, paid: 12000 },
    { id: '2503167', name: 'Brianna Clarke', fees: 20000, paid: 0 },
    { id: '2508742', name: 'Tianna Campbell', fees: 20000, paid: 0 }
  ];

  async function seedDemoData() {
    const auth = window.portalAuth;
    if (!auth) return;

    auth.ensureStores();

    // Only seed when no accounts exist yet.
    if (auth.accounts().length > 0) return;

    // Create the administrator account first.
    await auth.createFirstAdmin({
      fullName: 'Brandon Cole',
      email: 'admin@demo.school',
      password: 'Admin#2026'
    });

    // Sign in as the new administrator so teacher and viewer accounts can be created.
    await auth.signIn('admin@demo.school', 'Admin#2026');

    await auth.createTeacher({
      fullName: 'Gerry Brown',
      email: 'teacher@demo.school',
      password: 'Teacher#2026',
      subject: 'Mathematics'
    });

    await auth.createViewer({
      fullName: 'Antonique Tulloch',
      email: 'viewer@demo.school',
      password: 'Viewer#2026'
    });

    // Clear the temporary session created during seeding without navigating.
    try {
      sessionStorage.removeItem(STORAGE.session);
    } catch (error) {
      // Ignore storage errors.
    }

    // Seed students, subjects, grades and finance records.
    localStorage.setItem(STORAGE.students, JSON.stringify(DEMO_STUDENTS));
    localStorage.setItem(STORAGE.subjects, JSON.stringify(DEMO_SUBJECTS));
    localStorage.setItem(STORAGE.grades, JSON.stringify(DEMO_GRADES));
    localStorage.setItem(STORAGE.finance, JSON.stringify(DEMO_FINANCE));
    localStorage.setItem(STORAGE.messages, '[]');
  }

  // Expose the seeding promise so pages can wait for it.
  window.portalSeedPromise = seedDemoData().catch((error) => {
    console.error('Demo data could not be seeded:', error);
  });
})();
