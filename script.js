// AMAZON CLONE JAVASCRIPT

// SEARCH FUNCTION

const searchInput = document.querySelector(".input");
const boxes = document.querySelectorAll(".box");

searchInput.addEventListener("keyup", () => {

    let filter = searchInput.value.toLowerCase();

    boxes.forEach((box) => {

        let title = box.querySelector("h2").innerText.toLowerCase();

        if(title.includes(filter)){
            box.style.display = "block";
        }
        else{
            box.style.display = "none";
        }

    });

});


// BACK TO TOP BUTTON

const backToTop = document.querySelector(".foot-panel-1");

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});


// PRODUCT CLICK EFFECT

const images = document.querySelectorAll(".box-img");

images.forEach((img) => {

    img.addEventListener("click", () => {

        alert("Product page opening soon!");

    });

});


// CART BUTTON


// SIGN IN BUTTON

const signIn = document.querySelector(".nav-signin");

signIn.addEventListener("click", () => {

    alert("Sign in feature coming soon!");

});


// RETURNS BUTTON

const returns = document.querySelector(".nav-return");

returns.addEventListener("click", () => {

    alert("Track your orders feature coming soon!");

});


// DYNAMIC DATE IN FOOTER

const copyright = document.querySelector(".copyright");

let year = new Date().getFullYear();

copyright.innerHTML = `© 1996-${year}, Amazon.com, Inc. or its affiliates`;


// HERO MESSAGE AUTO CHANGE

const heroText = document.querySelector(".hero-msg p");

const messages = [

    "Free delivery on your first order in India.",
    "Big electronics sale is live now!",
    "Shop fashion, beauty, electronics and more.",
    "New arrivals available every day."

];

let index = 0;

setInterval(() => {

    index++;

    if(index >= messages.length){
        index = 0;
    }

    heroText.innerHTML = messages[index];

}, 3000);


// HOVER SOUND EFFECT OPTIONAL

// Uncomment below if you want hover sound

/*
const hoverSound = new Audio("hover.mp3");

images.forEach((img) => {

    img.addEventListener("mouseenter", () => {

        hoverSound.play();

    });

});
*/


// PAGE LOADED MESSAGE

window.addEventListener("load", () => {

    console.log("Amazon Clone Loaded Successfully");

});
// CART
// ================= CART SYSTEM =================

let cart = [];
let total = 0;

// ADD TO CART

function addToCart(product, price){

    cart.push({
        name: product,
        price: price
    });

    total += price;

    updateCart();

}

// UPDATE CART UI

function updateCart(){

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        let div = document.createElement("div");

        div.classList.add("cart-item");

        div.innerHTML = `

            <p>${item.name} - ₹${item.price}</p>

            <button onclick="removeItem(${index})">
                Remove
            </button>

        `;

        cartItems.appendChild(div);

    });

    document.getElementById("total-price").innerText =
    `Total: ₹${total}`;

    document.getElementById("cart-count").innerText =
    cart.length;

}

// REMOVE ITEM

function removeItem(index){

    total -= cart[index].price;

    cart.splice(index,1);

    updateCart();

}

// OPEN CHECKOUT

function openCheckout(){

    document.getElementById("checkoutPage").style.display = "flex";

}

// PLACE ORDER

function placeOrder(){

    alert("✅ Order Placed Successfully!");

    cart = [];

    total = 0;

    updateCart();

    document.getElementById("checkoutPage").style.display = "none";

}

// FILTER PRODUCTS

function filterProducts(category){

    let products = document.querySelectorAll(".box");

    products.forEach((product) => {

        if(category === "all"){

            product.style.display = "block";

        }

        else if(product.classList.contains(category)){

            product.style.display = "block";

        }

        else{

            product.style.display = "none";

        }

    });

}

// COUNTDOWN TIMER

let countdownDate = new Date().getTime() + 86400000;

let timer = setInterval(function(){

    let now = new Date().getTime();

    let distance = countdownDate - now;

    let hours = Math.floor((distance % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60));

    let minutes = Math.floor((distance % (1000 * 60 * 60))
    / (1000 * 60));

    let seconds = Math.floor((distance % (1000 * 60))
    / 1000);

    document.getElementById("countdown").innerHTML =
    `${hours}h ${minutes}m ${seconds}s`;

    if(distance < 0){

        clearInterval(timer);

        document.getElementById("countdown").innerHTML =
        "SALE ENDED";

    }

},1000);
// LOGIN SYSTEM

const loginModal = document.getElementById("loginModal");

document.querySelector(".nav-signin").addEventListener("click", () => {

    loginModal.style.display = "flex";

});

function closeLogin(){

    loginModal.style.display = "none";

}

function loginUser(){

    let username = document.getElementById("username").value;

    if(username === ""){

        alert("Please enter username");

    }

    else{

        document.querySelector(".nav-signin").innerHTML =
        `<p><span>Hello, ${username}</span></p>
        <p class="nav-second">Account & Lists</p>`;

        closeLogin();

    }

}

// PRODUCT DETAIL PAGE

const productModal = document.getElementById("productModal");

function openProduct(title, price, image){

    productModal.style.display = "flex";

    document.getElementById("detail-title").innerText = title;

    document.getElementById("detail-price").innerText = price;

    document.getElementById("detail-image").src = image;

}

function closeProduct(){

    productModal.style.display = "none";

}

// BUY NOW

function fakeBuyNow(){

    alert("Proceeding to payment page");

    closeProduct();

    document.getElementById("checkoutPage").style.display = "flex";

}



// UPDATE CART COUNT

function updateCart(){

    // Bottom Cart
    let cartItems = document.getElementById("cart-items");

    // Sidebar Cart
    let sidebarItems =
    document.getElementById("sidebar-cart-items");

    cartItems.innerHTML = "";
    sidebarItems.innerHTML = "";

    if(cart.length === 0){

        cartItems.innerHTML =
        "<p class='empty-cart'>No items added yet</p>";

        sidebarItems.innerHTML =
        "<p class='empty-cart'>No items added yet</p>";
    }

    cart.forEach((item,index)=>{

        let html = `
        <div class="cart-item">
            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price}</p>
            </div>

            <button onclick="removeItem(${index})">
                Remove
            </button>
        </div>
        `;

        cartItems.innerHTML += html;
        sidebarItems.innerHTML += html;
    });

    document.getElementById("total-price").innerText =
    `Total: ₹${total}`;

    document.getElementById("sidebar-total-price").innerText =
    `Total: ₹${total}`;

    document.getElementById("cart-count").innerText =
    cart.length;
}
// REAL PRODUCT DATA

const productData = [

{
    name:"Wireless Headphones",
    price:2999
},

{
    name:"Fashion Shoes",
    price:1499
},

{
    name:"Modern Sofa",
    price:12999
},

{
    name:"Beauty Kit",
    price:899
}

];

console.log(productData);

function openCart(){
    document.getElementById("cartSidebar")
    .classList.add("active");
}

function closeCart(){
    document.getElementById("cartSidebar")
    .classList.remove("active");
}