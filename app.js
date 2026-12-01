
const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

const user = tg.initDataUnsafe?.user;

// Display profile
if (user) {
    const fullName = [
        user.first_name,
        user.last_name
    ].filter(Boolean).join(" ");

    document.getElementById("fullName").textContent =
        fullName || "Unknown";

    document.getElementById("username").textContent =
        user.username ? `@${user.username}` : "No username";

    if (user.photo_url) {
        const photo = document.getElementById("photo");
        photo.src = user.photo_url;
        photo.hidden = false;
    }
} else {
    document.getElementById("fullName").textContent =
        "No Telegram user available";
    document.getElementById("username").textContent =
        "Open this application through Telegram";
}

// Generic property renderer
function renderProperties(containerId, data) {
    const container = document.getElementById(containerId);
    container.replaceChildren();

    for (const [key, value] of Object.entries(data ?? {})) {
        const row = document.createElement("div");
        row.className = "data-row";

        const name = document.createElement("strong");
        name.textContent = key;

        const content = document.createElement("span");

        content.textContent =
            typeof value === "object" && value !== null
                ? JSON.stringify(value)
                : String(value);

        row.append(name, content);
        container.appendChild(row);
    }
}

// All available user properties
renderProperties("userData", user);

// All initialization properties
renderProperties(
    "initData",
    tg.initDataUnsafe
);

// Telegram environment
const environment = {
    platform: tg.platform,
    version: tg.version,
    colorScheme: tg.colorScheme,
    isExpanded: tg.isExpanded,
    viewportHeight: tg.viewportHeight,
    viewportStableHeight: tg.viewportStableHeight,
    isFullscreen: tg.isFullscreen,
    isActive: tg.isActive
};

renderProperties("environment", environment);

// Theme information
renderProperties("theme", tg.themeParams);

// Update environment when viewport changes
tg.onEvent("viewportChanged", () => {
    environment.viewportHeight = tg.viewportHeight;
    environment.viewportStableHeight = tg.viewportStableHeight;

    renderProperties("environment", environment);
});

// Update theme when Telegram theme changes
tg.onEvent("themeChanged", () => {
    renderProperties("theme", tg.themeParams);
});
