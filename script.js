
document.addEventListener("DOMContentLoaded", function () {

    const envelope = document.getElementById("envelope");
    const cover = document.getElementById("cover");
    const invitation = document.getElementById("invitation");
    const openBtn = document.getElementById("openBtn");
    const replayBtn = document.getElementById("replayBtn");
    const flowerLayer = document.getElementById("flowerLayer");

    let isOpening = false;
    let flowerTimer = [];

    const flowers = [
        "🌸", "🌹", "🌺", "🌷",
        "💮", "✿", "❀", "🌼"
    ];

    // CREATE FLOWER
    function createFlower() {

        const flower = document.createElement("span");

        flower.className = "falling-flower";

        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left = Math.random() * 100 + "vw";

        flower.style.fontSize =
            (15 + Math.random() * 20) + "px";

        const duration = 4 + Math.random() * 4;

        flower.style.animationDuration = duration + "s";

        flower.style.setProperty(
            "--drift",
            (Math.random() * 120 - 60) + "px"
        );

        flowerLayer.appendChild(flower);

        setTimeout(() => flower.remove(), duration * 1000);
    }

    // FLOWER SHOWER
    function flowerShower(count = 50) {

        for (let i = 0; i < count; i++) {

            const timer = setTimeout(() => {
                createFlower();
            }, i * 100);

            flowerTimer.push(timer);
        }
    }

    // OPEN INVITATION
    function openInvitation() {

        if (isOpening) return;

        isOpening = true;

        openBtn.disabled = true;
        openBtn.textContent = "Opening Your Invitation... ♥";

        envelope.classList.add("open");

        setTimeout(() => {
            envelope.classList.add("letter-out");
        }, 1000);

        setTimeout(() => {

            cover.style.display = "none";

            invitation.classList.add("show");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            flowerShower(70);

        }, 3000);
    }

    openBtn.addEventListener("click", openInvitation);

    // REPLAY CELEBRATION
    replayBtn.addEventListener("click", function () {

        flowerShower(70);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
