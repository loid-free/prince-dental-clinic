const root = document.documentElement;
const body = document.body;
const loader = document.querySelector(".loader");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
root.classList.add("js");
function finishLoading() {
  loader.classList.add("exit");
  root.classList.add("ready");
  setTimeout(() => body.classList.remove("loading"), reducedMotion ? 0 : 500);
}
if (!reducedMotion) {
  body.classList.add("loading");
  setTimeout(finishLoading, 1250);
} else {
  finishLoading();
}
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("open", open);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 800) setMenu(false);
});
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(element => observer.observe(element));
} else {
  reveals.forEach(element => element.classList.add("visible"));
}
const navLinks = Array.from(nav.querySelectorAll("a"));
function updateActiveLink() {
  let active = navLinks[0];
  navLinks.forEach(link => {
    const section = document.querySelector(link.hash);
    if (section && section.getBoundingClientRect().top <= 140) active = link;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link === active);
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();
document.querySelector("#year").textContent = new Date().getFullYear();
