(() => {
  'use strict';

  const KEYS = Object.freeze({
    accounts: 'cit2011.accounts',
    students: 'cit2011.students',
    subjects: 'cit2011.subjects',
    grades: 'cit2011.grades',
    session: 'cit2011.session'
  });

  const LOGIN_PAGE = 'immaculateconceptionhigh-constantspringroad-login.html';
  const encoder = new TextEncoder();

  function ensureStores() {
    [KEYS.accounts, KEYS.students, KEYS.subjects, KEYS.grades].forEach((key) => {
      if (localStorage.getItem(key) === null) {
        localStorage.setItem(key, '[]');
      }
    });
  }

  function readList(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function accounts() {
    ensureStores();
    return readList(KEYS.accounts);
  }

  function toHex(bytes) {
    return [...new Uint8Array(bytes)]
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }

  function randomSalt() {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    return toHex(bytes);
  }

  async function passwordHash(password, salt) {
    if (!crypto.subtle) {
      throw new Error('Open this page through the school site or a local web server to use sign-in.');
    }

    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    );

    const bits = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: encoder.encode(salt),
        iterations: 150000,
        hash: 'SHA-256'
      },
      key,
      256
    );

    return toHex(bits);
  }

  function currentUser() {
    try {
      return JSON.parse(sessionStorage.getItem(KEYS.session) || 'null');
    } catch {
      return null;
    }
  }

  function goToRolePage(role) {
    window.location.replace(
      role === 'administrator' ? 'admin-view.html' : 'teacher.html'
    );
  }

  function requireRole(role) {
    const user = currentUser();

    if (!user) {
      window.location.replace(LOGIN_PAGE);
      return null;
    }

    if (user.role !== role) {
      goToRolePage(user.role);
      return null;
    }

    return user;
  }

  async function addAccount({ fullName, email, password, role }) {
    ensureStores();

    const list = accounts();
    const cleanName = String(fullName || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (!cleanName || !cleanEmail || String(password || '').length < 8) {
      throw new Error('Enter a name, a valid email and a password with at least 8 characters.');
    }

    if (list.some((account) => account.email.toLowerCase() === cleanEmail)) {
      throw new Error('An account already uses that email address.');
    }

    const salt = randomSalt();
    const account = {
      id: `account-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      fullName: cleanName,
      email: cleanEmail,
      role,
      salt,
      passwordHash: await passwordHash(String(password), salt),
      createdAt: new Date().toISOString()
    };

    list.push(account);
    localStorage.setItem(KEYS.accounts, JSON.stringify(list));
    return account;
  }

  async function createFirstAdmin(details) {
    if (accounts().length) {
      throw new Error('An administrator account has already been set up.');
    }

    return addAccount({ ...details, role: 'administrator' });
  }

  async function createTeacher(details) {
    const user = currentUser();

    if (!user || user.role !== 'administrator') {
      throw new Error('Sign in as an administrator to create teacher accounts.');
    }

    return addAccount({ ...details, role: 'teacher' });
  }

  async function signIn(email, password, expectedRole) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const account = accounts().find((item) => item.email.toLowerCase() === cleanEmail);

    if (!account) {
      throw new Error('Email or password is incorrect.');
    }

    const submittedHash = await passwordHash(String(password || ''), account.salt);

    if (submittedHash !== account.passwordHash) {
      throw new Error('Email or password is incorrect.');
    }

    if (expectedRole && account.role !== expectedRole) {
      const accountType = account.role === 'administrator' ? 'administrator' : 'teacher';
      throw new Error(`This account is set up for the ${accountType} sign-in option.`);
    }

    const session = {
      id: account.id,
      fullName: account.fullName,
      email: account.email,
      role: account.role
    };

    sessionStorage.setItem(KEYS.session, JSON.stringify(session));
    return session;
  }

  function signOut() {
    sessionStorage.removeItem(KEYS.session);
    window.location.replace(LOGIN_PAGE);
  }

  function listAccounts() {
    return accounts().map(({ id, fullName, email, role, createdAt }) => ({
      id,
      fullName,
      email,
      role,
      createdAt
    }));
  }

  window.portalAuth = {
    ensureStores,
    accounts,
    currentUser,
    requireRole,
    createFirstAdmin,
    createTeacher,
    signIn,
    signOut,
    listAccounts
  };
})();
