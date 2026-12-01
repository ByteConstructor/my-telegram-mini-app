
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


const API_BASE_URL = "https://myawesomeproject.runasp.net";

// Send Telegram user information to backend
document
    .getElementById("sendToApi")
    .addEventListener("click", async () => {

        const status = document.getElementById("apiStatus");
        const responseElement = document.getElementById("apiResponse");

        if (!user) {
            status.textContent = "Telegram user not available";
            return;
        }

        const userData = {
            telegramUserId: user.id,
            firstName: user.first_name,
            lastName: user.last_name ?? null,
            username: user.username ?? null,
            languageCode: user.language_code ?? null,
            isPremium: user.is_premium ?? false,
            photoUrl: user.photo_url ?? null
        };

        try {
            status.textContent = "Sending request...";

            const response = await fetch(
                `${API_BASE_URL}/api/profile/echo`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(userData)
                }
            );

            if (!response.ok) {
                throw new Error(
                    `HTTP Error: ${response.status}`
                );
            }

            const result = await response.json();

            status.textContent = "Successfully connected!";

            responseElement.textContent =
                JSON.stringify(result, null, 4);

        } catch (error) {
            status.textContent = "Connection failed";

            responseElement.textContent = error.message;

            console.error(error);
        }
    });
