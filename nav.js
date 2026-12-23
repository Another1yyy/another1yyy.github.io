const tabs = [...document.querySelectorAll('nav a')];
const targets = tabs.map(tab => document.querySelector(tab.hash));
function updateTab() {
  const edge = Math.max(document.querySelector("header").offsetHeight + 38, Math.min(window.innerHeight * .4, 320));
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  const index = window.scrollY < 4 ? 0 : bottom ? tabs.length - 1 :
    targets.reduce((i, el, j) => el.getBoundingClientRect().top <= edge ? j : i, 0);
  tabs.forEach((tab,i) => i === index ? tab.setAttribute("aria-current","location") : tab.removeAttribute("aria-current"));
}
updateTab();
window.addEventListener("scroll",updateTab,{passive:true});
window.addEventListener("resize",updateTab);
document.addEventListener("toggle",updateTab,true);
const languageLink = document.querySelector(".language");
function syncLanguageLink() {
  const current = tabs.find(tab => tab.hash === location.hash) ||
    tabs.find(tab => tab.hasAttribute("aria-current"));
  languageLink.hash = current && current.hash !== "#about" ? current.hash : "";
}
syncLanguageLink();
window.addEventListener("hashchange", syncLanguageLink);
window.addEventListener("scroll", () => {
  if (!location.hash || location.hash === "#about") {
    const selected = tabs.find(tab => tab.hasAttribute("aria-current"));
    languageLink.hash = selected && selected.hash !== "#about" ? selected.hash : "";
  }
}, {passive:true});
