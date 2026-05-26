

let track = document.querySelector(".slide-track");
let cards = document.querySelectorAll(".card");

let index = 0;
let cardWidth = cards[0].offsetWidth + 40; // 40 gap same rahega

function slide(){

index++;

if(index > cards.length - 3){
index = 0;
}

track.style.transform = "translateX(-" + (index * cardWidth) + "px)";

}

setInterval(slide,2000);

const columns = document.querySelectorAll(".column");

columns.forEach(col => {
    col.addEventListener("mouseenter", () => {

        columns.forEach(c => c.classList.remove("active"));
        col.classList.add("active");

    });
});






