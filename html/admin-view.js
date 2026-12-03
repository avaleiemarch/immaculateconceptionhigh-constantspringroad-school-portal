(() => {
  'use strict';
  const auth = window.portalAuth;
  const user = auth && auth.requireRole('administrator');
  if (!user) return;
  document.querySelector('#admin-name').textContent = user.fullName;
  document.querySelector('#admin-sign-out').addEventListener('click', () => auth.signOut());
})();
