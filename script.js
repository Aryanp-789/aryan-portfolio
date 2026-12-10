const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuButton.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
  }));
}
const themeButton = document.querySelector(".theme-toggle");
const storedTheme = localStorage.getItem("aryan-theme");
if (storedTheme === "light") document.body.classList.add("light-theme");
function updateTheme() {
  const light = document.body.classList.contains("light-theme");
  themeButton.textContent = light ? "☾" : "☼";
  themeButton.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
updateTheme();
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  localStorage.setItem("aryan-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
  updateTheme();
});
const filters = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");
const empty = document.querySelector(".filter-empty");
filters.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  filters.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  let visible = 0;
  cards.forEach(card => {
    const show = filter === "all" || card.dataset.category === filter;
    card.hidden = !show;
    if (show) visible++;
  });
  if (empty) empty.hidden = visible !== 0;
});
document.querySelector("#year").textContent = new Date().getFullYear();
