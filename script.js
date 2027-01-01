
// =====================================
// NEW YEAR SURPRISE WEBSITE
// JavaScript functionality
// =====================================


// 1. Get all HTML elements

const welcomeScreen = document.getElementById("welcomeScreen");
const giftScreen = document.getElementById("giftScreen");
const celebrationScreen = document.getElementById("celebrationScreen");

const openBtn = document.getElementById("openBtn");
const revealBtn = document.getElementById("revealBtn");

const giftBox = document.getElementById("giftBox");


// 2. First button: Open the surprise

openBtn.addEventListener("click", function () {

    welcomeScreen.classList.add("hidden");

    giftScreen.classList.remove("hidden");

});


// 3. Second button: Unwrap the gift


revealBtn.addEventListener("click", function () {

    giftBox.classList.add("gift-opening");

    revealBtn.disabled = true;
    revealBtn.innerText = "Surprise incoming... 💗";
const friendName = document.getElementById("friendInput").value.trim();

document.getElementById("personalMessage").innerText =
    friendName
        ? `Dear ${friendName}, may 2027 bring you endless happiness! 💗`
        : "Wishing you a beautiful and happy 2027! 💗";

    setTimeout(function () {

        giftScreen.classList.add("hidden");
        celebrationScreen.classList.remove("hidden");

        startCountdown();

    }, 1200);

});


// Countdown function

function startCountdown() {

    const countdown = document.getElementById("countdown");

    const celebrationContent = document.querySelector(
        ".celebration-content"
    );

    let number = 3;

    countdown.style.display = "block";
    countdown.innerText = number;

    const timer = setInterval(function () {

        number--;

        if (number > 0) {

            countdown.innerText = number;

        } else {

            clearInterval(timer);

            countdown.style.display = "none";

            celebrationContent.classList.add("show");
    const friendName = document.getElementById("friendInput").value.trim();
typeLetter(friendName);
            startFireworks();

            launchPoppers();

        }

    }, 1000);

}

// Party popper function

function launchPoppers() {

    const emojis = ["🎉", "🎊", "💖", "✨", "🥳", "🎈"];

    for (let i = 0; i < 45; i++) {

        const popper = document.createElement("span");

        popper.classList.add("popper");

        popper.innerText =
            emojis[Math.floor(Math.random() * emojis.length)];

        popper.style.setProperty(
            "--x",
            (Math.random() - 0.5) * window.innerWidth * 1.5 + "px"
        );

        popper.style.setProperty(
            "--y",
            (Math.random() - 0.5) * window.innerHeight * 1.5 + "px"
        );

        document.body.appendChild(popper);

        setTimeout(function () {
            popper.remove();
        }, 2000);

    }

}



// 4. Fireworks animation

function startFireworks() {

    const canvas = document.getElementById("fireworksCanvas");

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    const colors = [
        "#ff4fa3",
        "#ffe66d",
        "#b46bff",
        "#ffffff",
        "#55e6ff",
        "#ff8cba"
    ];


    // Create a firework burst

    function createFirework(x, y) {

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        for (let i = 0; i < 70; i++) {

            const angle = Math.random() * Math.PI * 2;

            const speed = Math.random() * 5 + 2;

            particles.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,

                alpha: 1,

                color: color,

                size: Math.random() * 3 + 1

            });

        }

    }


    // Animation loop

    function animateFireworks() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(function (particle, index) {

            particle.x += particle.vx;

            particle.y += particle.vy;

            particle.vy += 0.035;

            particle.alpha -= 0.012;

            ctx.globalAlpha = Math.max(0, particle.alpha);

            ctx.fillStyle = particle.color;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();


            if (particle.alpha <= 0) {

                particles.splice(index, 1);

            }

        });

        ctx.globalAlpha = 1;

        requestAnimationFrame(animateFireworks);

    }


    // Launch fireworks repeatedly

    setInterval(function () {

        const x = Math.random() * canvas.width;

        const y = Math.random() * canvas.height * 0.6;

        createFirework(x, y);

    }, 450);


    animateFireworks();

}


// 5. Adjust canvas when screen size changes

window.addEventListener("resize", function () {

    const canvas = document.getElementById("fireworksCanvas");

    if (canvas) {

        canvas.width = window.innerWidth;

        canvas.height = window.innerHeight;

    }

});
function typeLetter(name) {
    const message = name
        ? `Dear ${name}, 💗\n\nA new year means new hopes, new memories and beautiful opportunities. I hope 2027 brings you endless smiles, success, love and everything your heart wishes for. Never stop believing in yourself. Keep shining! ✨\n\nHappy New Year! 🥳`
        : `Dear Friend, 💗\n\nA new year means new hopes, new memories and beautiful opportunities. I hope 2027 brings you endless smiles, success, love and everything your heart wishes for. Never stop believing in yourself. Keep shining! ✨\n\nHappy New Year! 🥳`;

    const letterElement = document.getElementById("letterText");
    let index = 0;

    letterElement.innerHTML = "";

    function type() {
        if (index < message.length) {
            letterElement.innerHTML += message[index] === "\n" ? "<br>" : message[index];
            index++;
            setTimeout(type, 45);
        }
    }

    type();
}
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async function () {
    if (bgMusic.paused) {
        try {
            await bgMusic.play();
            musicBtn.innerText = "🎶 Pause Music";
        } catch (error) {
            console.error("Music error:", error);
            alert("Music could not play. Please check your music.mp3 file.");
        }
    } else {
        bgMusic.pause();
        musicBtn.innerText = "🎵 Play Music";
    }
});