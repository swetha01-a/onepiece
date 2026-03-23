const crewData = {
    luffy: {
        badge: "Captain",
        mark: "LU",
        name: "Monkey D. Luffy",
        title: "Future Pirate King Energy",
        text: "Luffy turns impossible odds into a party. He charges forward, protects his friends, and somehow makes freedom feel contagious.",
        dream: "Become Pirate King",
        vibe: "Chaotic sunshine",
        bounty: "3,000,000,000 Berries",
        colors: ["#6a3f2a", "#c9d55b"],
        image: "luffy.png"
    },
    zoro: {
        badge: "Swordsman",
        mark: "ZO",
        name: "Roronoa Zoro",
        title: "Aura So Strong He Can Get Lost In It",
        text: "Zoro is pure loyalty wrapped in steel. He trains like a demon, fights like a legend, and will absolutely walk in the wrong direction afterward.",
        dream: "World's greatest swordsman",
        vibe: "Silent menace",
        bounty: "1,111,000,000 Berries",
        colors: ["#304f22", "#96b64c"],
        image: "zoro.png"
    },
    nami: {
        badge: "Navigator",
        mark: "NA",
        name: "Nami",
        title: "Storm Brains And Treasure Goblin Instincts",
        text: "Nami reads the weather, reads the room, and reads the crew for filth when needed. She is the survival engine of the ship.",
        dream: "Draw a map of the world",
        vibe: "Smart chaos manager",
        bounty: "366,000,000 Berries",
        colors: ["#8f5b3a", "#f0ebdd"],
        image: "nami.png"
    },
    usopp: {
        badge: "Sniper",
        mark: "US",
        name: "Usopp",
        title: "Cowardly Until It Matters Most",
        text: "Usopp lies, panics, improvises, and then lands the impossible shot. His courage is messy, which is exactly why it hits so hard.",
        dream: "Become a brave warrior of the sea",
        vibe: "Clutch under pressure",
        bounty: "500,000,000 Berries",
        colors: ["#516233", "#cad86e"],
        image: "usopp.png"
    },
    sanji: {
        badge: "Cook",
        mark: "SA",
        name: "Sanji",
        title: "Kitchen Royalty With Flaming Kicks",
        text: "Sanji feeds people like it is sacred and fights like style itself got angry. Under the flirt jokes is one of the crew's strongest hearts.",
        dream: "Find the All Blue",
        vibe: "Elegant fire",
        bounty: "1,032,000,000 Berries",
        colors: ["#483329", "#c7cf6f"],
        image: "sanji.png"
    },
    chopper: {
        badge: "Doctor",
        mark: "CH",
        name: "Tony Tony Chopper",
        title: "Tiny Doctor, Huge Feelings",
        text: "Chopper brings warmth to the ship without losing his edge. He is adorable, brilliant, and one bad day away from monstrous medical violence.",
        dream: "Cure any disease",
        vibe: "Sweet but dangerous",
        bounty: "1,000 Berries",
        colors: ["#7d5545", "#e8e2d4"],
        image: "chopper.png"
    },
    robin: {
        badge: "Archaeologist",
        mark: "RO",
        name: "Nico Robin",
        title: "Calm Voice, Terrifying Power",
        text: "Robin carries history with grace and menace. Her quiet humor and unshakable presence make her one of the coolest people in anime, full stop.",
        dream: "Learn the true history",
        vibe: "Elegant menace",
        bounty: "930,000,000 Berries",
        colors: ["#4b332d", "#8c9a50"],
        image: "robin.png"
    },
    franky: {
        badge: "Shipwright",
        mark: "FR",
        name: "Franky",
        title: "Super Is A Lifestyle",
        text: "Franky is pure spectacle with a craftsman's soul. He built the Sunny, loves hard, and solves problems with cola and unapologetic weirdness.",
        dream: "Build a ship that sails the world",
        vibe: "Maximum loud genius",
        bounty: "394,000,000 Berries",
        colors: ["#6e4a36", "#9aa84d"],
        image: "franky.png"
    },
    brook: {
        badge: "Musician",
        mark: "BR",
        name: "Brook",
        title: "Undead Gentleman Rockstar",
        text: "Brook turns grief into music and still finds room for jokes. He is the proof that One Piece can be heartbreaking and hilarious in the same breath.",
        dream: "Reunite with Laboon",
        vibe: "Soulful chaos",
        bounty: "383,000,000 Berries",
        colors: ["#433833", "#b7c26e"],
        image: "brook.png"
    },
    jinbe: {
        badge: "Helmsman",
        mark: "JI",
        name: "Jinbe",
        title: "Honor, Wisdom, And Ocean Force",
        text: "Jinbe brings veteran steadiness to a crew of maniacs. He feels like a shield wall that learned kindness before power.",
        dream: "A world where humans and fish-men coexist",
        vibe: "Calm strength",
        bounty: "1,100,000,000 Berries",
        colors: ["#5a4030", "#7f9441"],
        image: "jinbe.png"
    }
};

const cards = document.querySelectorAll(".crew-card");
const spotlight = document.querySelector(".spotlight");
const spotlightBadge = document.getElementById("spotlightBadge");
const spotlightPhoto = document.getElementById("spotlightPhoto");
const spotlightMark = document.getElementById("spotlightMark");
const spotlightName = document.getElementById("spotlightName");
const spotlightTitle = document.getElementById("spotlightTitle");
const spotlightText = document.getElementById("spotlightText");
const spotlightDream = document.getElementById("spotlightDream");
const spotlightVibe = document.getElementById("spotlightVibe");
const spotlightBounty = document.getElementById("spotlightBounty");

function setSpotlight(member) {
    const data = crewData[member];
    if (!data) return;

    spotlight.dataset.theme = member;
    spotlight.style.setProperty("--spotlight-a", data.colors[0]);
    spotlight.style.setProperty("--spotlight-b", data.colors[1]);
    spotlightBadge.textContent = data.badge;
    spotlightPhoto.src = data.image;
    spotlightPhoto.alt = `${data.name} anime portrait`;
    spotlightMark.textContent = data.mark;
    spotlightName.textContent = data.name;
    spotlightTitle.textContent = data.title;
    spotlightText.textContent = data.text;
    spotlightDream.textContent = data.dream;
    spotlightVibe.textContent = data.vibe;
    spotlightBounty.textContent = data.bounty;

    cards.forEach((card) => {
        card.classList.toggle("active", card.dataset.member === member);
    });
}

cards.forEach((card) => {
    card.addEventListener("click", () => {
        setSpotlight(card.dataset.member);
        document.getElementById("spotlight").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

setSpotlight("luffy");
