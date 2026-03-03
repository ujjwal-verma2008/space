const panel = document.getElementById("panel");
const title = document.getElementById("title");
const intro = document.getElementById("intro");
const factsList = document.getElementById("facts");
const science = document.getElementById("science");
const history = document.getElementById("history");

const data = {
    galaxy: {
        title: "🌌 Galaxy",
        intro: "Galaxies are massive systems containing stars, planets, gas, dust, and dark matter.",
        facts: [
            "Contain billions to trillions of stars",
            "Bound together by gravity",
            "Come in spiral, elliptical, and irregular shapes"
        ],
        science: "Galaxies form through gravitational collapse and mergers over billions of years. Dark matter plays a crucial role in holding them together.",
        history: "The discovery that galaxies exist beyond the Milky Way revolutionized astronomy in the 20th century."
    },

    blackhole: {
        title: "🕳️ Black Hole",
        intro: "Black holes are regions of spacetime where gravity is extremely strong.",
        facts: [
            "Formed from collapsed massive stars",
            "Nothing escapes beyond the event horizon",
            "Can be millions of times heavier than the Sun"
        ],
        science: "They warp spacetime and time itself slows near a black hole. Supermassive black holes exist at galaxy centers.",
        history: "Once theoretical, black holes were confirmed through gravitational waves and direct imaging."
    },

    nebula: {
        title: "☁️ Nebula",
        intro: "Nebulae are clouds of gas and dust that act as stellar nurseries.",
        facts: [
            "Mostly hydrogen and helium",
            "Birthplace of stars",
            "Visible due to ionized gases"
        ],
        science: "Shock waves from supernovae compress nebulae, triggering star formation.",
        history: "Nebulae helped scientists understand stellar evolution."
    },

    star: {
        title: "⭐ Star",
        intro: "Stars are luminous spheres of plasma powered by nuclear fusion.",
        facts: [
            "Convert hydrogen into helium",
            "Produce heat and light",
            "Create heavy elements"
        ],
        science: "Fusion releases enormous energy, balancing gravity and preventing collapse.",
        history: "Stars guided ancient navigation and calendars."
    },

    planet: {
        title: "🪐 Planet",
        intro: "Planets are celestial bodies that orbit stars.",
        facts: [
            "Do not produce their own light",
            "Can be rocky or gaseous",
            "May host life-supporting conditions"
        ],
        science: "Planets form from disks of dust and gas around young stars.",
        history: "The discovery of exoplanets expanded our understanding of planetary systems."
    }
};

document.querySelectorAll(".object").forEach(obj => {
    obj.addEventListener("click", () => {
        const type = obj.dataset.type;
        const item = data[type];

        title.textContent = item.title;
        intro.textContent = item.intro;
        science.textContent = item.science;
        history.textContent = item.history;

        factsList.innerHTML = "";
        item.facts.forEach(fact => {
            const li = document.createElement("li");
            li.textContent = fact;
            factsList.appendChild(li);
        });

        panel.classList.add("active");
    });
});

document.querySelector(".close").addEventListener("click", () => {
    panel.classList.remove("active");
});