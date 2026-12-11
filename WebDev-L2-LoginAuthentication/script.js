
// Get HTML elements
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");
const dashboard = document.getElementById("dashboard");
const logoutBtn = document.getElementById("logoutBtn");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");
const welcomeMessage = document.getElementById("welcomeMessage");

// Get registered users from localStorage
let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

// Switch to registration form
showRegister.addEventListener("click", function(event) {
    event.preventDefault();

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
    document.querySelector(".subtitle").classList.add("hidden");

    loginMessage.textContent = "";
});

// Switch back to login form
showLogin.addEventListener("click", function(event) {
    event.preventDefault();

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    document.querySelector(".subtitle").classList.remove("hidden");

    registerMessage.textContent = "";
});

// Register a new user
registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 6) {
        registerMessage.textContent = "Password must be at least 6 characters.";
        registerMessage.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        registerMessage.textContent = "Passwords do not match.";
        registerMessage.style.color = "red";
        return;
    }

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        registerMessage.textContent = "This email is already registered.";
        registerMessage.style.color = "red";
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("registeredUsers", JSON.stringify(users));

    registerMessage.textContent = "Registration successful! Please login.";
    registerMessage.style.color = "green";

    registerForm.reset();
});

// Login an existing user
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const user = users.find(
        user => user.email === email && user.password === password
    );

    if (user) {
        loginForm.classList.add("hidden");
        registerForm.classList.add("hidden");
        document.querySelector(".subtitle").classList.add("hidden");

        dashboard.classList.remove("hidden");

        welcomeMessage.textContent = `Welcome, ${user.name}!`;

        localStorage.setItem("loggedInUser", user.email);

        loginMessage.textContent = "";
        loginForm.reset();
    } else {
        loginMessage.textContent = "Invalid email or password.";
        loginMessage.style.color = "red";
    }
});

// Logout
logoutBtn.addEventListener("click", function() {
    localStorage.removeItem("loggedInUser");

    dashboard.classList.add("hidden");
    loginForm.classList.remove("hidden");
    document.querySelector(".subtitle").classList.remove("hidden");

    welcomeMessage.textContent = "";
});
