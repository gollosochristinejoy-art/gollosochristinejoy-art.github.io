// ---------- DARK / LIGHT MODE (remembers your choice) ----------
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

function setTheme(mode) {
  if (mode === "light") {
    root.setAttribute("data-theme", "light");
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    root.removeAttribute("data-theme");
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
  localStorage.setItem("theme", mode);
}

setTheme(localStorage.getItem("theme") || "dark");

themeBtn.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
});

// ---------- MOBILE MENU ----------
const navLinks = document.getElementById("navLinks");
document.getElementById("menuBtn").addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ---------- HIGHLIGHT THE ACTIVE NAV LINK WHILE SCROLLING ----------
const sections = document.querySelectorAll("main section[id]");
const links = navLinks.querySelectorAll("a");

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

// ---------- FADE-IN WHEN SECTIONS SCROLL INTO VIEW ----------
const fade = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        fade.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => fade.observe(el));

// ---------- CERTIFICATE CAROUSEL ARROWS ----------
const track = document.getElementById("track");
document.getElementById("nextBtn").addEventListener("click", () => {
  track.scrollBy({ left: 300, behavior: "smooth" });
});
document.getElementById("prevBtn").addEventListener("click", () => {
  track.scrollBy({ left: -300, behavior: "smooth" });
});

// ---------- CONTACT FORM CHECK (front-end only) ----------
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = "Please fill in all the fields.";
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    formMsg.textContent = "Please enter a valid email address.";
    return;
  }
  formMsg.textContent = "Thanks, " + name + "! Your message is ready to send.";
  form.reset();
});

// ---------- BACK TO TOP BUTTON ----------
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
  toTop.classList.toggle("visible", window.scrollY > 400);
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});