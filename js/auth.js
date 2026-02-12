// Auth State Manager

const AUTH_KEY = "authUser";

// Get current logged-in user
function getCurrentUser() {
  const user = localStorage.getItem(AUTH_KEY);
  return user ? JSON.parse(user) : null;
}

// Store user locally
function setCurrentUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

// Clear user locally
function logoutUser() {
  localStorage.removeItem(AUTH_KEY);
}

// Check login
function isLoggedIn() {
  return !!getCurrentUser();
}

window.authManager = {
  getCurrentUser,
  setCurrentUser,
  logoutUser,
  isLoggedIn
};
