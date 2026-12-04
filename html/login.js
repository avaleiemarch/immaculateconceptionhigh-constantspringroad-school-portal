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
  const setupDivider = $('#setup-divider');
  const firstRunNote = $('#first-run-note');
  const signinMessage = $('#signin-message');
  const setupMessage = $('#setup-message');

  function showMessage(node, text, isError = false) {
    if (!node) return;
    node.textContent = text;
    node.classList.toggle('error', isError);
  }

  function routeFor(user) {
    const pages = {
      administrator: 'admin-view.html',
      teacher: 'teacher.html',
      viewer: 'immaculateconceptionhigh-constantspringroad-reports.html'
    };

    window.location.replace(pages[user.role] || 'immaculateconceptionhigh-constantspringroad-login.html');
  }

  async function showForm() {
    try {
      if (window.portalSeedPromise) await window.portalSeedPromise;
      auth.ensureStores();

      const existingUser = auth.currentUser();
      if (existingUser) {
        routeFor(existingUser);
        return;
      }

      // The sign-in form is always on the page; the setup part only appears
      // on a browser where no account has been created yet.
      const needsAdmin = auth.accounts().length === 0;
      setup.hidden = !needsAdmin;
      setupDivider.hidden = !needsAdmin;
      firstRunNote.hidden = !needsAdmin;
    } catch {
      showMessage(signinMessage, 'Browser storage is unavailable. Open this page through the school website or a local web server.', true);
    }
  }

  $('#setup-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    showMessage(setupMessage, '');

    const password = $('#setup-password').value;
    if (password !== $('#setup-confirm').value) {
      showMessage(setupMessage, 'The passwords do not match.', true);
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
      showMessage(setupMessage, error.message || 'The administrator account could not be created.', true);
    }
  });

  $('#signin-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    showMessage(signinMessage, '');

    try {
      const user = await auth.signIn(
        $('#signin-email').value,
        $('#signin-password').value,
        $('#signin-role').value
      );
      routeFor(user);
    } catch (error) {
      showMessage(signinMessage, error.message || 'Sign-in failed.', true);
    }
  });

  showForm();
})();
