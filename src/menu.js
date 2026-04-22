export default function menu() {
  const div = document.createElement("div");

  const menuTitle = document.createElement("h1");
  menuTitle.textContent = "Menu";

  const firstDish = document.createElement("p");
  firstDish.textContent = "Pizza    $10";

  const secondDish = document.createElement("p");
  secondDish.textContent = "Burger  $5";

  div.appendChild(menuTitle);
  div.appendChild(firstDish);
  div.appendChild(secondDish);

  return div;
}
