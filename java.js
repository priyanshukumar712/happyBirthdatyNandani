// =======================================
// NANDANI BIRTHDAY WEBSITE
// COMPLETE JAVASCRIPT
// =======================================


// 1. OPENING SCREEN

function openWebsite() {

    const intro = document.getElementById("introScreen");

    intro.classList.add("hide");

    document.body.style.overflow = "auto";

    setTimeout(() => {
        intro.style.display = "none";
    }, 1000);

    createConfetti();

}


// 2. BIRTHDAY COUNTDOWN

function updateCountdown() {

    const birthday = new Date("December 22, 2026 00:00:00").getTime();

    const now = Date.now();

    const distance = birthday - now;

    if (distance <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        document.querySelector(".countdown-note").innerText =
            "Today is your special day! Happy Birthday Nandani! 🎂";

        return;

    }

    document.getElementById("days").innerText =
        Math.floor(distance / 86400000);

    document.getElementById("hours").innerText =
        Math.floor((distance / 3600000) % 24);

    document.getElementById("minutes").innerText =
        Math.floor((distance / 60000) % 60);

    document.getElementById("seconds").innerText =
        Math.floor((distance / 1000) % 60);

}

updateCountdown();

setInterval(updateCountdown, 1000);


// 3. SMOOTH SCROLL

function scrollToSection(id) {

    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });

}


// 4. CAKE CANDLE

let candleBlown = false;

function blowCandle() {

    const flame = document.getElementById("flame");

    const message = document.getElementById("cake-message");

    if (!candleBlown) {

        flame.style.display = "none";

        message.innerHTML =
            "Your wish is on its way to come true! ✨";

        candleBlown = true;

        createConfetti();

    } else {

        message.innerHTML =
            "Your birthday wish is already on its way! 🎂";

    }

}


// 5. PHOTO LIGHTBOX

const galleryPhotos = document.querySelectorAll(".photo-box img");

let currentPhoto = 0;

galleryPhotos.forEach((photo, index) => {

    photo.addEventListener("click", () => {

        currentPhoto = index;

        showPhoto();

        document.getElementById("lightbox").classList.add("active");

    });

});

function showPhoto() {

    document.getElementById("lightboxImage").src =
        galleryPhotos[currentPhoto].src;

}

function closeLightbox() {

    document.getElementById("lightbox").classList.remove("active");

}

function changePhoto(direction) {

    currentPhoto += direction;

    if (currentPhoto >= galleryPhotos.length) {
        currentPhoto = 0;
    }

    if (currentPhoto < 0) {
        currentPhoto = galleryPhotos.length - 1;
    }

    showPhoto();

}

document.addEventListener("keydown", function(event) {

    const lightbox = document.getElementById("lightbox");

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();

    if (event.key === "ArrowRight") changePhoto(1);

    if (event.key === "ArrowLeft") changePhoto(-1);

});

document.getElementById("lightbox").addEventListener("click", function(event) {

    if (event.target === this) {
        closeLightbox();
    }

});




// 7. FLOATING BALLOONS

function createBalloons() {

    const container = document.getElementById("balloons");

    const balloonEmojis = ["🎈", "🎈", "🎈", "🎀"];

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.innerText =
        balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];

    balloon.style.left = Math.random() * 100 + "vw";

    balloon.style.animationDuration =
        (Math.random() * 5 + 7) + "s";

    container.appendChild(balloon);

    setTimeout(() => balloon.remove(), 13000);

}

setInterval(createBalloons, 1800);


// 8. FLOATING STARS

function createStars() {

    const container = document.getElementById("stars");

    for (let i = 0; i < 55; i++) {

        const star = document.createElement("span");

        star.innerText = "✦";

        star.style.position = "absolute";

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        star.style.color = "#d8b4fe";

        star.style.opacity = Math.random() * 0.6 + 0.2;

        star.style.fontSize =
            (Math.random() * 12 + 5) + "px";

        star.style.animation =
            `pulse ${Math.random() * 3 + 2}s infinite`;

        container.appendChild(star);

    }

}

createStars();


// 9. BIRTHDAY LETTER

let letterOpened = false;

function openLetter() {

    const letter = document.getElementById("letterContent");

    const hint = document.getElementById("letterHint");

    if (!letterOpened) {

        letter.classList.add("show");

        hint.innerText = "Your special letter is open 💌";

        letterOpened = true;

    } else {

        letter.classList.toggle("show");

    }

}


// 10. GIFT BOX SURPRISE

let giftOpened = false;

function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    document.getElementById("giftBox").classList.add("open");

    document.getElementById("giftMessage").classList.add("show");

    document.getElementById("giftHint").innerText =
        "Your little surprise is here! 🎉";

    createConfetti();

}


// 11. CONFETTI

function createConfetti() {

    const emojis = ["🎉", "🎊", "✨", "🎈", "💜", "🌸"];

    for (let i = 0; i < 45; i++) {

        const item = document.createElement("div");

        item.innerText =
            emojis[Math.floor(Math.random() * emojis.length)];

        item.style.position = "fixed";

        item.style.left = Math.random() * 100 + "vw";

        item.style.top = "-30px";

        item.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        item.style.zIndex = "25000";

        item.style.pointerEvents = "none";

        item.style.transition =
            "transform 3s linear, opacity 3s linear";

        document.body.appendChild(item);

        setTimeout(() => {

            item.style.transform =
                `translateY(${window.innerHeight + 100}px) rotate(720deg)`;

            item.style.opacity = "0";

        }, 50);

        setTimeout(() => item.remove(), 3200);

    }

}


// 12. FIREWORKS

let fireworksRunning = false;

function startFireworks() {

    if (fireworksRunning) return;

    fireworksRunning = true;

    const canvas = document.getElementById("fireworksCanvas");

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

    canvas.style.display = "block";

    document.getElementById("fireworksMessage").classList.add("show");

    const particles = [];

    const colors = [
        "#ff66cc",
        "#c084fc",
        "#facc15",
        "#60a5fa",
        "#ffffff",
        "#fb7185"
    ];

    function createExplosion(x, y) {

        for (let i = 0; i < 65; i++) {

            const angle = Math.random() * Math.PI * 2;

            const speed = Math.random() * 5 + 2;

            particles.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,

                vy: Math.sin(angle) * speed,

                life: 90,

                color: colors[
                    Math.floor(Math.random() * colors.length)
                ]

            });

        }

    }

    let explosions = 0;

    const explosionTimer = setInterval(() => {

        createExplosion(
            Math.random() * canvas.width,
            Math.random() * canvas.height * 0.65
        );

        explosions++;

        if (explosions >= 8) {
            clearInterval(explosionTimer);
        }

    }, 500);


    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle, index) => {

            particle.x += particle.vx;

            particle.y += particle.vy;

            particle.vy += 0.04;

            particle.life--;

            ctx.globalAlpha = particle.life / 90;

            ctx.fillStyle = particle.color;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                3,
                0,
                Math.PI * 2
            );

            ctx.fill();

            if (particle.life <= 0) {
                particles.splice(index, 1);
            }

        });

        ctx.globalAlpha = 1;

        if (fireworksRunning) {
            requestAnimationFrame(animate);
        }

    }

    animate();

    setTimeout(() => {

        fireworksRunning = false;

        canvas.style.display = "none";

        ctx.clearRect(0, 0, canvas.width, canvas.height);

    }, 8000);

}


// 13. INITIAL PAGE SETTINGS

window.addEventListener("load", function() {

    document.body.style.overflow = "hidden";

    console.log("Birthday Website Loaded Successfully!");

});