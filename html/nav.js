/*
Course: CIT2011 Web Programming
Project: Group Project - Immaculate Conception High School Portal
File: nav.js
Lab: Friday 8-9:50AM

Group Members:
1. Avalei March - 2509865
2. Brandon Cole - 2405942
3. Gerry Brown - 2506281
4. Antonique Tulloch - 2401011
*/
(() => {
  'use strict';

  const SESSION_KEY = 'cit2011.session';
  const LOGIN_PAGE = 'immaculateconceptionhigh-constantspringroad-login.html';
  const PROTECTED_PAGES = [
    'admin-view.html',
    'index.html',
    'immaculateconceptionhigh-constantspringroad-finance.html',
    'immaculateconceptionhigh-constantspringroad-reports.html'
  ];

  function currentUser() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    } catch {
      return null;
    }
  }

  function pageName(link) {
    const href = link.getAttribute('href') || '';
    return href.split('/').pop().split('#')[0].split('?')[0];
  }

  function setUpMenu() {
    const user = currentUser();

    document.querySelectorAll('.nav-links li').forEach((item) => {
      const link = item.querySelector('a');
      if (!link) return;

      const page = pageName(link);

      if (PROTECTED_PAGES.includes(page)) {
        item.hidden = !user;
        return;
      }

      if (page === LOGIN_PAGE && user) {
        link.textContent = 'Sign out';
        link.title = 'Signed in as ' + user.fullName;
        link.addEventListener('click', () => {
          sessionStorage.removeItem(SESSION_KEY);
        });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setUpMenu);
  } else {
    setUpMenu();
  }
})();
