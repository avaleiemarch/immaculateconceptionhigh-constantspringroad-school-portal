/*
   Course: CIT2011 Web Programming
   Project: Group Project - Immaculate Conception High School Portal
   File: admin-view.js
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
  const user = auth && auth.requireRole('administrator');
  if (!user) return;
  document.querySelector('#admin-name').textContent = user.fullName;
  document.querySelector('#admin-sign-out').addEventListener('click', () => auth.signOut());
})();
