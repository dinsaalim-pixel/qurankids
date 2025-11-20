console.log("script.js loaded");
// LOAD AUDIO
const clickSound = new Audio("assets/audio/click.wav");
const correctSound = new Audio("assets/audio/correct.wav");
const wrongSound = new Audio("assets/audio/wrong.wav");
const popSound = new Audio("assets/audio/pop.wav");

// NAVIGASI ANTAR SECTION
function showSection(section) {
    const sections = ['home', 'hijaiyah', 'games', 'quiz', 'tajwid', 'parent'];
    sections.forEach(s => {
        const el = document.getElementById(s + "Section");
        if (el) el.classList.add("hidden");
    });

    const target = document.getElementById(section + "Section");
    if (target) target.classList.remove("hidden");
}

function playClick() {
    clickSound.currentTime = 0;  // biar cepat replay tanpa delay
    clickSound.play();
}


// AUDIO (sementara pakai alert)
function playSound(letter) {
    alert("Suara: " + letter);
}



// GAME 1: COCOKKAN HURUF
function playRandomSound() {
    const letters = ['ا', 'ب', 'ت', 'ث'];
    const random = letters[Math.floor(Math.random() * letters.length)];

    playSound(random);

    document.getElementById("letterOptions").innerHTML =
        letters.map(l => 
            `<button onclick="checkMatch('${l}', '${random}')" 
            class="game-button bg-purple-200 p-4 rounded-lg">${l}</button>`
        ).join('');
}

function checkMatch(selected, correct) {
    if (selected === correct) {
        alert("Benar!");
    } else {
        alert("Salah, coba lagi!");
    }
}



// QUIZ
let currentScore = 0;

function checkAnswer(jawaban) {
    if (jawaban === "ب") {
        currentScore += 10;
        document.getElementById("scoreValue").textContent = currentScore;
        document.getElementById("score").classList.remove("hidden");
    }
}



// PARENT SECTION LOGIN
document.addEventListener("DOMContentLoaded", () => {
    const parentBtn = document.getElementById("parentBtn");
    if (parentBtn) {
        parentBtn.addEventListener("click", () => {
            const pass = prompt("Masukkan kode orang tua: 1234");
            if (pass === "1234") {
                showSection("parent");
            } else {
                alert("Kode salah!");
            }
        });
    }
});
