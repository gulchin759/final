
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



window.addEventListener("DOMContentLoaded", () => {
    let header_btn = document.querySelector("#header-btn");

    if (sessionStorage.getItem("login") === "true") {
        header_btn.style.display = "none";
    } else {
        header_btn.style.display = "block";
    }
});




let blocks = document.querySelector('.blocks');
let favorite_animal_div = document.querySelector("#favorite-animal-div")
let favorite_count = document.querySelector('#favorite-count')
let count = 0

fetch('https://6946ad01ca6715d122f89a1c.mockapi.io/heyvanalar/data')
    .then(res => res.json())
    .then(data => {
        data.forEach(animal => {


            let block = document.createElement("div");
            block.className = "block";

            let img = document.createElement("img");
            img.className = "animal";
            img.src = animal.image;


            let animal_icon = document.createElement("i")
            animal_icon.className = 'fa-solid fa-paw'
            animal_icon.style.color = "#514849"

            let p1 = document.createElement("p");
            p1.className = "name";
            p1.innerText = animal.name;
            p1.append(animal_icon)


            let region_icon = document.createElement("i")
            region_icon.className = 'fa-solid fa-map-location-dot'
            region_icon.style.color = "#df3b4eff"


            let p2 = document.createElement("p");
            p2.className = "region";
            p2.innerText = animal.region;
            p2.append(region_icon)


            let food_icon = document.createElement("i")
            food_icon.className = 'fa-solid fa-utensils'
            food_icon.style.color = "#679ab7ff"


            let p3 = document.createElement("p");
            p3.className = "food";
            p3.innerText = animal.food;
            p3.append(food_icon)


            let star = document.createElement("i")
            star.className = 'fa-solid fa-star'
            star.style.color = "#edc61aff"

            let p4 = document.createElement("p");
            p4.className = "price";
            p4.innerText = animal.price;
            p4.append(star)

            let i = document.createElement("i");
            i.className = "fa-solid fa-heart"
            i.style.color = 'white'



            let button = document.createElement("button")
            button.className = 'animal-btn'
            button.innerText = "Yemləyin"


            let i2 = document.createElement("i");
            i2.className = 'fa-solid fa-apple-whole'
            i2.style.color = 'green'
            i2.style.fontSize = '1.4rem'
            button.append(i2)



            block.append(img, p1, p2, p3, p4, i, button);
            blocks.append(block);






            let starCount = document.querySelector("#star-count");
            let zero_star = document.querySelector(".zero_star");

            let savedStars = localStorage.getItem("starCount");
            if (savedStars) {
                starCount.innerText = savedStars;
            }



            button.addEventListener("click", function () {


              

                if (sessionStorage.getItem("login") !== "true") {
                    alert("Zəhmət olmasa əvvəlcə giriş  edin!");
                    window.location.href = "login.html"; 
                    return;
                }



                let allow = confirm("Bu heyvanı yemləmək istəyirsən?");
                if (allow) {

                    let priceText = block.querySelector(".price").innerText;
                    let price = Number(priceText);
                    let current = Number(starCount.innerText);
                    let newCount = current + price;
                    starCount.innerText = newCount;
                    localStorage.setItem("starCount", newCount);
                } else {
                    alert("Yemləmə ləğv olundu!");
                }
            });
            zero_star.addEventListener("click", function () {
                starCount.innerText = 0;
                localStorage.setItem("starCount", 0);
            });


            // fav icon

            let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
            let count = favorites.length;
            favorite_count.innerText = count;
            favorite_animal_div.style.display = count > 0 ? 'flex' : 'none';

            i.addEventListener('click', () => {
                let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

                let exists = favorites.find(item => item.name === animal.name);

                if (exists) {
                    favorites = favorites.filter(item => item.name !== animal.name);
                } else {

                    favorites.push(animal);
                }

                localStorage.setItem("favorites", JSON.stringify(favorites));

                i.style.color = exists ? "white" : "red";
                count = favorites.length;
                favorite_count.innerText = count;
                favorite_animal_div.style.display = count > 0 ? 'flex' : 'none';
            });





        })

    })



// axtaris hadise
let search = document.querySelector("#search");
let not_find = document.querySelector("#not-find");

search.addEventListener("input", () => {
    let search_value = search.value.toLowerCase();
    let found = false;

    let blocks = document.querySelectorAll(".block");

    blocks.forEach((block) => {
        let animal_name = block.querySelector('.name').textContent.toLowerCase();

        if (animal_name.includes(search_value)) {
            block.style.display = "block";
            found = true;
        } else {
            block.style.display = "none";
        }
    });
    if (!found && search_value !== "") {
        not_find.style.display = "block"
    } else
        not_find.style.display = "none";
});










let about = document.querySelector("header li:nth-child(4)");

about.addEventListener("click", () => {
    window.location.href = 'about.html'
})


let about_mobile = document.querySelector("#menu-ul li:nth-child(4)");

about_mobile.addEventListener("click", () => {
    window.location.href = "about.html";
});



let fav = document.querySelector("header li:nth-child(2)");

fav.addEventListener("click", () => {
    window.location.href = 'favoriteAnimal.html'
})


let fav_mobile = document.querySelector("#menu-ul li:nth-child(2)");

fav_mobile.addEventListener("click", () => {
    window.location.href = "favoriteAnimal.html";
});



let map = document.querySelector("header li:nth-child(3)");

map.addEventListener("click", () => {
    window.location.href = 'map.html'
})


let map_mobile = document.querySelector("#menu-ul li:nth-child(3)");

map_mobile.addEventListener("click", () => {
    window.location.href = "map.html";
});


