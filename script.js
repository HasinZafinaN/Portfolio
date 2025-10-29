// script.js

document.addEventListener("DOMContentLoaded", () => {
  // ====== 1. GREETING MESSAGE ======
  const greeting = document.querySelector(".greeting");
  const hour = new Date().getHours();
  let message = "";

  if (hour < 12) {
    message = "🌞 Good Morning, Hasin!";
  } else if (hour < 18) {
    message = "☀️ Good Afternoon, Hasin!";
  } else {
    message = "🌙 Good Evening, Hasin!";
  }

  greeting.textContent = message;

  // ====== 2. FADE-IN EFFECT ======
  document.body.classList.add("fade-in");

  // ====== 3. LINK HIGHLIGHT EFFECT ======
  const links = document.querySelectorAll("a");
  links.forEach(link => {
    link.addEventListener("mouseenter", () => {
      link.style.color = "#03045e";
      link.style.transition = "0.3s";
    });
    link.addEventListener("mouseleave", () => {
      link.style.color = "#0077b6";
    });
  });
});
