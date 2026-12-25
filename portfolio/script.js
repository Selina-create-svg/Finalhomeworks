const clouds = document.querySelector(".clouds");

let currentY = 0;
let targetY = 0;

// 監聽頁面滾動
window.addEventListener("scroll", () => {
    targetY = window.scrollY * 0.35;
});

// 讓雲朵慢慢追上目標位置
function animateClouds() {

    currentY += (targetY - currentY) * 0.08;

    clouds.style.transform = `translateY(-${currentY}px)`;

    requestAnimationFrame(animateClouds);
}

animateClouds();

// Hamburger Menu
const menuToggle = document.querySelector("#menuToggle");
const menu = document.querySelector("#menu");

menuToggle.addEventListener("click", () => {

    menu.classList.toggle("active");

    const isOpen = menu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "關閉選單" : "開啟選單"
    );

});