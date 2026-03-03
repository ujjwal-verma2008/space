const panel = document.getElementById("panel");
const title = document.getElementById("title");
const overview = document.getElementById("overview");
const factsList = document.getElementById("facts");
const science = document.getElementById("science");
const history = document.getElementById("history");

const solarData = {
    sun: {
        title: "☀️ Sun",
        overview: "The Sun is a massive star at the center of our solar system.",
        facts: [
            "Accounts for 99.8% of solar system mass",
            "Surface temperature ~5500°C",
            "Core temperature ~15 million °C"
        ],
        science: "The Sun produces energy through nuclear fusion, converting hydrogen into helium.",
        history: "Ancient civilizations worshipped the Sun; modern science revealed it as a star."
    },
    mercury: {
        title: "☿ Mercury",
        overview: "Mercury is the closest planet to the Sun.",
        facts: [
            "Smallest planet",
            "No atmosphere",
            "Extreme temperature variations"
        ],
        science: "Mercury has a large iron core and weak gravity.",
        history: "Known since ancient times due to its visibility."
    },
    venus: {
        title: "♀ Venus",
        overview: "Venus is Earth's hottest neighboring planet.",
        facts: [
            "Thick CO₂ atmosphere",
            "Runaway greenhouse effect",
            "Rotates backwards"
        ],
        science: "Venus traps heat efficiently, making it hotter than Mercury.",
        history: "Often called Earth's twin due to size."
    },
    earth: {
        title: "🌍 Earth",
        overview: "Earth is the only known planet to support life.",
        facts: [
            "Liquid water",
            "Protective atmosphere",
            "Strong magnetic field"
        ],
        science: "Earth’s atmosphere regulates temperature and supports life.",
        history: "Human civilization developed here."
    },
    mars: {
        title: "♂ Mars",
        overview: "Mars is known as the Red Planet.",
        facts: [
            "Iron-rich soil",
            "Thin atmosphere",
            "Evidence of ancient water"
        ],
        science: "Mars may have once supported microbial life.",
        history: "A primary target for future human missions."
    },
    jupiter: {
        title: "♃ Jupiter",
        overview: "Jupiter is the largest planet.",
        facts: [
            "Gas giant",
            "Great Red Spot storm",
            "Strong magnetic field"
        ],
        science: "Jupiter influences asteroid paths with its gravity.",
        history: "Observed by Galileo in 1610."
    },
    saturn: {
        title: "♄ Saturn",
        overview: "Saturn is famous for its rings.",
        facts: [
            "Made of ice and rock",
            "Low density",
            "Many moons"
        ],
        science: "Rings formed from broken moons or debris.",
        history: "Known since ancient times."
    },
    uranus: {
        title: "⛢ Uranus",
        overview: "Uranus rotates on its side.",
        facts: [
            "Ice giant",
            "Extreme axial tilt",
            "Cold atmosphere"
        ],
        science: "Methane gives Uranus its blue color.",
        history: "Discovered in 1781."
    },
    neptune: {
        title: "♆ Neptune",
        overview: "Neptune is the farthest known planet.",
        facts: [
            "Fastest winds",
            "Ice giant",
            "Very cold"
        ],
        science: "Neptune radiates more heat than it receives.",
        history: "Discovered using mathematical prediction."
    }
};

document.querySelectorAll(".planet").forEach(planet => {
    planet.addEventListener("click", () => {
        const name = planet.dataset.name;
        const p = solarData[name];

        title.textContent = p.title;
        overview.textContent = p.overview;
        science.textContent = p.science;
        history.textContent = p.history;

        factsList.innerHTML = "";
        p.facts.forEach(fact => {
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