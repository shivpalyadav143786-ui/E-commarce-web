let currentIndex = 0;

// ==========================
// 🔐 AUTH CHECK + INIT
// ==========================
window.addEventListener("DOMContentLoaded", ()=>{

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if(!currentUser){
        window.location.href = "auth.html";
        return;
    }

   setTimeout(() => {
        renderCart();
        updateStack();
        updateCartCount();
    }, 100);// 
});

// ==========================
// 🔹 RENDER CART
// ==========================
function renderCart(){

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    // ✅ FIX (IMPORTANT)
    if (!currentUser.cart) {
        currentUser.cart = [];
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
    }

    let cart = currentUser.cart;

    let stack = document.getElementById("cartStack");
    stack.innerHTML = "";

    if(cart.length === 0){
        stack.innerHTML = "<h2>No Items 😢</h2>";
        return;
    }

    cart.forEach((item)=>{
        let div = document.createElement("div");
        div.classList.add("cartItem");

        div.innerHTML = `
            <img src="${item.image}">
            <h3>${item.name}</h3>
            <h4>₹${item.price}</h4>
        `;

        stack.appendChild(div);
    });

    updateStack();
}
// 🔹 STACK EFFECT
// ==========================
function updateStack(){

    let cards = document.querySelectorAll(".cartItem");

    // ✅ safety check
    if(cards.length === 0) return;

    // ✅ currentIndex limit fix (important 🔥)
    if(currentIndex >= cards.length){
        currentIndex = cards.length - 1;
    }
    if(currentIndex < 0){
        currentIndex = 0;
    }

    cards.forEach((card, index)=>{

        let pos = index - currentIndex;

        card.style.transform = `
            translate(${pos * 20}px, ${pos * 20}px)
            scale(${1 - Math.abs(pos) * 0.05})
        `;

        card.style.zIndex = cards.length - Math.abs(pos);

        // ✅ better opacity control
        card.style.opacity = pos === 0 ? "1" : "0.5";

        // ✅ smooth animation (NEW 🔥)
        card.style.transition = "all 0.3s ease";
    });
}

// ==========================
// 🔹 NAVIGATION
// ==========================
function nextCard(){
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if(currentIndex < currentUser.cart.length - 1){
        currentIndex++;
        updateStack();
    }
}

function prevCard(){
    if(currentIndex > 0){
        currentIndex--;
        updateStack();
    }
}

// ==========================
// 🔹 BACK
// ==========================
function goBack(){
    window.location.href = "index.html";
}

