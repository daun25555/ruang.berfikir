// ===== STATE MANAGEMENT =====

let currentUser = null;
let enrolledCourses = [];
let userPoints = 0;
let quizStreak = 0;
let quizCompleted = 0;
let redeemedRewards = [];

function loadUserData() {
  const userData = localStorage.getItem('ruangBerfikir_user');
  const coursesData = localStorage.getItem('ruangBerfikir_courses');
  const pointsData = localStorage.getItem('ruangBerfikir_points');
  const streakData = localStorage.getItem('ruangBerfikir_streak');
  const completedData = localStorage.getItem('ruangBerfikir_completed');
  const rewardsData = localStorage.getItem('ruangBerfikir_rewards');
  
  if (userData) {
    currentUser = JSON.parse(userData);
    updateUIForLoggedInUser();
  }
  
  if (coursesData) {
    enrolledCourses = JSON.parse(coursesData);
    updateEnrolledCoursesUI();
    updateCourseButtons();
  }

  if (pointsData) {
    userPoints = parseInt(pointsData);
    updatePointsDisplay();
  }

  if (streakData) {
    quizStreak = parseInt(streakData);
    document.getElementById('quiz-streak').textContent = quizStreak;
  }

  if (completedData) {
    quizCompleted = parseInt(completedData);
    document.getElementById('quiz-completed').textContent = quizCompleted;
  }

  if (rewardsData) {
    redeemedRewards = JSON.parse(rewardsData);
    updateMyRewards();
    updateRewardCards();
  }
}

function saveUserData() {
  if (currentUser) {
    localStorage.setItem('ruangBerfikir_user', JSON.stringify(currentUser));
  }
  localStorage.setItem('ruangBerfikir_courses', JSON.stringify(enrolledCourses));
  localStorage.setItem('ruangBerfikir_points', userPoints.toString());
  localStorage.setItem('ruangBerfikir_streak', quizStreak.toString());
  localStorage.setItem('ruangBerfikir_completed', quizCompleted.toString());
  localStorage.setItem('ruangBerfikir_rewards', JSON.stringify(redeemedRewards));
}

function updatePointsDisplay() {
  document.getElementById('user-points').textContent = userPoints;
  document.getElementById('total-points').textContent = userPoints;
}

function updateUIForLoggedInUser() {
  const loginBtn = document.getElementById('login-btn');
  const userSection = document.getElementById('user-section');
  const userName = document.getElementById('user-name');
  
  loginBtn.classList.add('hidden');
  userSection.classList.remove('hidden');
  userName.textContent = `Halo, ${currentUser.username}`;
  
  document.getElementById('my-courses').classList.remove('hidden');
  updatePointsDisplay();
}

function updateUIForLoggedOutUser() {
  const loginBtn = document.getElementById('login-btn');
  const userSection = document.getElementById('user-section');
  
  loginBtn.classList.remove('hidden');
  userSection.classList.add('hidden');
  
  document.getElementById('my-courses').classList.add('hidden');
  userPoints = 0;
  quizStreak = 0;
  quizCompleted = 0;
  updatePointsDisplay();
}
