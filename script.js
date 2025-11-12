// script.js
document.addEventListener("DOMContentLoaded", () => {
  /* =============================
     🌗 THEME SWITCHER (Home Page)
  ============================= */
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    // Restore theme from localStorage if saved
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      document.body.classList.add("light-home");
      themeBtn.textContent = "☀️";
    }

    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-home");
      const isLight = document.body.classList.contains("light-home");
      themeBtn.textContent = isLight ? "☀️" : "🌙";
      localStorage.setItem("theme", isLight ? "light" : "dark");
    });
  }

  /* =============================
     ⏰ DIGITAL CLOCK + SESSION TIMER
  ============================= */
  const clockEl = document.getElementById("mini-clock");
  const sessionEl = document.getElementById("session-time");

  if (clockEl) {
    let seconds = 0;
    function updateClock() {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString();
      seconds++;
      if (sessionEl) sessionEl.textContent = `Session: ${seconds}s`;
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* =============================
     💌 CONTACT FORM VALIDATION
  ============================= */
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      // Validation
      if (!name || !email || !message) {
        feedback.textContent = "⚠️ Please fill out all fields.";
        feedback.style.color = "orange";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = "❌ Please enter a valid email.";
        feedback.style.color = "red";
        return;
      }

      feedback.textContent = "✅ Message sent successfully!";
      feedback.style.color = "green";
      form.reset();
    });
  }

  /* =============================
     📊 SKILL PROGRESS (Skills Page)
  ============================= */
  const progressBars = document.querySelectorAll(".progress");
  if (progressBars.length > 0) {
    progressBars.forEach((wrapper) => {
      const bar = wrapper.querySelector(".progress-bar");
      const value = wrapper.getAttribute("data-level");
      if (!bar || !value) return;

      bar.style.width = "0%";
      // Animate after slight delay
      setTimeout(() => {
        bar.style.width = value + "%";
      }, 300);
    });
  }

  /* =============================
     🗂️ PROJECT FILTER & SORT (Projects Page)
  ============================= */
  const filterSelect = document.getElementById("tech-filter");
  const sortBtn = document.getElementById("sort-btn");
  const projectsList = document.getElementById("projects-list");
  const projectCards = document.querySelectorAll(".project-card");

  // Filter by technology
  if (filterSelect && projectCards.length > 0) {
    filterSelect.addEventListener("change", () => {
      const selectedTech = filterSelect.value.toLowerCase();
      projectCards.forEach((card) => {
        const techs = (card.getAttribute("data-tech") || "").toLowerCase();
        card.style.display =
          selectedTech === "all" || techs.includes(selectedTech)
            ? "block"
            : "none";
      });
    });
  }

  // Sort alphabetically
  if (sortBtn && projectsList) {
    sortBtn.addEventListener("click", () => {
      const sorted = Array.from(projectCards).sort((a, b) =>
        a.dataset.title.localeCompare(b.dataset.title)
      );
      sorted.forEach((proj) => projectsList.appendChild(proj));
    });
  }
});
