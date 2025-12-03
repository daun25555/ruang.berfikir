// ===== APPLICATION INITIALIZATION =====

document.addEventListener('DOMContentLoaded', () => {
  // Load user data from localStorage
  loadUserData();
  
  // Initialize quiz
  initializeQuiz();
  
  console.log('✅ Ruang Berfikir - Application Loaded Successfully!');
});
