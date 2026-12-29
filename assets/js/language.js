/* ========================================
   CENTRAL LANGUAGE ENGINE
======================================== */

(() => {
    "use strict";

    const DEFAULT_LANGUAGE = "en";

    const SUPPORTED_LANGUAGES = ["en", "fa"];

    const STORAGE_KEY = "mohammad-portfolio-language";

    const translations = window.PORTFOLIO_TRANSLATIONS || {};

    const languageMenu = document.querySelector(".language-menu");

    const languageLabel = document.querySelector(".current-language");

    const languageButtons = document.querySelectorAll(
        "[data-language]"
    );

    let currentLanguage = DEFAULT_LANGUAGE;


    /* ========================================
       GET TRANSLATION
    ======================================== */

    function getTranslation(key, language) {

        const dictionary = translations[language];

        if (!dictionary) {
            return undefined;
        }

        return key.split(".").reduce((value, part) => {

            if (value && typeof value === "object") {
                return value[part];
            }

            return undefined;

        }, dictionary);
    }


    /* ========================================
       TRANSLATE PAGE CONTENT
    ======================================== */

    function translatePage(language) {

        const elements = document.querySelectorAll("[data-i18n]");

        elements.forEach((element) => {

            const key = element.dataset.i18n;

            const translatedText = getTranslation(key, language);

            const fallbackText = getTranslation(key, DEFAULT_LANGUAGE);

            const finalText = translatedText ?? fallbackText;

            if (typeof finalText === "string") {
                element.textContent = finalText;
            }

        });


        /* Translate HTML attributes */

        const attributeElements = document.querySelectorAll(
            "[data-i18n-attr]"
        );

        attributeElements.forEach((element) => {

            const definitions = element.dataset.i18nAttr.split(",");

            definitions.forEach((definition) => {

                const [attribute, key] = definition
                    .split(":")
                    .map((item) => item.trim());

                if (!attribute || !key) {
                    return;
                }

                const translatedValue =
                    getTranslation(key, language) ??
                    getTranslation(key, DEFAULT_LANGUAGE);

                if (typeof translatedValue === "string") {
                    element.setAttribute(attribute, translatedValue);
                }

            });

        });

    }


    /* ========================================
       UPDATE LANGUAGE SELECTOR
    ======================================== */

    function updateLanguageSelector(language) {

        if (languageLabel) {
            languageLabel.textContent = language.toUpperCase();
        }

        languageButtons.forEach((button) => {

            const isSelected =
                button.dataset.language === language;

            button.setAttribute(
                "aria-pressed",
                String(isSelected)
            );

        });

    }


    /* ========================================
       APPLY LANGUAGE
    ======================================== */

    function applyLanguage(language, save = true) {

        if (!SUPPORTED_LANGUAGES.includes(language)) {
            language = DEFAULT_LANGUAGE;
        }

        currentLanguage = language;

        document.documentElement.lang = language;

        document.documentElement.dir =
            language === "fa" ? "rtl" : "ltr";

        document.documentElement.dataset.language = language;

        translatePage(language);

        updateLanguageSelector(language);

        if (save) {
            try {
                localStorage.setItem(STORAGE_KEY, language);
            } catch (error) {
                console.warn("Could not save language preference.");
            }
        }


document.dispatchEvent(
            new CustomEvent("languageChanged", {
                detail: {
                    language: currentLanguage,
                    direction: language === "fa" ? "rtl" : "ltr"
                }
            })
        );

    }


    /* ========================================
       LOAD SAVED LANGUAGE
    ======================================== */

    function getSavedLanguage() {

        try {

            const savedLanguage = localStorage.getItem(STORAGE_KEY);

            if (SUPPORTED_LANGUAGES.includes(savedLanguage)) {
                return savedLanguage;
            }

        } catch (error) {
            console.warn("Could not read saved language preference.");
        }

        return DEFAULT_LANGUAGE;

    }


    /* ========================================
       LANGUAGE BUTTON EVENTS
    ======================================== */

    languageButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedLanguage = button.dataset.language;

            applyLanguage(selectedLanguage);

            if (languageMenu) {
                languageMenu.open = false;
            }

        });

    });


    /* ========================================
       INITIALIZE
    ======================================== */

    applyLanguage(getSavedLanguage(), false);


    /* ========================================
       PUBLIC LANGUAGE API
    ======================================== */

    window.PortfolioLanguage = {

        setLanguage: applyLanguage,

        getLanguage: () => currentLanguage,

        translate: (key) => {

            return (
                getTranslation(key, currentLanguage) ??
                getTranslation(key, DEFAULT_LANGUAGE) ??
                key
            );

        }

    };

})();