// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Mobile menu =====
const navLinks = document.getElementById("navLinks");
document.getElementById("menuToggle").addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ===== Dark / light theme (remembered in localStorage) =====
const themeBtn = document.getElementById("themeToggle");
function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.innerHTML = dark ? "&#9788;" : "&#9790;";
}
let savedDark = false;
try { savedDark = localStorage.getItem("theme") === "dark"; } catch (e) {}
applyTheme(savedDark);
themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
});

// ===== Typing effect =====
const roles = ["SQL Developer", "Database Enthusiast", "Python Learner", "AI / ML Fresher"];
const typingEl = document.getElementById("typing");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const word = roles[roleIndex];
  typingEl.textContent = word.substring(0, charIndex);
  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(type, 90);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1300);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(type, 45);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, 300);
  }
}
type();

// ===== Navbar shadow, active link, back-to-top =====
const navbar = document.getElementById("navbar");
const toTop = document.getElementById("toTop");
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
  toTop.classList.toggle("show", window.scrollY > 500);

  let current = "home";
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Scroll reveal + skill bars =====
document.querySelectorAll(".section-title, .about-grid, .skill, .timeline-item, .card, .contact-grid")
  .forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    const fill = entry.target.querySelector(".fill");
    if (fill) fill.style.width = fill.dataset.width + "%";
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ===== Contact form validation =====
// This demo form does not send data to a server. See README for how to connect it
// to a service like Formspree or EmailJS.
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  status.className = "form-status";
  if (!name || !email || !message) {
    status.textContent = "Please fill in all fields.";
    status.classList.add("error");
  } else if (!emailOk) {
    status.textContent = "Please enter a valid email address.";
    status.classList.add("error");
  } else {
    status.textContent = "Thanks, " + name + "! Your message is ready to send (connect a form service to go live).";
    status.classList.add("ok");
    form.reset();
  }
});
