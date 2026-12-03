
// ==========================================
// BIRTHDAY WEBSITE - PAYAL
// COMPLETE SCRIPT.JS
// ==========================================


// ==========================================
// QUESTIONS
// ==========================================

const questions = [
    {
        text: "You know what is today?",
        emoji: "🌸",
        yes: "Hehe! Let's see what comes next! 💗",
        no: "Wait... how could you forget? 😂"
    },
    {
        text: "Are you excited?",
        emoji: "🥳",
        yes: "I knew you would be! 💕",
        no: "Well, you should be! Something special is coming! 👀"
    },
    {
        text: "Are you cute?",
        emoji: "🎀",
        yes: "Ooooo cutieee! 🎀",
        no: "Stop pretending! We both know the answer! 😂"
    },
    {
        text: "Are you blushing now?",
        emoji: "🤭",
        yes: "I knew it, you are blushing! 🤭",
        no: "I know you are blushing! Don't deny it! 🤭"
    },
    {
        text: "Are you beautifulllll?",
        emoji: "✨",
        yes: "Obviouslyyy! No doubt about that! 💗",
        no: "Don't even try to deny it! 😂"
    }
];

let currentQuestion = 0;
let isAnswering = false;


// ==========================================
// SCREEN SWITCHING
// ==========================================

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(screenId);

    if (target) {
        target.classList.add("active");
    } else {
        console.error("Screen not found:", screenId);
    }
}


// ==========================================
// START QUESTIONS
// ==========================================
function startQuestions() {

    startBirthdayMusic();

    currentQuestion = 0;
    isAnswering = false;

    updateQuestion();

    showScreen("question-screen");
}



// ==========================================
// UPDATE QUESTION
// ==========================================

function updateQuestion() {

    const question = questions[currentQuestion];

    document.getElementById("question-text").textContent =
        question.text;

    document.getElementById("question-emoji").textContent =
        question.emoji;

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("progress-fill").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    document.getElementById("reaction-message").textContent = "";

    document.getElementById("answer-buttons").style.display = "flex";

    document.querySelectorAll("#answer-buttons button").forEach(button => {
        button.disabled = false;
    });

    isAnswering = false;
}


// ==========================================
// ANSWER QUESTIONS
// ==========================================

function answerQuestion(answer) {

    if (isAnswering) return;

    isAnswering = true;

    const question = questions[currentQuestion];

    document.getElementById("reaction-message").textContent =
        question[answer];

    document.querySelectorAll("#answer-buttons button").forEach(button => {
        button.disabled = true;
    });

    setTimeout(() => {

        currentQuestion++;

        if (currentQuestion < questions.length) {

            updateQuestion();

        } else {

            showScreen("final-question-screen");

        }

    }, 1800);
}


// ==========================================
// COUNTDOWN
// ==========================================

function startCountdown() {

    showScreen("countdown-screen");

    let count = 3;

    const countdownNumber =
        document.getElementById("countdown-number");

    countdownNumber.textContent = count;

    const timer = setInterval(() => {

        count--;

        if (count > 0) {

            countdownNumber.textContent = count;

        } else {

            clearInterval(timer);

            countdownNumber.textContent = "✨";

            setTimeout(showBirthdayReveal, 800);

        }

    }, 1000);
}


// ==========================================
// BIRTHDAY PHOTO REVEAL
// ==========================================

function showBirthdayReveal() {

    showScreen("birthday-reveal");

    const photo = document.getElementById("birthday-photo");

    if (photo) {

        photo.style.animation = "none";

        void photo.offsetWidth;

        photo.style.animation = "photoReveal 3s ease forwards";

    }

    const content =
        document.querySelector(".birthday-reveal-content");

    if (content) {

        content.style.animation = "none";

        void content.offsetWidth;

        content.style.animation = "fadeUp 2s ease 1s both";

    }
}


// ==========================================
// ENTER BIRTHDAY WEBSITE
// ==========================================

function enterBirthdayWebsite() {

    showScreen("main-website");

}


// ==========================================
// SHOW CHAT MEMORIES
// ==========================================

