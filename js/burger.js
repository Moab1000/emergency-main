const burger = document.querySelector(".burger");
const nav = document.querySelector("header nav");

function burgerClick() {
  burger.classList.toggle("active");
  nav.classList.toggle("active");
}

if (burger && nav) {
  burger.addEventListener("click", burgerClick);
}
