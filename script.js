document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year & live timestamp
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const timeEl = document.getElementById("timestamp");
  if (timeEl) {
    timeEl.textContent = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
    });
  }

  // 2. Typing animation in Hero section
  const roles = [
    "Cloud & DevOps Engineer",
    "Full Stack Developer",
    "AWS Certified Developer",
    "RHCSA Certified Linux Admin",
  ];
  const typedEl = document.getElementById("typed-role");
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIdx];
    typedEl.textContent = isDeleting
      ? currentRole.substring(0, charIdx - 1)
      : currentRole.substring(0, charIdx + 1);

    charIdx = isDeleting ? charIdx - 1 : charIdx + 1;

    let speed = isDeleting ? 45 : 85;
    if (!isDeleting && charIdx === currentRole.length) {
      speed = 1600;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400;
    }
    setTimeout(typeLoop, speed);
  }
  if (typedEl) typeLoop();

  // 3. Interactive Skills Filter Tabs
  const tabs = document.querySelectorAll("#skill-tabs .tab");
  const pills = document.querySelectorAll("#skills-grid .skill-pill");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const filter = tab.dataset.filter;
      pills.forEach((pill) => {
        if (filter === "all" || pill.dataset.category === filter) {
          pill.classList.remove("hide");
        } else {
          pill.classList.add("hide");
        }
      });
    });
  });

  // 4. Mobile Menu Toggle
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 5. Active Navbar Link Highlight on Scroll
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll("nav a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 130) {
        current = sec.getAttribute("id");
      }
    });
    navItems.forEach((item) => {
      item.classList.toggle(
        "active",
        item.getAttribute("href") === `#${current}`
      );
    });
  });
});
