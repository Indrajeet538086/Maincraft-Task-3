document.addEventListener("DOMContentLoaded", function () {
  // Nav Toggle Elements
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  // Form & Submission Elements
  const contactForm = document.getElementById("contactForm");
  const submissionsList = document.getElementById("submissionsList");
  const clearDataBtn = document.getElementById("clearDataBtn");

  // ==========================================
  // 1. MOBILE NAV TOGGLE (CLICK TO SHOW/HIDE)
  // ==========================================
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");

      // Toggle hamburger icon and close icon
      const icon = navToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
      }
    });
  }

  // ==========================================
  // 2. FORM VALIDATION & LOCALSTORAGE SAVING
  // ==========================================
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Stop page reload

      // Extract input values
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      // Task Requirement: Ensure no empty fields
      if (name === "" || email === "" || message === "") {
        alert(
          "Please fill out all required fields (Name, Email, and Message) before submitting.",
        );
        return;
      }

      // Simple Email Regex check
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      // Create record object
      const newSubmission = {
        id: Date.now(),
        name: name,
        email: email,
        message: message,
        date:
          new Date().toLocaleDateString() +
          " at " +
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
      };

      // Get existing array or initialize
      let existingSubmissions =
        JSON.parse(localStorage.getItem("contactSubmissions")) || [];

      // Add new submission
      existingSubmissions.push(newSubmission);

      // Save back to LocalStorage
      localStorage.setItem(
        "contactSubmissions",
        JSON.stringify(existingSubmissions),
      );

      // Alert user & reset
      alert("Success! Your message has been saved locally.");
      contactForm.reset();

      // Redirect to Submissions page
      window.location.href = "submissions.html";
    });
  }

  // ==========================================
  // 3. DYNAMICALLY RENDER SUBMISSIONS
  // ==========================================
  if (submissionsList) {
    displaySubmissions();
  }

  function displaySubmissions() {
    const submissions =
      JSON.parse(localStorage.getItem("contactSubmissions")) || [];

    if (submissions.length === 0) {
      submissionsList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <p>No contact submissions found in LocalStorage yet.</p>
                    <a href="contact.html" class="cta-link">Submit a Message</a>
                </div>
            `;
      return;
    }

    submissionsList.innerHTML = submissions
      .map(
        (item) => `
            <div class="submission-card">
                <div class="submission-meta">
                    <span class="sender-name"><i class="fas fa-user"></i> ${escapeHTML(item.name)}</span>
                    <span class="submission-date"><i class="far fa-clock"></i> ${item.date}</span>
                </div>
                <p class="sender-email"><i class="fas fa-envelope"></i> ${escapeHTML(item.email)}</p>
                <div class="message-box">
                    <p>${escapeHTML(item.message)}</p>
                </div>
            </div>
        `,
      )
      .join("");
  }

  // ==========================================
  // 4. CLEAR ALL SUBMISSIONS
  // ==========================================
  if (clearDataBtn) {
    clearDataBtn.addEventListener("click", function () {
      if (confirm("Are you sure you want to clear all stored submissions?")) {
        localStorage.removeItem("contactSubmissions");
        displaySubmissions();
      }
    });
  }

  // Sanitize string against XSS
  function escapeHTML(str) {
    return str.replace(
      /[&<>'"]/g,
      (tag) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          "'": "&#39;",
          '"': "&quot;",
        })[tag] || tag,
    );
  }
});
