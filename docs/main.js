// Die HTML-Seite funktioniert auch ohne JavaScript.
const get = id => document.getElementById(id);
const header = document.querySelector("header");
const menu = document.querySelector(".menu");
const nav = get("navigation");
const mobile = window.matchMedia("(max-width: 62rem)");

function toggleMenu(open) {
  nav.hidden = mobile.matches && !open;
  menu.hidden = !mobile.matches;
  menu.setAttribute("aria-expanded", String(open));
}
toggleMenu(false);
mobile.addEventListener("change", () => toggleMenu(false));
menu.addEventListener("click", () => toggleMenu(nav.hidden));
document.addEventListener("click", event => {
  if (!menu.contains(event.target) && !nav.hidden && mobile.matches) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobile.matches && !nav.hidden) {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener("focusout", event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget) && mobile.matches) toggleMenu(false);
});

// Den aktuellen Abschnitt im Menü markieren.
const navigation = [document.querySelector(".brand"), ...nav.querySelectorAll("a"), document.querySelector(".contact")];
const sections = navigation.map(a => document.querySelector(a.hash));
let current;
function markSection() {
  let index = 0;
  const offset = header.offsetHeight + Math.min(140, window.innerHeight * 0.19);
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= offset) index = i;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) {
    index = sections.length - 1;
  }
  if (current === index) return;
  navigation.forEach(a => a.removeAttribute("aria-current"));
  navigation[index].setAttribute("aria-current", "location");
  current = index;
}
window.addEventListener("scroll", markSection, {passive: true});
window.addEventListener("resize", markSection);
window.addEventListener("pageshow", markSection);

// Die PDF- und Zeitschriftenlinks für Screenreader eindeutig beschriften.
for (const element of get("papers").querySelectorAll(".paper")) {
  const title = element.querySelector("h3").textContent;
  const file = element.querySelector(".file");
  file.setAttribute("aria-label", file.textContent + " – " + title);
}
