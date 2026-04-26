// =======================
// 🔹 AUTO REDIRECT IF LOGGED IN
// =======================
// ✅ AGAR USER ALREADY LOGIN HAI → INDEX PAGE
window.addEventListener("DOMContentLoaded", () => {

    let user = JSON.parse(localStorage.getItem("currentUser"));

    if (user) {
        window.location.href = "index.html";
    }
});
// =======================
// 🔹 SWITCH FORM
// =======================
function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
    document.getElementById("formTitle").innerText = "Register";
}

function showLogin() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("formTitle").innerText = "Login";
}

// =======================
// 🔹 REGISTER
// =======================
function registerUser() {

    let name = document.getElementById("regName").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let pass = document.getElementById("regPassword").value.trim();
    let msg = document.getElementById("regMsg");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {
        msg.innerText = "Name must be 3+ characters";
        return;
    }

    if (!emailRegex.test(email)) {
        msg.innerText = "Invalid Email ❌";
        return;
    }

    if (pass.length < 5) {
        msg.innerText = "Password must be 5+ characters";
        return;
    }

    let exist = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (exist) {
        msg.innerText = "User already exists ❌";
        return;
    }

    users.push({
        name: name,
        email: email,
        password: pass,
        cart: []   // ✅ IMPORTANT
    });

    localStorage.setItem("users", JSON.stringify(users));

    msg.innerText = "Registered ✅ Now Login";
}

// =======================
// 🔹 LOGIN
// =======================
function loginUser() {

    let email = document.getElementById("loginEmail").value.trim();
    let pass = document.getElementById("loginPassword").value.trim();
    let msg = document.getElementById("loginMsg");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // ==========================
    // 🔹 VALIDATION
    // ==========================

    if (!emailRegex.test(email)) {
        msg.innerText = "Invalid Email ❌";
        return;
    }

    if (pass.length < 5) {
        msg.innerText = "Password must be at least 5 characters";
        return;
    }

    // ==========================
    // 🔹 USER FIND
    // ==========================

    let user = users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass
    );

    if (!user) {
        msg.innerText = "Invalid credentials ❌";
        return;
    }

    // ==========================
    // 🔹 CART SAFETY (IMPORTANT)
    // ==========================

    if (!user.cart) {
        user.cart = [];
    }

    // ==========================
    // 🔹 SAVE CURRENT USER
    // ==========================

    localStorage.setItem("currentUser", JSON.stringify(user));

    // ==========================
    // 🔹 SUCCESS
    // ==========================

    msg.style.color = "green";
    msg.innerText = "Login Success ✅";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
}