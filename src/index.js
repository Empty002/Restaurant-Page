import home from "./home.js";
import menu from "./menu.js";
import about from "./about.js";
import "./style.css";

const mainContainer = document.querySelector("#content");

function render(page) {
  mainContainer.innerHTML = "";
  mainContainer.appendChild(page());
}

document.querySelector("nav").addEventListener("click", (e) => {
  if (e.target.id === "nav-home-button") render(home);
  if (e.target.id === "nav-menu-button") render(menu);
  if (e.target.id === "nav-about-button") render(about);
});

render(home);
