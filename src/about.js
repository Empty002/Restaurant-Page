export default function about(){
    const div = document.createElement("div");

    const aboutTitle = document.createElement("h1");
    aboutTitle.textContent = "About US";

    const storyText = document.createElement("h2");
    storyText.textContent = "lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem";

    div.appendChild(aboutTitle);
    div.appendChild(storyText);

    return div;
}