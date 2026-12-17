// FLOATING HEARTS

const heartsLayer = document.querySelector(".hearts-layer");

function createHeart() {

    if (!heartsLayer) return;

    const heart = document.createElement("span");

    heart.className = "heart";

    heart.textContent =
        Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (10 + Math.random() * 17) + "px";

    const duration = 7 + Math.random() * 7;

    heart.style.animationDuration = duration + "s";

    heartsLayer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);

}

setInterval(createHeart, 850);


// SCROLL REVEAL ANIMATION

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealItems.forEach(item => {
        observer.observe(item);
    });

} else {

    revealItems.forEach(item => {
        item.classList.add("visible");
    });

}


// BACKGROUND MUSIC

const music = document.getElementById("bgMusic");

const musicToggle = document.getElementById("musicToggle");

if (music && musicToggle) {

    musicToggle.addEventListener("click", async () => {

        try {

            if (music.paused) {

                await music.play();

                musicToggle.innerHTML =
                    '♫ <span>Pause music</span>';

            } else {

                music.pause();

                musicToggle.innerHTML =
                    '♫ <span>Play music</span>';

            }

        } catch (error) {

            musicToggle.innerHTML =
                '♫ <span>Add music.mp3</span>';

        }

    });

}