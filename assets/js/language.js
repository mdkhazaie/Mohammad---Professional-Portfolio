/* ========================================
   LANGUAGE MANAGER
======================================== */

(() => {
    const DEFAULT_LANGUAGE = "en";
    const SUPPORTED_LANGUAGES = ["en", "fa"];
    const STORAGE_KEY = "mohammad-portfolio-language";

    const languageMenu = document.querySelector(".language-menu");
    const languageLabel = document.querySelector(".current-language");
    const languageButtons = document.querySelectorAll("[data-language]");

    function applyLanguage(language) {
        if (!SUPPORTED_LANGUAGES.includes(language)) {
            language = DEFAULT_LANGUAGE;
        }

        document.documentElement.lang = language;
        document.documentElement.dir = language === "fa" ? "rtl" : "ltr";

        if (languageLabel) {
            languageLabel.textContent = language.toUpperCase();
        }

        languageButtons.forEach((button) => {
            const isSelected = button.dataset.language === language;

            button.setAttribute(
                "aria-pressed",
                String(isSelected)
            );
        });

        try {
            localStorage.setItem(STORAGE_KEY, language);
        } catch (error) {
            console.warn("Language preference could not be saved.");
        }
    }

    function getSavedLanguage() {
        try {
            const savedLanguage = localStorage.getItem(STORAGE_KEY);

            if (SUPPORTED_LANGUAGES.includes(savedLanguage)) {
                return savedLanguage;
            }
        } catch (error) {
            console.warn("Saved language could not be accessed.");
        }

        return DEFAULT_LANGUAGE;
    }

    languageButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedLanguage = button.dataset.language;

            applyLanguage(selectedLanguage);

            if (languageMenu) {
                languageMenu.open = false;
            }
        });
    });

    applyLanguage(getSavedLanguage());
})();