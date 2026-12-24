
// ==================================
// INVITATION ELEMENTS
// ==================================

const envelope = document.getElementById("envelope");

const waxSeal = document.getElementById("waxSeal");

const invitationCard = document.getElementById("invitationCard");

const openingHint = document.getElementById("openingHint");

const continueButton = document.getElementById("continueButton");

const music = document.getElementById("weddingMusic");

const musicButton = document.getElementById("musicButton");

let envelopeOpened = false;

let envelopeTimer = null;

const butterflyTimers = new Map();


// ==================================
// ACCESSIBILITY CHECK
// ==================================

function reducedMotion() {

    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

}


// ==================================
// OPEN THE ENVELOPE
// ==================================

function openEnvelope() {

    if (envelopeOpened) return;

    envelopeOpened = true;

    waxSeal.disabled = true;

    envelope.classList.add("open");

    invitationCard.setAttribute(
        "aria-hidden",
        "false"
    );

    openingHint.hidden = true;

    playMusic();

    envelopeTimer = setTimeout(function () {

        continueButton.hidden = false;

    }, reducedMotion() ? 100 : 1800);

}


// ==================================
// NAVIGATE BETWEEN PAGES
// ==================================

function showPage(pageNumber) {

    document.querySelectorAll(".page").forEach(function (page) {

        page.hidden = true;

    });

    document.getElementById(
        "page" + pageNumber
    ).hidden = false;

    window.scrollTo(0, 0);


    // Reset everything when replaying

    if (pageNumber === 1) {

        clearTimeout(envelopeTimer);

        envelope.classList.remove("open");

        invitationCard.setAttribute(
            "aria-hidden",
            "true"
        );

        envelopeOpened = false;

        waxSeal.disabled = false;

        openingHint.hidden = false;

        continueButton.hidden = true;

        resetButterflies();

    }

}


// ==================================
// BUTTERFLY FLIGHT ON TOUCH
// ==================================

function revealButterfly(button) {

    // Prevent repeated taps

    if (button.disabled) return;

    button.disabled = true;


    // Identify the date to reveal

    const dateId = button.getAttribute(
        "aria-controls"
    );

    const dateDetails = document.getElementById(dateId);


    // Start butterfly flight

    button.classList.add("flying");


    // Animation duration

    const revealDelay = reducedMotion() ? 100 : 950;

    const flightDuration = reducedMotion() ? 100 : 1800;


    // Reveal date during butterfly flight

    const revealTimer = setTimeout(function () {

        dateDetails.hidden = false;

        button.setAttribute(
            "aria-expanded",
            "true"
        );

    }, revealDelay);


    // Hide butterfly after flying away

    const flightTimer = setTimeout(function () {

        button.hidden = true;

        dateDetails.focus({
            preventScroll: true
        });

        butterflyTimers.delete(button);

    }, flightDuration);


    butterflyTimers.set(button, [

        revealTimer,

        flightTimer

    ]);

}


// ==================================
// RESET BUTTERFLIES
// ==================================

function resetButterflies() {

    butterflyTimers.forEach(function (timers) {

        timers.forEach(function (timer) {

            clearTimeout(timer);

        });

    });

    butterflyTimers.clear();


    document.querySelectorAll(
        ".butterfly-button"
    ).forEach(function (button) {

        button.classList.remove("flying");

        button.hidden = false;

        button.disabled = false;

        button.setAttribute(
            "aria-expanded",
            "false"
        );

    });


    document.querySelectorAll(
        ".event-date"
    ).forEach(function (date) {

        date.hidden = true;

    });

}


// ==================================
// OPTIONAL BACKGROUND MUSIC
// ==================================

function playMusic() {

    music.volume = 0.5;

    music.play()

        .then(function () {

            musicButton.hidden = false;

            musicButton.textContent = "♫";

            musicButton.title = "Pause music";

            musicButton.setAttribute(
                "aria-label",
                "Pause music"
            );

        })

        .catch(function () {

            // Hide music button if audio is unavailable

            musicButton.hidden = true;

        });

}


// ==================================
// PLAY AND PAUSE MUSIC
// ==================================

musicButton.addEventListener("click", function () {

    if (music.paused) {

        playMusic();

    } else {

        music.pause();

        musicButton.textContent = "♪";

        musicButton.title = "Play music";

        musicButton.setAttribute(
            "aria-label",
            "Play music"
        );

    }

});
