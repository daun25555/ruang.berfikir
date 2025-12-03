// ===== COURSE ENROLLMENT =====

function isEnrolled(courseId) {
  return enrolledCourses.some((course) => course.id === courseId);
}

function updateCourseButtons() {
  document.querySelectorAll(".enroll-btn").forEach((btn) => {
    const courseId = btn.dataset.course;
    const parentCard = btn.closest("[data-course]");

    if (isEnrolled(courseId)) {
      btn.textContent = "Terdaftar";
      btn.style.background = "#10b981";
      btn.style.cursor = "not-allowed";
      btn.disabled = true;

      // Add enrolled badge
      if (parentCard && !parentCard.querySelector(".enrolled-badge")) {
        const badge = document.createElement("div");
        badge.className = "enrolled-badge";
        badge.textContent = "Terdaftar";
        parentCard.appendChild(badge);
      }
    }
  });
}

function updateEnrolledCoursesUI() {
  const enrolledCoursesSection = document.getElementById("enrolled-courses");

  if (enrolledCourses.length === 0) {
    enrolledCoursesSection.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; color: #6b7280;">Anda belum terdaftar di kursus apapun</p>';
    return;
  }

  enrolledCoursesSection.innerHTML = enrolledCourses
    .map(
      (course) => `
    <div class="card">
      <div class="card-body">
        <h3 class="card-title">${course.title}</h3>
        <p class="card-text">Terdaftar pada ${new Date(
          course.enrolledAt
        ).toLocaleDateString("id-ID")}</p>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${
            course.progress || 0
          }%"></div>
        </div>
        <p class="card-text" style="margin-top: 0.5rem;">Progress: ${
          course.progress || 0
        }%</p>
        <button class="btn btn-dark btn-full" style="margin-top: 1rem;">
          Lanjutkan Belajar
        </button>
      </div>
    </div>
  `
    )
    .join("");
}

document.querySelectorAll(".enroll-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    if (!currentUser) {
      showToast("Silakan login terlebih dahulu", "error");
      loginModal.classList.remove("hidden");
      return;
    }

    const courseId = this.dataset.course;
    const courseTitle = this.dataset.title;

    if (isEnrolled(courseId)) {
      showToast("Anda sudah terdaftar di kursus ini", "info");
      return;
    }

    setLoading(this, true);

    setTimeout(() => {
      enrolledCourses.push({
        id: courseId,
        title: courseTitle,
        enrolledAt: new Date().toISOString(),
        progress: Math.floor(Math.random() * 30),
      });

      saveUserData();
      updateCourseButtons();
      updateEnrolledCoursesUI();

      setLoading(this, false);
      showToast(`Berhasil mendaftar ${courseTitle}!`, "success");

      // Scroll to my courses
      document
        .getElementById("my-courses")
        .scrollIntoView({ behavior: "smooth" });
    }, 1000);
  });
});

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.getElementById("search-input");
const coursesGrid = document.getElementById("courses-grid");
const noResults = document.querySelector(".no-results");

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();
  const courseCards = coursesGrid.querySelectorAll("[data-course]");
  let visibleCount = 0;

  courseCards.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const desc = card.querySelector("p").textContent.toLowerCase();

    if (query === "" || title.includes(query) || desc.includes(query)) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  if (visibleCount === 0) {
    noResults.classList.add("show");
  } else {
    noResults.classList.remove("show");
  }
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const submitBtn = document.getElementById("contact-submit");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");

  let isValid = true;

  // Validate name
  if (nameInput.value.trim() === "") {
    showError(nameInput, nameError, "Nama harus diisi");
    isValid = false;
  } else {
    hideError(nameInput, nameError);
  }

  // Validate email
  if (!validateEmail(emailInput.value)) {
    showError(emailInput, emailError, "Email tidak valid");
    isValid = false;
  } else {
    hideError(emailInput, emailError);
  }

  // Validate message
  if (messageInput.value.trim().length < 10) {
    showError(messageInput, messageError, "Pesan minimal 10 karakter");
    isValid = false;
  } else {
    hideError(messageInput, messageError);
  }

  if (!isValid) return;

  setLoading(submitBtn, true);

  setTimeout(() => {
    setLoading(submitBtn, false);
    contactForm.reset();
    showToast(
      "Pesan Anda berhasil dikirim! Kami akan segera merespons.",
      "success"
    );
  }, 1500);
});

// Real-time validation for contact form
document.getElementById("contact-email").addEventListener("input", function () {
  const error = document.getElementById("email-error");
  if (validateEmail(this.value)) {
    hideError(this, error);
  }
});
