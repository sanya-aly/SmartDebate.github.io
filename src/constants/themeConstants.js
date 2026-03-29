// ============================================
// SMARTDEBATE - THEME CONSTANTS FILE
// src/constants/themeConstants.js
// Dark / Light Mode Toggle with localStorage
// ============================================

// Theme key for localStorage
export const THEME_KEY = "smartdebate_theme";

// Theme values
export const THEMES = {
    DARK: "dark",
    LIGHT: "light"
};

// Dark mode CSS styles
export const DARK_STYLES = {
    body: "background: linear-gradient(135deg, #0f172a 0%, #1a1f3a 100%); color: #e2e8f0;",
    nav: "background: rgba(15, 23, 42, 0.95);",
    card: "background: rgba(30, 41, 59, 0.7);"
};

// Light mode CSS styles
export const LIGHT_STYLES = {
    body: "background: linear-gradient(135deg, #f0f4ff 0%, #e8f0fe 100%); color: #1e293b;",
    nav: "background: rgba(255, 255, 255, 0.95);",
    card: "background: rgba(255, 255, 255, 0.85);"
};

// ============================================
// SAVE THEME TO LOCALSTORAGE
// ============================================
export const saveTheme = (theme) => {
    localStorage.setItem(THEME_KEY, theme);
};

// ============================================
// GET THEME FROM LOCALSTORAGE
// ============================================
export const getSavedTheme = () => {
    return localStorage.getItem(THEME_KEY) || THEMES.DARK;
};

// ============================================
// APPLY DARK THEME
// ============================================
export const applyDarkTheme = () => {
    document.body.classList.remove("light-mode");
    document.body.classList.add("dark-mode");

    // Update navbar
    const nav = document.querySelector("nav");
    if (nav) {
        nav.classList.remove("light-nav");
        nav.classList.add("dark-nav");
    }

    // Update all cards
    document.querySelectorAll(".theme-card").forEach(card => {
        card.classList.remove("light-card");
        card.classList.add("dark-card");
    });

    // Update toggle button icon
    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
        toggleBtn.innerHTML = `<i class="fas fa-sun text-yellow-400"></i>`;
        toggleBtn.title = "Switch to Light Mode";
    }

    saveTheme(THEMES.DARK);
};

// ============================================
// APPLY LIGHT THEME
// ============================================
export const applyLightTheme = () => {
    document.body.classList.remove("dark-mode");
    document.body.classList.add("light-mode");

    // Update navbar
    const nav = document.querySelector("nav");
    if (nav) {
        nav.classList.remove("dark-nav");
        nav.classList.add("light-nav");
    }

    // Update all cards
    document.querySelectorAll(".theme-card").forEach(card => {
        card.classList.remove("dark-card");
        card.classList.add("light-card");
    });

    // Update toggle button icon
    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
        toggleBtn.innerHTML = `<i class="fas fa-moon text-slate-700"></i>`;
        toggleBtn.title = "Switch to Dark Mode";
    }

    saveTheme(THEMES.LIGHT);
};

// ============================================
// TOGGLE THEME (MAIN FUNCTION)
// ============================================
export const toggleTheme = () => {
    const currentTheme = getSavedTheme();
    if (currentTheme === THEMES.DARK) {
        applyLightTheme();
    } else {
        applyDarkTheme();
    }
};

// ============================================
// INITIALIZE THEME ON PAGE LOAD
// ============================================
export const initTheme = () => {
    const savedTheme = getSavedTheme();
    if (savedTheme === THEMES.LIGHT) {
        applyLightTheme();
    } else {
        applyDarkTheme();
    }
};