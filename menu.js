const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("active");
  toggle.setAttribute("aria-expanded", open);
});