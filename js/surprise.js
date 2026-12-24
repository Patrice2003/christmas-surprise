
/* =====================================
   CHRISTMAS SURPRISE
   LIVRE ENCHANTÉ
===================================== */

// RÉCUPÉRATION DES ÉLÉMENTS

const magicBook = document.querySelector("#magic-book");
const messageSection = document.querySelector("#message-section");
const messageTitle = document.querySelector("#message-title");
const messageText = document.querySelector("#message-text");
const magicQuill = document.querySelector("#magic-quill");
const bookInstruction = document.querySelector(".book-instruction");


// ÉTAT DU LIVRE

let bookOpened = false;


// MESSAGE DE NOËL

const christmasMessage =
`En cette merveilleuse période de Noël, que la paix, l'amour et la joie remplissent votre maison.

Que chaque sourire soit une lumière, chaque moment partagé un précieux souvenir et chaque nouveau jour une nouvelle raison d'espérer.

Que la magie de Noël illumine vos cœurs et vous apporte bonheur, santé et réussite.

Joyeux Noël à vous et à tous ceux qui vous sont chers !`;


// ÉCRITURE MAGIQUE

function writeMessage() {

    let index = 0;

    messageText.textContent = "";
    magicQuill.style.display = "block";

    function writeNextLetter() {

        if (index < christmasMessage.length) {

            messageText.textContent += christmasMessage.charAt(index);

            index++;

            setTimeout(writeNextLetter, 45);

        } else {

            magicQuill.style.display = "none";
            messageTitle.textContent = "Joyeux Noël !";

        }
    }

    writeNextLetter();
}


// OUVERTURE DU LIVRE

magicBook.addEventListener("click", () => {

    if (bookOpened) return;

    bookOpened = true;

    magicBook.classList.add("book-opened");

    bookInstruction.textContent =
        "Votre message de Noël se révèle...";

    setTimeout(() => {

        messageSection.style.display = "block";

        messageSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        setTimeout(writeMessage, 800);

    }, 1200);

});






/* =====================================
   ÉTOILES ET PARTICULES MAGIQUES
===================================== */

function createMagicStars() {

    const scene = document.querySelector(".surprise-content");

    for (let i = 0; i < 35; i++) {

        const star = document.createElement("span");

        star.classList.add("magic-star");

        star.textContent = "✦";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay = Math.random() * 4 + "s";

        star.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        scene.appendChild(star);
    }
}

createMagicStars();




/* =====================================
   PARTICULES LUMINEUSES FLOTTANTES
===================================== */

function createFloatingParticles() {

    const scene = document.querySelector(".surprise-content");

    for (let i = 0; i < 30; i++) {

        const particle = document.createElement("span");

        particle.classList.add("floating-particle");

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDelay = Math.random() * 6 + "s";

        particle.style.animationDuration =
            (Math.random() * 5 + 5) + "s";

        particle.style.setProperty(
            "--particle-size",
            (Math.random() * 5 + 3) + "px"
        );

        scene.appendChild(particle);
    }
}

createFloatingParticles();


/* =====================================
   ÉTINCELLES À L'OUVERTURE DU LIVRE
===================================== */

function createBookSparks() {
    const scene = document.querySelector(".book-scene");

    for (let i = 0; i < 35; i++) {
        const spark = document.createElement("span");

        spark.classList.add("book-spark");

        spark.style.setProperty("--x", (Math.random() * 300 - 150) + "px");
        spark.style.setProperty("--y", (Math.random() * 300 - 150) + "px");
        spark.style.animationDelay = (Math.random() * 0.8) + "s";

        scene.appendChild(spark);
    }
}

magicBook.addEventListener("click", () => {
    createBookSparks();
});

/* =====================================
   EFFET LUMINEUX PENDANT L'ÉCRITURE
===================================== */

const messagePaper = document.querySelector(".message-paper");

function activateWritingGlow() {
    if (messagePaper) {
        messagePaper.classList.add("writing-active");
    }
}

function deactivateWritingGlow() {
    if (messagePaper) {
        messagePaper.classList.remove("writing-active");
    }
}

const originalWriteMessage = writeMessage;

writeMessage = function () {
    activateWritingGlow();
    originalWriteMessage();

    const writingDuration = christmasMessage.length * 45;

    setTimeout(deactivateWritingGlow, writingDuration + 200);
};

/* =====================================
   NEIGE ANIMÉE — PAGE SURPRISE
===================================== */

function createSurpriseSnow() {
    const container = document.querySelector("#surprise-snow");

    if (!container) return;

    for (let i = 0; i < 75; i++) {
        const snowflake = document.createElement("span");

        snowflake.classList.add("surprise-snowflake");
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + "%";
        snowflake.style.fontSize = (Math.random() * 12 + 6) + "px";
        snowflake.style.animationDuration = (Math.random() * 8 + 7) + "s";
        snowflake.style.animationDelay = (Math.random() * 10) + "s";
        snowflake.style.opacity = Math.random() * 0.7 + 0.2;

        container.appendChild(snowflake);
    }
}

createSurpriseSnow();
