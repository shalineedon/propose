
// ============================================
// ROMANTIC SURPRISE WEBSITE
// Complete Updated JavaScript
// ============================================


// ============================================
// 1. SCREEN NAVIGATION
// ============================================

const screens = document.querySelectorAll(".screen");

function showScreen(id) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const selectedScreen = document.getElementById(id);

    if (selectedScreen) {
        selectedScreen.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ============================================
// 2. PIANO MUSIC PLAYER
// ============================================

const music = document.getElementById("music");

const musicBtn = document.getElementById("musicBtn");

let musicStarted = false;

// Music settings

if (music) {

    music.volume = 0.5;
    music.loop = true;
    music.preload = "auto";

    // Audio successfully loaded

    music.addEventListener("canplay", () => {

        console.log("Piano music is ready!");

    });

    // Audio loading error

    music.addEventListener("error", () => {

        console.error(
            "Piano music loading failed:",
            music.error
        );

        if (musicBtn) {
            musicBtn.textContent = "⚠️ Music File Error";
        }

    });

    // Playback started

    music.addEventListener("playing", () => {

        musicStarted = true;

        if (musicBtn) {
            musicBtn.textContent =
                "⏸ Pause Romantic Music";
        }

    });

    // Playback paused

    music.addEventListener("pause", () => {

        if (musicBtn) {
            musicBtn.textContent =
                "▶ Play Romantic Music";
        }

    });

}


// Play music function

async function playMusic() {

    if (!music) {
        alert("Music player not found!");
        return;
    }

    try {

        music.load();

        await music.play();

        musicStarted = true;

        if (musicBtn) {
            musicBtn.textContent =
                "⏸ Pause Romantic Music";
        }

    } catch (error) {

        console.error("Music playback error:", error);

        if (musicBtn) {
            musicBtn.textContent =
                "⚠️ Unable to Play Music";
        }

        alert(
            "Music could not play. Please check the assets/piano.mp3 file and try again."
        );

    }

}


// Play / Pause music

async function toggleMusic() {

    if (!music) {
        alert("Audio element not found!");
        return;
    }

    if (music.paused) {

        try {

            await music.play();

            if (musicBtn) {
                musicBtn.textContent =
                    "⏸ Pause Romantic Music";
            }

        } catch (error) {

            console.error(error);

            alert(
                "Please check your piano.mp3 file location."
            );

        }

    } else {

        music.pause();

    }

}


// ============================================
// 3. OPEN GIFT
// ============================================

function openGift() {

    const gift = document.getElementById("gift");

    if (gift) {

        gift.style.transform =
            "scale(1.5) rotate(15deg)";

    }

    // Start music after the user's click

    if (music) {

        music.play().catch(error => {

            console.log(
                "Music could not autoplay. User can press Play.",
                error
            );

        });

    }

    setTimeout(() => {

        showScreen("message");

    }, 500);

}


// ============================================
// 4. ROMANTIC BROWSER TEXT TO SPEECH
// ============================================

const synth = window.speechSynthesis;

const voiceSelect =
    document.getElementById("voiceSelect");

let availableVoices = [];


// Load available browser voices

function loadVoices() {

    availableVoices = synth.getVoices();

    if (!voiceSelect) return;

    voiceSelect.innerHTML = "";

    if (availableVoices.length === 0) {

        const option = document.createElement("option");

        option.textContent = "No voices available";

        voiceSelect.appendChild(option);

        return;

    }

    availableVoices.forEach((voice, index) => {

        const option = document.createElement("option");

        option.value = index;

        option.textContent =
            voice.name + " (" + voice.lang + ")";

        voiceSelect.appendChild(option);

    });


    // Prefer an English feminine-sounding voice

    const preferredIndex = availableVoices.findIndex(v =>

        /^en/i.test(v.lang) &&
        /female|zira|samantha|aria/i.test(v.name)

    );

    if (preferredIndex >= 0) {

        voiceSelect.value = preferredIndex;

    } else {

        // Otherwise choose the first English voice

        const englishIndex = availableVoices.findIndex(v =>

            /^en/i.test(v.lang)

        );

        if (englishIndex >= 0) {

            voiceSelect.value = englishIndex;

        }

    }

}


// Initialize voice list

loadVoices();

if ("onvoiceschanged" in synth) {

    synth.onvoiceschanged = loadVoices;

}


// Romantic message

function speakLove() {

    if (!("speechSynthesis" in window)) {

        alert(
            "Your browser does not support speech synthesis."
        );

        return;

    }

    if (!availableVoices.length) {

        loadVoices();

    }

    if (!availableVoices.length) {

        document.getElementById("voiceStatus").textContent =
            "No voices available on this device.";

        return;

    }

    // Stop previous voice

    synth.cancel();


    // Your romantic message

    const message = `

        Hey love...

        I just want you to know something.

        You are one of the most beautiful
        parts of my life.

        Every smile of yours makes my day better.

        You are the reason behind
        so many of my happiest moments.

        I don't know what tomorrow holds,
        but I know one thing...

        I want you in my every tomorrow.

        You are my happiness,
        my peace,
        and my favourite person.

        I love you so much.

        You are my forever person.

    `;


    const speech =
        new SpeechSynthesisUtterance(message);


    // Selected voice

    const selectedIndex =
        voiceSelect ? Number(voiceSelect.value) : -1;

    const selectedVoice =
        availableVoices[selectedIndex];


    if (selectedVoice) {

        speech.voice = selectedVoice;

        speech.lang = selectedVoice.lang;

    } else {

        speech.lang = "en-US";

    }


    // Romantic voice settings

    speech.rate = 0.82;

    speech.pitch = 1.12;

    speech.volume = 1;


    // Voice started

    speech.onstart = () => {

        const status =
            document.getElementById("voiceStatus");

        if (status) {

            status.textContent =
                "💗 Playing your love message...";

        }

    };


    // Voice completed

    speech.onend = () => {

        const status =
            document.getElementById("voiceStatus");

        if (status) {

            status.textContent =
                "❤️ Message delivered with love!";

        }

    };


    // Voice error

    speech.onerror = (event) => {

        console.error("Voice error:", event.error);

        const status =
            document.getElementById("voiceStatus");

        if (status) {

            status.textContent =
                "Unable to play voice. Please try again.";

        }

    };


    synth.speak(speech);

}


// Stop voice

function stopVoice() {

    if (synth) {

        synth.cancel();

    }

    const status =
        document.getElementById("voiceStatus");

    if (status) {

        status.textContent =
            "Voice message stopped.";

    }

}


// ============================================
// 5. FLOATING HEART ANIMATION
// ============================================

const heartContainer =
    document.getElementById("hearts");


function createHeart() {

    if (!heartContainer) return;

    const heart =
        document.createElement("span");

    heart.className = "floating-heart";

    const heartTypes = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💘"
    ];

    heart.textContent =
        heartTypes[
            Math.floor(Math.random() * heartTypes.length)
        ];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heartContainer.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 10000);

}


