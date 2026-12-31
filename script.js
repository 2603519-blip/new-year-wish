
/* SCREEN NAVIGATION */

function nextScreen(number) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("screen" + number)
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (number === 6) {
        fireworks();
    }
}


/* NEW YEAR COUNTDOWN */

const newYear = new Date(2027, 0, 1, 0, 0, 0).getTime();

function updateCountdown() {

    const now = new Date().getTime();
    let difference = newYear - now;

    if (difference <= 0) {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* GIFT BOX */

function openGift() {

    document.getElementById("gift").innerText = "💝";

    document.getElementById("giftMessage").innerHTML =
        "My biggest gift is having you in my life. I love you, Falak! ❤️";

    document.getElementById("letterButton")
        .classList.remove("hidden");
}


/* BACKGROUND MUSIC */

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

music.volume = 0.7;

musicBtn.addEventListener("click", async function () {

    if (music.paused) {

        try {
            await music.play();

            musicBtn.innerText = "♫ Pause Music";

        } catch (error) {

            console.error("Music error:", error);

            alert("Music could not play. Please check your music.mp3 file.");

        }

    } else {

        music.pause();

        musicBtn.innerText = "♫ Play Music";

    }

});

music.addEventListener("ended", function () {
    musicBtn.innerText = "♫ Play Music";
});

music.addEventListener("error", function () {
    console.error("Audio file could not be loaded:", music.error);
});


/* FLOATING HEARTS */

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "♥";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.color = "#d32f50";
    heart.style.fontSize = "20px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "0";

    document.body.appendChild(heart);

    heart.animate([
        {
            transform: "translateY(0)",
            opacity: 0.8
        },
        {
            transform: "translateY(-100vh)",
            opacity: 0
        }
    ], {
        duration: 8000,
        easing: "linear"
    });

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 700);


/* FIREWORKS */

function fireworks() {

    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];

    for (let i = 0; i < 150; i++) {

        particles.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,

            size: Math.random() * 4 + 1,

            speedX: (Math.random() - 0.5) * 8,
            speedY: (Math.random() - 0.5) * 8,

            color: Math.random() > 0.5
                ? "#e8c477"
                : "#d32f50"

        });

    }

    let frame = 0;

    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {

            particle.x += particle.speedX;
            particle.y += particle.speedY;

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

        });

        frame++;

        if (frame < 100) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

    }

    animate();

}
