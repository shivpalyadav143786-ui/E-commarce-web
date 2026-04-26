// ==========================
// 🔐 AUTH CHECK + INIT
// ==========================
window.addEventListener("DOMContentLoaded", () => {

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        window.location.href = "auth.html";
        return;
    }

    handleAuthUI();
    updateCartCount();

    // ✅ PRODUCT PAGE DATA LOAD
    let data = JSON.parse(localStorage.getItem("selectedProduct"));

    if (data) {
        let img = document.getElementById("newImg");
        let name = document.getElementById("pname");
        let price = document.getElementById("pprice");
        let para = document.getElementById("ppara");

        if (para) para.innerText = data.para;
        if (img) img.src = data.image;
        if (name) name.innerText = data.name;
        if (price) price.innerText = "₹" + data.price;
    }
});


// ==========================
// 🔹 AUTH UI
// ==========================
function handleAuthUI() {

    let user = JSON.parse(localStorage.getItem("currentUser"));

    let loginLink = document.getElementById("loginLink");
    let logoutBtn = document.getElementById("logoutBtn");

    if (user) {
        if (loginLink) loginLink.style.display = "none";
        if (logoutBtn) logoutBtn.style.display = "inline";
    } else {
        if (loginLink) loginLink.style.display = "inline";
        if (logoutBtn) logoutBtn.style.display = "none";
    }
}


// ==========================
// 🔹 LOGOUT
// ==========================
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "auth.html";
}


// ==========================
// 🔹 PRODUCT VIEW
// ==========================
function shows(img) {

    let product = {
        image: img.src,
        price: img.dataset.price,
        name: img.dataset.name,
        para: img.dataset.para 
    };

    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "product.html";
}


// ==========================
// 🔹 ADD TO CART
// ==========================
function addtocart(btn) {

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        alert("Login first!");
        window.location.href = "auth.html";
        return;
    }

    if (!currentUser.cart) {
        currentUser.cart = [];
    }

    let img = btn.parentElement.querySelector("img");

    let item = {
        image: img.src,
        price: img.dataset.price,
        name: img.dataset.name
    };

    // ✅ UNIQUE CHECK (NAME + PRICE)
    let exists = currentUser.cart.some(
        i => i.name === item.name && i.price === item.price
    );

    if (exists) {
        alert("Already in cart ⚠");
        return;
    }

    currentUser.cart.push(item);

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users = users.map(u =>
        u.email === currentUser.email ? currentUser : u
    );

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    updateCartCount();

    alert("Added ✅");
}


// ==========================
// 🔹 SINGLE PRODUCT ADD
// ==========================
function singleaddtocart() {

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        alert("Login first!");
        window.location.href = "auth.html";
        return;
    }

    if (!currentUser.cart) {
        currentUser.cart = [];
    }

    let product = JSON.parse(localStorage.getItem("selectedProduct"));

    if (!product) {
        alert("No product ❌");
        return;
    }

    let exists = currentUser.cart.some(i => i.name === product.name);

    if (exists) {
        alert("Already in cart ⚠");
        return;
    }

    currentUser.cart.push(product);

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users = users.map(u =>
        u.email === currentUser.email ? currentUser : u
    );

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    updateCartCount();

    alert("Added ✅");
}


// ==========================
// 🔹 CART COUNT
// ==========================
function updateCartCount() {

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    let count = currentUser?.cart?.length || 0;

    let icon = document.getElementById("cartIcon");

    if (icon) {
        icon.setAttribute("data-count", count);
    }
}


// ==========================
// 🔹 SEARCH
// ==========================
function searchProduct(value) {

    value = value.toLowerCase();

    let cards = document.querySelectorAll(".trend");

    cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        card.style.display = text.includes(value) ? "block" : "none";
    });
}


// ==========================
// 🔹 DARK MODE
// ==========================
function darkMode() {
    document.body.classList.toggle("dark");
}


// ==========================
// 🔹 CART PAGE REDIRECT
// ==========================
function openCartUI() {
    window.location.href = "cart.html";
}


// ==========================
// 🔹 BACK BUTTON
// ==========================
function goback() {
    window.location.href = "index.html";
}
// payment getway method //
function paySingle() {
    document.getElementById("paymentModal").style.display = "flex";
}

function closePayment() {
    document.getElementById("paymentModal").style.display = "none";
}

function confirmPayment() {
  // 🔥 page reload stop

    // baaki tera code

    let card = document.querySelector("#card").value.trim();
    let expiry = document.querySelector("#expiry").value.trim();
    let cvv = document.querySelector("#cvv").value.trim();

    let p1 = document.querySelector("#p1");
    let p2 = document.querySelector("#p2");
    let p3 = document.querySelector("#p3");

    // 🔥 RESET (sab hide karo pehle)
    p1.style.display = "none";
    p2.style.display = "none";
    p3.style.display = "none";

    // 🔥 REGEX
    let cardRegex = /^[0-9]{16}$/;
    let expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    let cvvRegex = /^[0-9]{3}$/;

    let isValid = true;

    // ❌ CARD
    if (!cardRegex.test(card)) {
        p1.style.display = "block";
        isValid = false;
    }

    // ❌ EXPIRY
    if (!expiryRegex.test(expiry)) {
        p2.style.display = "block";
        isValid = false;
    }

    // ❌ CVV
    if (!cvvRegex.test(cvv)) {
        p3.style.display = "block";
        isValid = false;
    }

    // ❌ agar kuch galat hai → stop
    if (!isValid) return;

    // ✅ PAYMENT SUCCESS (tumhara code)
    setTimeout(() => {

        alert("Payment Successful ✅");

        let currentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (currentUser) {
            currentUser.cart = [];

            let users = JSON.parse(localStorage.getItem("users")) || [];

            users = users.map(u =>
                u.email === currentUser.email ? currentUser : u
            );

            localStorage.setItem("users", JSON.stringify(users));
            localStorage.setItem("currentUser", JSON.stringify(currentUser));
        }

        window.location.href = "index.html";

    }, 1500);
}

// form validation for payment


function loadPage(page){

    fetch(page)
    .then(res => res.text())
    .then(data => {

        let parser = new DOMParser();
        let doc = parser.parseFromString(data, "text/html");

        let newContent = doc.getElementById("appContent").innerHTML;

        document.getElementById("appContent").innerHTML = newContent;

        window.scrollTo(0,0);
    });
}
