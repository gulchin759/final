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

let mother_page = document.querySelector("header li:nth-child(1)");

mother_page.addEventListener("click", () => {
    window.location.href = 'index.html'
})

let mother_page_mobil = document.querySelector("#menu-ul li:nth-child(1)");

mother_page_mobil.addEventListener("click", () => {
    window.location.href = 'index.html'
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




let animals = document.querySelector(".animals");

let favContainer = document.createElement("div");
favContainer.className = 'favContainer';

let alertt = document.createElement("div");
alertt.className = 'alert';

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function showFavorites() {
    favContainer.innerHTML = "";

    if (favorites.length === 0) {
        alertt.innerText = "Sevimli heyvan yoxdur.";
        document.body.append(alertt);
        return;
    } else {
        if (alertt.parentNode) alertt.remove();
    }

    favorites.forEach((animal, index) => {
        let block = document.createElement("div");
        block.className = "block";

        let img = document.createElement("img");
        img.className = "animal";
        img.src = animal.image;

        let name = document.createElement("p");
        name.innerText = animal.name;

        let heart = document.createElement("i");
        heart.className = "fa-solid fa-heart";

       
        heart.style.color = "red";

        heart.addEventListener("click", () => {
            favorites.splice(index, 1);
            localStorage.setItem("favorites", JSON.stringify(favorites));
            showFavorites();
        });

        block.append(img, name, heart);
        favContainer.append(block);
    });

    animals.append(favContainer);
}


showFavorites();



let about = document.querySelector("header li:nth-child(4)");

about.addEventListener("click", () => {
    window.location.href = 'about.html'
})


let about_mobile = document.querySelector("#menu-ul li:nth-child(4)");

about_mobile.addEventListener("click", () => {
    window.location.href = "about.html";
});


let map = document.querySelector("header li:nth-child(3)");

map.addEventListener("click", () => {
    window.location.href = 'map.html'
})


let map_mobile = document.querySelector("#menu-ul li:nth-child(3)");

map_mobile.addEventListener("click", () => {
    window.location.href = "map.html";
});



