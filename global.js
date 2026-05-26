const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.onclick = function(){
    navbar.classList.toggle("active");
}

//  top button


const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

if(window.scrollY > 300){
    topBtn.classList.add("show");
}else{
    topBtn.classList.remove("show");
}

});

topBtn.addEventListener("click", () => {

window.scrollTo({
    top:0,
    behavior:"smooth"
});

});

// loader

window.addEventListener("load", function(){

    setTimeout(function(){

        document.getElementById("loader").style.display = "none";

    }, 1000); 

});