function showChatMemories() {

    const memories =
        document.getElementById("chat-memories");

    const mainButton =
        document.querySelector(".click-me-btn");

    const photosButton =
        document.querySelector(".see-photos-btn");

    if (!memories || !mainButton || !photosButton) {
        console.error("Chat memories elements missing");
        return;
    }

    // Reveal memories section
    memories.style.display = "block";

    // Hide initial button
    mainButton.style.display = "none";

    // Make next button visible
    photosButton.style.display = "block";

    // Ensure next gallery is still hidden
    const gallery =
        document.getElementById("payal-gallery");

    if (gallery) {
        gallery.style.display = "none";
    }

    // Scroll to memories
    setTimeout(() => {

        memories.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 300);
}


// ==========================================
// SHOW PAYAL PHOTO GALLERY
// ==========================================

function showPayalGallery() {

    const gallery =
        document.getElementById("payal-gallery");

    const button =
        document.querySelector(".see-photos-btn");

    if (!gallery || !button) {
        console.error("Payal gallery elements missing");
        return;
    }

    // Reveal gallery
    gallery.style.display = "block";

    // Hide previous button
    button.style.display = "none";

    // Restart gallery animation
    gallery.classList.remove("play-gallery");

    void gallery.offsetWidth;

    gallery.classList.add("play-gallery");

    // Scroll to gallery
    setTimeout(() => {

        gallery.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 300);
}


// ==========================================
// OPEN LETTER PAGE
// ==========================================

function openLetterPage() {

    showScreen("letter-page");

    const letterPage =
        document.getElementById("letter-page");

    if (letterPage) {

        letterPage.scrollTop = 0;

    }
}


// ==========================================
// REVEAL LETTER PAGE SHAYARI
// ==========================================

function revealShayari() {

    const box =
        document.getElementById("shayari-box");

    const button =
        document.querySelector(".shayari-button");

    if (!box) return;

    if (box.classList.contains("show")) return;

    box.classList.add("show");

    if (button) {

        button.style.transform = "scale(0.9)";
        button.style.opacity = "0.6";

    }

    setTimeout(() => {

        box.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 500);
}

// ==========================================
// OPEN NEW SHAYARI PAGE
// ==========================================

function openShayariPage() {

    const page = document.getElementById("shayari-page");
    const box = document.getElementById("shayari-page-box");
    const finalMessage = document.querySelector(".enjoy-day-message");

    if (!page || !box || !finalMessage) {
        console.error("Shayari elements missing");
        return;
    }

    showScreen("shayari-page");

    page.scrollTop = 0;

    box.classList.remove("show");

    finalMessage.style.animation = "none";
    finalMessage.style.opacity = "0";

    box.querySelectorAll(".shayari-page-line").forEach(line => {
        line.style.animation = "";
        line.style.opacity = "";
    });

    void box.offsetWidth;

    setTimeout(() => {
        box.classList.add("show");

        finalMessage.style.animation =
            "enjoyReveal 2s ease 11s forwards";

    }, 300);
}

    



// ==========================================
// END OF SCRIPT
// ==========================================

// ==========================================
// BACKGROUND MUSIC
// ==========================================

// ==========================================
// BACKGROUND MUSIC
// ==========================================

const birthdayMusic = document.getElementById("birthday-music");
const musicButton = document.getElementById("music-toggle");

let musicStarted = false;

function startBirthdayMusic() {

    if (!birthdayMusic) {
        console.error("Audio element not found!");
        return;
    }

    if (musicStarted) return;

    birthdayMusic.volume = 0.35;

    birthdayMusic.play()
        .then(() => {

            musicStarted = true;

            musicButton.textContent = "🔊 Pause Music";
            musicButton.classList.add("music-playing");

        })
        .catch(error => {

            console.error("Music playback failed:", error);

        });
}


function toggleMusic() {

    if (!birthdayMusic) return;

    if (birthdayMusic.paused) {

        birthdayMusic.play()
            .then(() => {

                musicStarted = true;

                musicButton.textContent = "🔊 Pause Music";
                musicButton.classList.add("music-playing");

            })
            .catch(error => {

                console.error("Music playback failed:", error);

            });

    } else {

        birthdayMusic.pause();

        musicButton.textContent = "🎵 Play Music";
        musicButton.classList.remove("music-playing");

    }
}