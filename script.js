
const snow = document.getElementById("snow");

// Make snowflakes
for (let i = 0; i < 75; i++) {

    let flake = document.createElement("div");

    flake.className = "flake";
    flake.innerHTML = "❄";

    flake.style.left = Math.random() * 100 + "%";

    flake.style.fontSize =
        Math.random() * 12 + 8 + "px";

    flake.style.animationDuration =
        Math.random() * 4 + 3 + "s";

    flake.style.animationDelay =
        Math.random() * 5 + "s";

    snow.appendChild(flake);
}


function openGift() {
    const gift = document.querySelector(".gift");

    gift.classList.toggle("open");
}
