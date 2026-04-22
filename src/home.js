export default function home(){
    const div = document.createElement("div");

    const restaurantName = document.createElement("h1");
    restaurantName.textContent = "Welcome to the restaurant";

    const secondText = document.createElement("h2");
    secondText.textContent = "The best restaurant";

    div.appendChild(restaurantName);
    div.appendChild(secondText);

    return div;
}