
console.log("works.js 成功載入！");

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

// 3D Modeling 的作品圖片
const galleries = {
    "3d": [
        "img/3D01.jpg",
        "img/3D02.jpg"
    ],

    // Digital Painting
    "painting": [
        "img/painting01.jpg",
        "img/painting02.jpg",
        "img/painting03.jpg"
    ],

    // Design
    "design": [
        "img/design01.jpg",
        "img/design02.jpg"
    ],

    // Hand-drawn
    "hand": [
        "img/hand01.jpg"
    ],

    // Beyond the Class
    "beyond": [
        "img/beyond01.jpg",
        "img/beyond02.jpg",
        "img/beyond03.jpg"
    ],

    // 大二 3D Modeling
    "sophomore-3d": [
        "img/3D03.jpg",
        "img/3D04.jpg",
        "img/3D05.jpg"
    ],

    // 大二 Digital Painting
    "sophomore-painting": [
        "img/painting04.jpg",
        "img/painting05.jpg",
        "img/painting06.jpg",
        "img/painting07.jpg",
        "img/painting08.jpg",
        "img/painting09.jpg",
        "img/painting10.jpg",
        "img/painting11.jpg",
        "img/painting12.jpg",
    ],

    // 大二 Design
    "sophomore-design": [
        "img/design03.jpg",
        "img/design04.jpg",
        "img/design05.jpg",
        "img/design06.jpg",
        "img/design07.jpg",
        "img/design08.jpg",
    ],

    "sophomore-hand": [
        "img/hand02.jpg",
        "img/hand03.jpg",
        "img/hand04.jpg",
        "img/hand05.jpg",
    ],

    // Beyond the Class
    "sophomore-beyond": [
        "img/beyond04.jpg",
        "img/beyond05.jpg",
        "img/beyond06.jpg",
        "img/beyond07.jpg",
        "img/beyond08.jpg",
        "img/beyond09.jpg",
        "img/beyond10.jpg"
    ],

    "sophomore-ui": [
        "img/ui01.jpg"
    ],

    // 大三 Design
    "junior-design": [
        "img/design09.jpg",
        "img/design10.jpg",
        "img/design11.jpg",
        "img/design12.jpg",
        "img/design13.jpg",
        "img/design14.jpg",
        "img/design15.jpg",
        "img/design15.jpg"
    ],

    // 大三 Digital Painting
    "junior-painting": [
        "img/painting13.jpg",
        "img/painting14.jpg",
    ],

    // Beyond the Class
    "junior-beyond": [
        "img/beyond11.jpg",
        "img/beyond12.jpg",
        "img/beyond13.jpg"
    ]

};

// 取得 Lightbox 元素
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCount = document.querySelector("#lightboxCount");

const prevButton = document.querySelector("#lightboxPrev");
const nextButton = document.querySelector("#lightboxNext");
const closeButton = document.querySelector("#lightboxClose");

// 記錄目前作品
let currentGallery = [];
let currentIndex = 0;


// 顯示作品
function showImage() {
    lightboxImage.src = currentGallery[currentIndex];

    lightboxCount.textContent =
        `${currentIndex + 1} / ${currentGallery.length}`;
}


// 點擊分類，開啟 Lightbox
document.querySelectorAll("[data-gallery]").forEach(item => {

    item.addEventListener("click", () => {
        console.log("成功觸發 Lightbox 點擊事件！");

        const galleryName = item.dataset.gallery;

        currentGallery = galleries[galleryName];
        currentIndex = 0;

        showImage();

        lightbox.classList.add("active");
    });

});


// 下一張
nextButton.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= currentGallery.length) {
        currentIndex = 0;
    }

    showImage();

});


// 上一張
prevButton.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentGallery.length - 1;
    }

    showImage();

});


// 關閉 Lightbox
function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
}

closeButton.addEventListener("click", closeLightbox);


// 點擊背景關閉
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// 鍵盤操作
document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextButton.click();
    }

    if (event.key === "ArrowLeft") {
        prevButton.click();
    }

});