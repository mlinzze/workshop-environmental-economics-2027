// E-mail addresses are kept out of the page source as plain text and assembled here.
// With JavaScript disabled they stay readable as "name [at] domain".
document.querySelectorAll(".mail").forEach(element => {
  const address = `${element.dataset.user}@${element.dataset.domain}`;
  const link = document.createElement("a");
  link.href = `mailto:${address}`;
  link.textContent = address;
  element.replaceChildren(link);
});

// With JavaScript disabled the navigation remains a visible list of links.
const menu = document.querySelector(".menu-switch");
const nav = document.getElementById("navigation");
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));

menu.hidden = false;
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => toggleMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest(".topbar")) toggleMenu(false);
});

function highlightSection() {
  if (!links.length) return;
  const marker = document.querySelector(".masthead").offsetHeight + 20;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= marker) active = index;
  });
  if (atBottom) active = links.length - 1;
  links.forEach((link, index) => {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", highlightSection, {passive: true});
window.addEventListener("resize", highlightSection);
window.addEventListener("load", highlightSection);
highlightSection();
