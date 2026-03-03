const info = document.getElementById("info");
const nameEl = document.getElementById("name");
const descEl = document.getElementById("desc");

const data = {
    sun: "The Sun is the heart of our solar system, providing energy through nuclear fusion.",
    mercury: "Mercury is the smallest and closest planet to the Sun.",
    venus: "Venus is the hottest planet due to its thick greenhouse atmosphere.",
    earth: "Earth is the only known planet that supports life.",
    mars: "Mars shows evidence of ancient water and possible microbial life.",
    jupiter: "Jupiter is the largest planet with a powerful gravitational field.",
    saturn: "Saturn is famous for its spectacular ring system."
};

document.querySelectorAll("[data-planet]").forEach(item => {
    item.addEventListener("click", () => {
        const key = item.dataset.planet;
        nameEl.textContent = key.toUpperCase();
        descEl.textContent = data[key];
        info.classList.add("active");
    });
});

function closeInfo() {
    info.classList.remove("active");
}