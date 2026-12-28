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

// Den Plot auch per Tastatur vergrößern. Escape schließt den nativen Dialog.
const plot = get("delta-zoom");
get("open-disc").addEventListener("click", () => plot.showModal());
plot.addEventListener("click", event => {
  if (event.target !== plot) return;
  const box = plot.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) plot.close();
});

// Eine Publikation hat genau einen Eintrag in index.html.
// Jahr und Suchtext werden daraus automatisch übernommen.
const firstPage = 5;
const input = get("query");
const year = get("year");
const expand = get("show-all");
const result = document.querySelector(".result");
const normalize = text => text.toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/[’']/g, "");
const papers = Array.from(get("papers").querySelectorAll(".paper"), element => ({
  element,
  year: element.querySelector("time").textContent.trim(),
  text: normalize(element.textContent)
}));
for (const {element} of papers) {
  const title = element.querySelector("h3").textContent;
  const file = element.querySelector(".file");
  file.setAttribute("aria-label", file.textContent + " – " + title);
}
for (const value of [...new Set(papers.map(p => p.year))].sort().reverse()) {
  year.add(new Option(value, value));
}
let expanded = false;
function refresh() {
  const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
  const filtering = terms.length > 0 || year.value !== "";
  let count = 0;
  for (const paper of papers) {
    const matches = (!year.value || year.value === paper.year) &&
      terms.every(term => paper.text.includes(term));
    paper.element.hidden = !matches || (!filtering && !expanded && count >= firstPage);
    if (matches) count++;
  }
  result.hidden = !filtering;
  result.querySelector("span").textContent = count
    ? count + (count === 1 ? " publication" : " publications") + " found"
    : "No publications found. Try a different author, title or year.";
  expand.hidden = filtering || papers.length <= firstPage;
  expand.textContent = expanded ? "Show fewer publications" : "Show all " + papers.length + " publications";
  expand.setAttribute("aria-expanded", String(expanded));
}
expand.addEventListener("click", () => {
  expanded = !expanded;
  refresh();
  if (expanded) {
    papers[firstPage].element.querySelector("h3 a").focus({preventScroll:true});
  } else {
    get("publications").focus({preventScroll:true});
    get("publications").scrollIntoView();
  }
});
input.addEventListener("input", refresh);
year.addEventListener("change", refresh);
get("reset").addEventListener("click", () => {
  input.value = "";
  year.value = "";
  refresh();
  input.focus();
});
get("filters").hidden = false;
refresh();
window.addEventListener("pageshow", refresh);
