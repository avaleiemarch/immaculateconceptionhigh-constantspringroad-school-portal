/*
    Course: CIT2011 Web Programming
    Project: Group Project - Immaculate Conception High School Portal
    File: html/login.js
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
  const $ = (selector) => document.querySelector(selector);
  const setup = $('#setup-section');
  const signIn = $('#signin-section');
  let message;

  function showMessage(text, isError = false) {
    if (!message) {
      message = $('#signin-section').hidden ? $('#setup-message') : $('#signin-message');
    }

    message.textContent = text;
    message.classList.toggle('error', isError);
  }

  function routeFor(user) {
    const pages = {
      administrator: 'admin-view.html',
      teacher: 'teacher.html',
      viewer: 'immaculateconceptionhigh-constantspringroad-reports.html'
    };

    window.location.replace(pages[user.role] || 'immaculateconceptionhigh-constantspringroad-login.html');
  }

  function showForm() {
    try {
      auth.ensureStores();

      const existingUser = auth.currentUser();
      if (existingUser) {
        routeFor(existingUser);
        return;
      }

      const needsAdmin = auth.accounts().length === 0;
      setup.hidden = !needsAdmin;
      signIn.hidden = needsAdmin;
      message = needsAdmin ? $('#setup-message') : $('#signin-message');
    } catch {
      showMessage('Browser storage is unavailable. Open this page through the school website or a local web server.', true);
    }
  }

  $('#setup-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    showMessage('');

    const password = $('#setup-password').value;
    if (password !== $('#setup-confirm').value) {
      showMessage('The passwords do not match.', true);
      return;
    }

    try {
      await auth.createFirstAdmin({
        fullName: $('#setup-name').value,
        email: $('#setup-email').value,
        password
      });

      const user = await auth.signIn($('#setup-email').value, password);
      routeFor(user);
    } catch (error) {
      showMessage(error.message || 'The administrator account could not be created.', true);
    }
  });

  $('#signin-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    showMessage('');

    try {
      const user = await auth.signIn(
        $('#signin-email').value,
        $('#signin-password').value,
        $('#signin-role').value
      );
      routeFor(user);
    } catch (error) {
      showMessage(error.message || 'Sign-in failed.', true);
    }
  });

  showForm();
})();
