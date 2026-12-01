
const tg = window.Telegram.WebApp;

// Initialize Telegram Mini App
tg.ready();

// Expand the application
tg.expand();

// Get current Telegram user
const user = tg.initDataUnsafe?.user;

if (user) {
    document.getElementById("user").textContent =
        `Hello, ${user.first_name}!`;
} else {
    document.getElementById("user").textContent =
        "Hello, Guest!";
}

// Handle button click
document.getElementById("btn").addEventListener("click", () => {
    tg.showAlert("Hello from your Mini App!");
});
