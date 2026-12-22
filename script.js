document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Show current load timestamp to quickly verify live page
  const timeEl = document.getElementById("timestamp");
  if (timeEl) {
    const now = new Date();
    timeEl.textContent = now.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
    });
  }

  // Simple scroll highlight for navbar links
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("nav a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.style.color =
        link.getAttribute("href") === `#${current}` ? "#38bdf8" : "#94a3b8";
    });
  });
});
