// ===== AUTHENTICATION =====

const loginBtn = document.getElementById('login-btn');
const loginModal = document.getElementById('login-modal');
const closeLoginBtn = document.getElementById('close-login');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');

loginBtn.addEventListener('click', () => {
  loginModal.classList.remove('hidden');
  document.getElementById('username').focus();
});

closeLoginBtn.addEventListener('click', () => {
  loginModal.classList.add('hidden');
  loginForm.reset();
});

loginModal.addEventListener('click', (e) => {
  if (e.target === loginModal) {
    loginModal.classList.add('hidden');
    loginForm.reset();
  }
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const usernameError = document.getElementById('username-error');
  const passwordError = document.getElementById('password-error');
  const submitBtn = document.getElementById('login-submit');
  
  let isValid = true;
  
  // Validate username
  if (usernameInput.value.trim() === '') {
    showError(usernameInput, usernameError, 'Username harus diisi');
    isValid = false;
  } else {
    hideError(usernameInput, usernameError);
  }
  
  // Validate password
  if (passwordInput.value.length < 6) {
    showError(passwordInput, passwordError, 'Password minimal 6 karakter');
    isValid = false;
  } else {
    hideError(passwordInput, passwordError);
  }
  
  if (!isValid) return;
  
  // Simulate login
  setLoading(submitBtn, true);
  
  setTimeout(() => {
    currentUser = {
      username: usernameInput.value.trim(),
      loginTime: new Date().toISOString()
    };
    
    saveUserData();
    updateUIForLoggedInUser();
    
    setLoading(submitBtn, false);
    loginModal.classList.add('hidden');
    loginForm.reset();
    
    showToast(`Selamat datang, ${currentUser.username}!`, 'success');
  }, 1000);
});

logoutBtn.addEventListener('click', () => {
  currentUser = null;
  enrolledCourses = [];
  redeemedRewards = [];
  localStorage.removeItem('ruangBerfikir_user');
  localStorage.removeItem('ruangBerfikir_courses');
  localStorage.removeItem('ruangBerfikir_points');
  localStorage.removeItem('ruangBerfikir_streak');
  localStorage.removeItem('ruangBerfikir_completed');
  localStorage.removeItem('ruangBerfikir_rewards');
  
  updateUIForLoggedOutUser();
  updateEnrolledCoursesUI();
  updateCourseButtons();
  updateMyRewards();
  updateRewardCards();
  
  showToast('Anda telah logout', 'info');
});

// Real-time validation
document.getElementById('username').addEventListener('input', function() {
  const error = document.getElementById('username-error');
  if (this.value.trim() !== '') {
    hideError(this, error);
  }
});

document.getElementById('password').addEventListener('input', function() {
  const error = document.getElementById('password-error');
  if (this.value.length >= 6) {
    hideError(this, error);
  }
});
