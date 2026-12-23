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
document.querySelector(".language").addEventListener("click", e => {
  const selected = document.querySelector('nav [aria-current]');
  e.currentTarget.hash = selected && selected.hash !== "#about" ? selected.hash : "";
});
