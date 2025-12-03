// ===== REWARDS SYSTEM =====

function updateRewardCards() {
  document.querySelectorAll('.reward-card').forEach(card => {
    const rewardId = card.dataset.reward;
    const cost = parseInt(card.dataset.cost);
    const button = card.querySelector('.redeem-btn');
    
    if (redeemedRewards.includes(rewardId)) {
      card.classList.add('locked');
      button.textContent = 'Sudah Ditukar';
      button.disabled = true;
      button.style.opacity = '0.5';
      button.style.cursor = 'not-allowed';
    } else if (userPoints < cost) {
      button.textContent = `Butuh ${cost - userPoints} poin lagi`;
      button.disabled = true;
      button.style.opacity = '0.5';
    } else {
      button.textContent = 'Tukar Sekarang';
      button.disabled = false;
      button.style.opacity = '1';
      button.style.cursor = 'pointer';
    }
  });
}

function updateMyRewards() {
  const myRewardsSection = document.getElementById('my-rewards-section');
  const myRewardsContainer = document.getElementById('my-rewards');
  
  if (redeemedRewards.length === 0) {
    myRewardsSection.classList.add('hidden');
    return;
  }

  myRewardsSection.classList.remove('hidden');
  
  myRewardsContainer.innerHTML = redeemedRewards.map(rewardId => {
    const info = rewardInfo[rewardId];
    return `
      <div class="card my-reward-card">
        <div class="card-body text-center">
          <div style="font-size: 3rem; margin-bottom: 0.75rem;">${info.icon}</div>
          <h4 class="card-title" style="margin-bottom: 0.5rem;">${info.title}</h4>
          <p class="card-text">${info.videos} video tersedia</p>
          <button class="btn btn-full" style="background: #10b981; color: #fff; margin-top: 1rem;">
            ▶ Tonton Sekarang
          </button>
        </div>
      </div>
    `;
  }).join('');
}

document.querySelectorAll('.redeem-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    if (!currentUser) {
      showToast('Silakan login terlebih dahulu', 'error');
      loginModal.classList.remove('hidden');
      return;
    }

    const card = this.closest('.reward-card');
    const rewardId = card.dataset.reward;
    const cost = parseInt(card.dataset.cost);
    
    if (redeemedRewards.includes(rewardId)) {
      showToast('Anda sudah menukar hadiah ini', 'info');
      return;
    }

    if (userPoints < cost) {
      showToast(`Poin Anda tidak cukup. Butuh ${cost - userPoints} poin lagi`, 'error');
      return;
    }

    userPoints -= cost;
    redeemedRewards.push(rewardId);
    
    saveUserData();
    updatePointsDisplay();
    updateRewardCards();
    updateMyRewards();
    
    showConfetti();
    showToast('Hadiah berhasil ditukar! Lihat di bagian "Video Kursus Saya"', 'success');
    
    setTimeout(() => {
      document.getElementById('my-rewards-section').scrollIntoView({ behavior: 'smooth' });
    }, 500);
  });
});
