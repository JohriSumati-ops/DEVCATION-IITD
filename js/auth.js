/* ============================================================
   AUTHENTICATION & LOGIN
   ============================================================ */

let currentUser = null;
const USERS_KEY = 'citadel-users';
const CURRENT_USER_KEY = 'citadel-current-user';

/**
 * Initialize auth system
 */
function initAuth() {
  const savedUser = localStorage.getItem(CURRENT_USER_KEY);
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    hideLoginPage();
  } else {
    showLoginPage();
  }
}

/**
 * Show login page
 */
function showLoginPage() {
  const loginPage = document.getElementById('login-page');
  if (loginPage) {
    loginPage.classList.remove('hidden');
  }
}

/**
 * Hide login page
 */
function hideLoginPage() {
  const loginPage = document.getElementById('login-page');
  if (loginPage) {
    loginPage.classList.add('hidden');
  }
}

/**
 * Toggle between login and signup
 */
function toggleLoginSignup() {
  const loginCard = document.getElementById('login-card');
  const signupCard = document.getElementById('signup-card');

  if (!loginCard || !signupCard) return;

  loginCard.style.display = loginCard.style.display === 'none' ? 'block' : 'none';
  signupCard.style.display = signupCard.style.display === 'none' ? 'block' : 'none';

  // Clear errors
  clearErrors();
}

/**
 * Toggle password visibility
 */
function togglePw() {
  const input = document.getElementById('login-password');
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

function toggleSignupPw() {
  const input = document.getElementById('signup-password');
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

/**
 * Login user
 */
function doLogin() {
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const errorDiv = document.getElementById('login-error');
  const btn = document.getElementById('login-btn');

  if (!email || !password) {
    showError(errorDiv, '❌ Please fill in all fields');
    return;
  }

  if (!validateEmail(email)) {
    showError(errorDiv, '❌ Please enter a valid email');
    return;
  }

  // Simulate login
  btn.classList.add('loading');
  btn.innerHTML = '<span id="login-btn-text">Signing in...</span>';

  setTimeout(() => {
    currentUser = {
      id: Date.now(),
      email: email,
      name: email.split('@')[0],
      loginTime: new Date().toISOString()
    };

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
    hideLoginPage();
    showToast(`Welcome back, ${currentUser.name}!`, '👋');

    btn.classList.remove('loading');
    btn.innerHTML = '<span id="login-btn-text">Sign In →</span>';
  }, 800);
}

/**
 * Sign up user
 */
function doSignup() {
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const stream = document.getElementById('signup-stream').value;
  const errorDiv = document.getElementById('signup-error');
  const btn = document.getElementById('signup-btn');

  if (!name || !email || !password || stream === 'Select your stream...') {
    showError(errorDiv, '❌ Please fill in all fields');
    return;
  }

  if (!validateEmail(email)) {
    showError(errorDiv, '❌ Please enter a valid email');
    return;
  }

  if (password.length < 6) {
    showError(errorDiv, '❌ Password must be at least 6 characters');
    return;
  }

  // Simulate signup
  btn.classList.add('loading');
  btn.innerHTML = '<span id="signup-btn-text">Creating account...</span>';

  setTimeout(() => {
    currentUser = {
      id: Date.now(),
      name: name,
      email: email,
      stream: stream,
      signupTime: new Date().toISOString()
    };

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
    hideLoginPage();
    showToast(`Welcome, ${currentUser.name}! 🎓`, '✨');

    btn.classList.remove('loading');
    btn.innerHTML = '<span id="signup-btn-text">Create Account →</span>';
  }, 800);
}

/**
 * Enter as guest
 */
function enterAsGuest() {
  currentUser = {
    id: Date.now(),
    name: 'Guest',
    email: 'guest@citadel.local',
    isGuest: true
  };

  hideLoginPage();
  showToast('Browsing as Guest 👤', '👁️');
}

/**
 * Logout user
 */
function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
  currentUser = null;
  showLoginPage();
  showToast('Logged out successfully', '👋');
}

/**
 * Validate email
 */
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Show error message
 */
function showError(element, message) {
  if (!element) return;
  element.textContent = message;
  element.style.display = 'block';

  setTimeout(() => {
    element.style.display = 'none';
  }, 4000);
}

/**
 * Clear all errors
 */
function clearErrors() {
  const errors = document.querySelectorAll('.login-error');
  errors.forEach(error => {
    error.textContent = '';
    error.style.display = 'none';
  });
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', initAuth);
