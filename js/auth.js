// STEP 14A: Auth State Manager (no Firebase yet)

const AUTH_KEY = "authUser";

// Get current logged-in user
function getCurrentUser() {
  const user = localStorage.getItem(AUTH_KEY);
  return user ? JSON.parse(user) : null;
}

// Log in user (TEMP – Firebase will replace this)
function setCurrentUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

// Log out user
function logoutUser() {
  localStorage.removeItem(AUTH_KEY);
}

// Check login
function isLoggedIn() {
  return !!getCurrentUser();
}

// Expose globally
window.authManager = {
  getCurrentUser,
  setCurrentUser,
  logoutUser,
  isLoggedIn
};
