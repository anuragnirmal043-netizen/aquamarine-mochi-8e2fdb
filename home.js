

let slides = document.querySelectorAll(".slide");
let indexs = 0;

function changeSlide(){

slides.forEach((slide)=>{
slide.classList.remove("active");
});

index++;

if(index >= slides.length){
index = 0;
}

slides[index].classList.add("active");

}


// date time flatpicker
 flatpickr("#bookingDate", {
            minDate: "today",
            dateFormat: "Y-m-d"
        });

flatpickr("#bookingTime", {
    enableTime: true,
    noCalendar: true,
    dateFormat: "H:i",
    time_24hr: true
});

setInterval(changeSlide, 4000);

// active box section 2nd

const boxes = document.querySelectorAll(".benefit-box");

boxes.forEach(box => {

    box.addEventListener("mouseenter", () => {

        boxes.forEach(b => b.classList.remove("active"));

        box.classList.add("active");

    });

});

// section 3rd 

document.querySelectorAll(".field").forEach(field => {

    field.addEventListener("click", () => {

        let input = field.querySelector("input,select");

        if (input) {
            input.focus();
            input.showPicker?.();
        }

    });

});



// section 5th image effect


// scroll or usme run krne ke liye 8th section ke liye

let topTrack = document.querySelector(".marquee-track");
let bottomTrack = document.querySelector(".marquee-text");

window.addEventListener("scroll", () => {

    let scroll = window.scrollY;

    topTrack.style.transform = `translateX(${-scroll * 0.3}px)`;
    bottomTrack.style.transform = `translateX(${scroll * 0.3}px)`;

});


// faq-boxs
// 
const images = document.querySelectorAll(".faq-image");
let index = 0;

setInterval(() => {

  // current active remove
  images[index].classList.remove("active");

  // next image
  index++;

  if (index >= images.length) {
    index = 0;
  }

  // next active add
  images[index].classList.add("active");

}, 1000); // 3 second


// 
const items = document.querySelectorAll(".item");

items.forEach(item => {

    const img = item.querySelector(".hover-img");

    item.addEventListener("mousemove", (e) => {

        const rect = item.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        img.style.left = x + "px";
        img.style.top = y + "px";

    });

});







