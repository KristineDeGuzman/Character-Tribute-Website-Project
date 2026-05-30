// ============================
// DARK / LIGHT MODE TOGGLE
// ============================

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.onclick = function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        darkModeBtn.innerHTML = "☀️";
    } else {
        darkModeBtn.innerHTML = "🌙";
    }
};

// ============================
// MUSIC TOGGLE
// ============================

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
let musicPlaying = false;

musicBtn.onclick = function () {
    if (musicPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = "🎵";
        musicPlaying = false;
    } else {
        bgMusic.volume = 0.4;
        bgMusic.play();
        musicBtn.innerHTML = "🔊";
        musicPlaying = true;
    }
};

// ============================
// TYPING ANIMATION
// ============================

const typingText = document.querySelector(".typing-text");

const textArray = [
    "Leader of the Kingdom of Science",
    "Asawa ni Kristine Grace S. De Guzman",
    "Rebuilding the Future From Zero",
    "Science Will Save Humanity",
    "Reviving the World Through Science"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect() {
    if (charIndex < textArray[textIndex].length) {
        typingText.textContent += textArray[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 80);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingText.textContent = textArray[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 40);
    } else {
        textIndex = (textIndex + 1) % textArray.length;
        setTimeout(typeEffect, 300);
    }
}

typeEffect();

// ============================
// SCROLL REVEAL ANIMATION
// ============================

function reveal() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(function (el) {
        const revealTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal(); 

// ============================
// CLICK SPARK EFFECT
// ============================

document.addEventListener("click", function (e) {
    const spark = document.createElement("div");
    spark.classList.add("spark");
    spark.style.left = e.clientX + "px";
    spark.style.top = e.clientY + "px";

    document.body.appendChild(spark);

    setTimeout(function () {
        spark.remove();
    }, 400);
});