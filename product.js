// ==========================
// Product Gallery
// ==========================

const mainImage = document.getElementById("mainImage");

const thumbs = document.querySelectorAll(".thumb");

let current = 0;


// ==========================
// Change Main Image
// ==========================

function changeImage(img){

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



productLeft.addEventListener("click",()=>{

    current--;

    if(current < 0){

        current = thumbs.length - 1;

    }

    changeImage(thumbs[current]);

});



productRight.addEventListener("click",()=>{

    current++;

    if(current >= thumbs.length){

        current = 0;

    }

    changeImage(thumbs[current]);

});




// ==========================
// Color Modal
// ==========================

const colorModal = document.getElementById("colorModal");
const colorImage = document.getElementById("colorImage");
const colorTitle = document.getElementById("colorTitle");

const colorItems = [...document.querySelectorAll(".color-list img")];

let colorIndex = 0;


// Open Color Modal

function openColor(src, title){

    colorIndex = colorItems.findIndex(img => img.src === src);

    if(colorIndex === -1) return;

    showColor();

    colorModal.style.display = "flex";

}


// Show Color Image

function showColor(){

    colorImage.src = colorItems[colorIndex].src;

    colorTitle.innerText = colorItems[colorIndex].title;

}


// Previous / Next Color

function changeColor(direction, e){

    e.stopPropagation();

    colorIndex += direction;

    if(colorIndex >= colorItems.length){
        colorIndex = 0;
    }

    if(colorIndex < 0){
        colorIndex = colorItems.length - 1;
    }

    showColor();

}


// Close Color Modal

function closeColor(){

    colorModal.style.display = "none";

}


// Keyboard Control

document.addEventListener("keydown", function(e){

    if(colorModal.style.display !== "flex") return;

    if(e.key === "Escape"){
        closeColor();
    }

    if(e.key === "ArrowLeft"){
        changeColor(-1, e);
    }

    if(e.key === "ArrowRight"){
        changeColor(1, e);
    }

});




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



// เปิด Lightbox เมื่อคลิกภาพใหญ่

mainImage.addEventListener("click",()=>{


    lightboxImages = [...thumbs].map(img => img.src);


    lightboxIndex = current;


    lightboxImage.src = lightboxImages[lightboxIndex];


    lightbox.classList.add("show");


});



// แสดงรูปใน Lightbox

function showLightbox(){

    lightboxImage.src = lightboxImages[lightboxIndex];

}



// Lightbox Previous

lightboxLeft.addEventListener("click",(e)=>{

    e.stopPropagation();


    lightboxIndex--;


    if(lightboxIndex < 0){

        lightboxIndex = lightboxImages.length - 1;

    }


    showLightbox();

});



// Lightbox Next

lightboxRight.addEventListener("click",(e)=>{

    e.stopPropagation();


    lightboxIndex++;


    if(lightboxIndex >= lightboxImages.length){

        lightboxIndex = 0;

    }


    showLightbox();

});



// Close button

closeLightbox.addEventListener("click",()=>{

    lightbox.classList.remove("show");

});



// Click outside image

lightbox.addEventListener("click",(e)=>{


    if(e.target === lightbox){

        lightbox.classList.remove("show");

    }

});



// Keyboard control

document.addEventListener("keydown",(e)=>{


    if(!lightbox.classList.contains("show")) return;



    if(e.key === "Escape"){

        lightbox.classList.remove("show");

    }



    if(e.key === "ArrowLeft"){

        lightboxLeft.click();

    }



    if(e.key === "ArrowRight"){

        lightboxRight.click();

    }


});


// ==========================
// Past Events Gallery Lightbox
// ==========================

const eventImages = [...document.querySelectorAll(".event-gallery img")];

let currentEventImage = 0;

function openEventLightbox(image) {

    currentEventImage = eventImages.indexOf(image);

    if (currentEventImage === -1) return;

    showEventImage();

    document.getElementById("eventLightbox").style.display = "flex";
}

function showEventImage() {

    const lightboxImage = document.getElementById("eventLightboxImage");

    lightboxImage.src = eventImages[currentEventImage].src;
    lightboxImage.alt = eventImages[currentEventImage].alt;
}

function changeEventImage(direction, e) {

    e.stopPropagation();

    currentEventImage += direction;

    if (currentEventImage >= eventImages.length) {
        currentEventImage = 0;
    }

    if (currentEventImage < 0) {
        currentEventImage = eventImages.length - 1;
    }

    showEventImage();
}

function closeEventLightbox(e) {

    if (e) e.stopPropagation();

    document.getElementById("eventLightbox").style.display = "none";
    document.getElementById("eventLightboxImage").src = "";
}

