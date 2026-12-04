/*
    Course: CIT2011 Web Programming
    Project: Group Project - Immaculate Conception High School Portal
    File: html/contact.js
    Lab: Friday 8-9:50AM

    Group Members:
    1. Avalei March - 2509865
    2. Brandon Cole - 2405942
    3. Gerry Brown - 2506281
    4. Antonique Tulloch - 2401011
*/

(() => {
  'use strict';

  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  if (!form || !status) return;

  const MESSAGES_KEY = 'cit2011.messages';

  function readMessages() {
    try {
      const value = JSON.parse(localStorage.getItem(MESSAGES_KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function showStatus(text, isError = false) {
    status.textContent = text;
    status.classList.toggle('error', isError);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    showStatus('');

    const field = (id) => document.getElementById(id);
    const name = field('contact-name').value.trim();
    const message = field('contact-message').value.trim();

    if (message.length < 20) {
      showStatus('Add a little more detail to your message (20 characters or more).', true);
      return;
    }

    const messages = readMessages();

    messages.push({
      fullName: name,
      email: field('contact-email').value.trim(),
      phone: field('contact-phone').value.trim(),
      enquiryType: field('contact-enquiry').value,
      subject: field('contact-subject').value.trim(),
      message,
      sentAt: new Date().toISOString()
    });

    try {
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
    } catch {
      showStatus('This browser cannot store the message. Check that storage is enabled and try again.', true);
      return;
    }

    form.reset();
    showStatus(`Thank you, ${name}. Your message was received and the school office will reply within two working days.`);
  });

  form.addEventListener('reset', () => showStatus(''));
})();
