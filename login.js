let password = document.querySelector("#password");
let email = document.querySelector("#email");
let chek_password = "false"


password.addEventListener("input", () => {
    password.value = password.value.replace(/[^a-zA-Z0-9]/g, '');


    if (password.value.length > 7) {
        password.style.border = "0.1rem solid blue";
        chek_password = 'true'
    } else {
        password.style.border = "0.1rem solid red";
        chek_password = 'false'
    }


});

let cart = document.querySelector("#cart");
let chek_cart = "false";

cart.addEventListener("input", () => {
    // yalnız rəqəmlər
    cart.value = cart.value.replace(/[^0-9]/g, "");


    if (cart.value.length > 16) {
        cart.value = cart.value.slice(0, 16);
    }


    if (cart.value.length === 16) {
        cart.style.border = "0.1rem solid blue";
        chek_cart = "true";
    } else {
        cart.style.border = "0.1rem solid red";
        chek_cart = "false";
    }
});


let cart_code = document.querySelector("#cart_code");
let chek_cart_code = "false";

cart_code.addEventListener("input", () => {
    // yalnız rəqəmlər
    cart_code.value = cart_code.value.replace(/[^0-9]/g, "");


    if (cart_code.value.length > 4) {
        cart_code.value = cart_code.value.slice(0, 4);
    }


    if (cart_code.value.length === 4) {
        cart_code.style.border = "0.1rem solid blue";
        chek_cart_code = "true";
    } else {
        cart_code.style.border = "0.1rem solid red";
        chek_cart_code = "false";
    }
});




let form = document.querySelector("#login_create");
let er = document.querySelector("#er")
form.addEventListener("submit", (e) => {
    e.preventDefault();
    er.style.display = 'none'

    if (chek_password == "true" && chek_cart == "true" && chek_cart_code == "true") {
        sessionStorage.setItem("login", "true");
        alert("Giriş uğurlu oldu!");
        window.location.href = 'index.html';

    } else {
        er.style.display = 'block'
    }
});




let login_buton5 = document.querySelector("#login_buton5")

login_buton5.addEventListener("click", () => {
    window.location.href = "index.html"
})

