// Create floating hearts

setInterval(createHeart, 500);


// ============================================
// 6. RESTART WEBSITE
// ============================================

function restart() {

    // Stop voice

    stopVoice();


    // Stop music

    if (music) {

        music.pause();

        music.currentTime = 0;

    }


    // Reset music button

    if (musicBtn) {

        musicBtn.textContent =
            "▶ Play Romantic Music";

    }


    // Reset gift animation

    const gift = document.getElementById("gift");

    if (gift) {

        gift.style.transform = "";

    }


    // Return to introduction

    showScreen("intro");

}


// ============================================
// 7. SHARE WEBSITE
// ============================================

async function shareWebsite() {

    const url = window.location.href;

    const shareData = {

        title: "A Surprise For You ❤️",

        text: "Someone has a beautiful surprise for you!",

        url: url

    };


    // Native sharing

    if (navigator.share) {

        try {

            await navigator.share(shareData);

        } catch (error) {

            console.log("Sharing cancelled.");

        }

    } else {

        // Copy link

        try {

            await navigator.clipboard.writeText(url);

            alert(
                "Website link copied! Share it with your special person 💗"
            );

        } catch (error) {

            alert(
                "Please copy the website URL from your browser."
            );

        }

    }

}


// ============================================
// 8. INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("❤️ Romantic Surprise Website Loaded!");

    console.log(
        "Piano file expected at: ./assets/piano.mp3"
    );

    loadVoices();

});
