const header = document.querySelector(".site-header");
const philosophyQuote = document.querySelector(".philosophy-quote");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");
const navLinks = document.querySelectorAll(".primary-nav a");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js-ready");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  nav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
  if (!reducedMotion) {
    const bounds = philosophyQuote.getBoundingClientRect();
    const distance = (bounds.top + bounds.height / 2 - window.innerHeight / 2) / window.innerHeight;
    const offset = Math.max(-11, Math.min(11, distance * -11));
    philosophyQuote.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
  }
};
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

document.querySelectorAll(".headline-inner").forEach((line) => {
  const text = line.textContent;
  line.replaceChildren(...Array.from(text, (character, index) => {
    const letter = document.createElement("span");
    letter.className = "headline-letter";
    letter.style.setProperty("--letter-index", String(index));
    letter.textContent = character === " " ? "\u00a0" : character;
    return letter;
  }));
});

const rotatingWord = document.querySelector(".rotating-word");
const words = ["CREATIVITY", "INNOVATION", "EXPLORATION", "DESIGN"];
let wordIndex = 0;
if (!reducedMotion) {
  window.setInterval(() => {
    rotatingWord.classList.add("is-changing");
    window.setTimeout(() => {
      wordIndex = (wordIndex + 1) % words.length;
      rotatingWord.textContent = words[wordIndex];
      rotatingWord.classList.remove("is-changing");
    }, 250);
  }, 2600);
}

const revealElements = document.querySelectorAll(".reveal, .image-reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  // A fully clipped .image-reveal has no visible area, so its unclipped parent is observed instead.
  const revealTargets = new Map();
  revealElements.forEach((element) => {
    const trigger = element.classList.contains("image-reveal") ? element.parentElement : element;
    if (!revealTargets.has(trigger)) revealTargets.set(trigger, []);
    revealTargets.get(trigger).push(element);
  });
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealTargets.get(entry.target).forEach((element) => element.classList.add("is-visible"));
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach((_, trigger) => observer.observe(trigger));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

