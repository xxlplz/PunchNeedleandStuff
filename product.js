
// ==========================
// Product Gallery
// ==========================

const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumb");

let current = 0;


// ==========================
// Change Main Image
// ==========================

function changeImage(img) {

    if (!mainImage) return;

    mainImage.src = img.src;

    thumbs.forEach(t => {
        t.classList.remove("active");
    });

    img.classList.add("active");

    current = [...thumbs].indexOf(img);
}


// ==========================
// Product Gallery Arrows
// ==========================

const productLeft = document.querySelector(".product-gallery .left");
const productRight = document.querySelector(".product-gallery .right");

if (productLeft && thumbs.length > 0) {

    productLeft.addEventListener("click", () => {

        current--;

        if (current < 0) {
            current = thumbs.length - 1;
        }

        changeImage(thumbs[current]);

    });

}

if (productRight && thumbs.length > 0) {

    productRight.addEventListener("click", () => {

        current++;

        if (current >= thumbs.length) {
            current = 0;
        }

        changeImage(thumbs[current]);

    });

}


// ==========================
// Color Modal
// ==========================

const colorModal = document.getElementById("colorModal");
const colorImage = document.getElementById("colorImage");
const colorTitle = document.getElementById("colorTitle");

const colorItems = [...document.querySelectorAll(".color-list img")];

let colorIndex = 0;


function openColor(src, title) {

    if (!colorModal || !colorImage || !colorTitle) return;

    colorIndex = colorItems.findIndex(img => img.src === src);

    if (colorIndex === -1) return;

    showColor();

    colorModal.style.display = "flex";

}


function showColor() {

    if (!colorImage || !colorTitle || !colorItems.length) return;

    colorImage.src = colorItems[colorIndex].src;
    colorTitle.innerText = colorItems[colorIndex].title;

}


function changeColor(direction, e) {

    if (e) e.stopPropagation();

    if (!colorItems.length) return;

    colorIndex += direction;

    if (colorIndex >= colorItems.length) {
        colorIndex = 0;
    }

    if (colorIndex < 0) {
        colorIndex = colorItems.length - 1;
    }

    showColor();

}


function closeColor() {

    if (colorModal) {
        colorModal.style.display = "none";
    }

}


// ==========================
// Product Lightbox
// ==========================

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");

const closeLightbox = document.querySelector(".lightbox-close");
const lightboxLeft = document.querySelector(".lightbox .left");
const lightboxRight = document.querySelector(".lightbox .right");

let lightboxImages = [];
let lightboxIndex = 0;


function showLightbox() {

    if (!lightboxImage || !lightboxImages.length) return;

    lightboxImage.src = lightboxImages[lightboxIndex];

}


// เปิด Lightbox เมื่อคลิกภาพหลัก

if (mainImage && lightbox && lightboxImage) {

    mainImage.addEventListener("click", () => {

        lightboxImages = thumbs.length
            ? [...thumbs].map(img => img.src)
            : [mainImage.src];

        lightboxIndex = current;

        showLightbox();

        lightbox.classList.add("show");

    });

}


// Previous

if (lightboxLeft) {

    lightboxLeft.addEventListener("click", (e) => {

        e.stopPropagation();

        if (!lightboxImages.length) return;

        lightboxIndex--;

        if (lightboxIndex < 0) {
            lightboxIndex = lightboxImages.length - 1;
        }

        showLightbox();

    });

}


// Next

if (lightboxRight) {

    lightboxRight.addEventListener("click", (e) => {

        e.stopPropagation();

        if (!lightboxImages.length) return;

        lightboxIndex++;

        if (lightboxIndex >= lightboxImages.length) {
            lightboxIndex = 0;
        }

        showLightbox();

    });

}


// Close button

if (closeLightbox && lightbox) {

    closeLightbox.addEventListener("click", () => {
        lightbox.classList.remove("show");
    });

}


// Click outside image

if (lightbox) {

    lightbox.addEventListener("click", (e) => {

        if (e.target === lightbox) {
            lightbox.classList.remove("show");
        }

    });

}


// ==========================
// Keyboard Control
// ==========================

document.addEventListener("keydown", (e) => {

    if (colorModal && colorModal.style.display === "flex") {

        if (e.key === "Escape") {
            closeColor();
        }

        if (e.key === "ArrowLeft") {
            changeColor(-1, e);
        }

        if (e.key === "ArrowRight") {
            changeColor(1, e);
        }

        return;
    }


    if (lightbox && lightbox.classList.contains("show")) {

        if (e.key === "Escape") {
            lightbox.classList.remove("show");
        }

        if (e.key === "ArrowLeft" && lightboxLeft) {
            lightboxLeft.click();
        }

        if (e.key === "ArrowRight" && lightboxRight) {
            lightboxRight.click();
        }

    }

});


// ==========================
// Past Events Gallery Lightbox
// ==========================

const eventImages = [
    ...document.querySelectorAll(".event-gallery img")
];

const eventLightbox = document.getElementById("eventLightbox");
const eventLightboxImage = document.getElementById("eventLightboxImage");

let currentEventImage = 0;


// Open Event Lightbox

function openEventLightbox(image) {

    if (!eventLightbox || !eventLightboxImage) return;

    currentEventImage = eventImages.indexOf(image);

    if (currentEventImage === -1) return;

    showEventImage();

    eventLightbox.style.display = "flex";

}


// Show Event Image

function showEventImage() {

    if (!eventLightboxImage || !eventImages.length) return;

    eventLightboxImage.src = eventImages[currentEventImage].src;

    eventLightboxImage.alt = eventImages[currentEventImage].alt;

}


// Previous / Next

function changeEventImage(direction, e) {

    if (e) e.stopPropagation();

    if (!eventImages.length) return;

    currentEventImage += direction;

    if (currentEventImage >= eventImages.length) {
        currentEventImage = 0;
    }

    if (currentEventImage < 0) {
        currentEventImage = eventImages.length - 1;
    }

    showEventImage();

}


// Close Event Lightbox

function closeEventLightbox(e) {

    if (e) e.stopPropagation();

    if (!eventLightbox) return;

    eventLightbox.style.display = "none";

    if (eventLightboxImage) {
        eventLightboxImage.src = "";
    }

}
