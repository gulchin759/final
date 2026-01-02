window.addEventListener("DOMContentLoaded", () => {
    let header_btn = document.querySelector("#header-btn");

    if (sessionStorage.getItem("login") === "true") {
        header_btn.style.display = "none";
    } else {

        header_btn.style.display = "block";
    }
});


let header_btn=document.querySelector("#header-btn")
header_btn.addEventListener("click",()=>{
    window.location.href='login.html'
})

let icon_menu = document.querySelector(".fa-solid.fa-list");
let menu_ul = document.querySelector("#menu-ul");

icon_menu.addEventListener("click", () => {

    if (menu_ul.style.display === 'block') {
        menu_ul.style.display = 'none';
    } else {
        menu_ul.style.display = 'block';
    }
});
let mother_page = document.querySelector("header li:nth-child(1)");

mother_page.addEventListener("click",()=>{
    window.location.href='index.html'
})

let mother_page_mobil = document.querySelector("#menu-ul li:nth-child(1)");

mother_page_mobil.addEventListener("click",()=>{
    window.location.href='index.html'
})


let fav = document.querySelector("header li:nth-child(2)");

fav.addEventListener("click", () => {
    window.location.href = 'favoriteAnimal.html'
})


let fav_mobile = document.querySelector("#menu-ul li:nth-child(2)");

fav_mobile.addEventListener("click", () => {
    window.location.href = "favoriteAnimal.html";
});
let about = document.querySelector("header li:nth-child(4)");

about.addEventListener("click", () => {
    window.location.href = 'about.html'
})


let about_mobile = document.querySelector("#menu-ul li:nth-child(4)");

about_mobile.addEventListener("click", () => {
    window.location.href = "about.html";
});





