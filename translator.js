// =====================================
// ILAVARTA PREMIUM TRANSLATOR v2.0
// =====================================

document.addEventListener("DOMContentLoaded", function () {
    const translateDiv = document.createElement("div");
    translateDiv.id = "google_translate_element";
    translateDiv.style.display = "none";
    document.body.appendChild(translateDiv);
});

function googleTranslateElementInit() {
    new google.translate.TranslateElement(
        {
            pageLanguage: "en",
            includedLanguages:
                "en,hi,pa,ur,bn,gu,mr,ta,te,kn,ml,or,as,ne,fr,es,de,it,ru,ja,ko,zh-CN,ar,pt",
            autoDisplay: false
        },
        "google_translate_element"
    );
}

(function () {
    const script = document.createElement("script");
    script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.head.appendChild(script);
})();

function changeLanguage(langCode) {
    const translatorLoader = setInterval(() => {
        const selectBox = document.querySelector(".goog-te-combo");

        if (selectBox) {
            selectBox.value = langCode;
            selectBox.dispatchEvent(new Event("change"));

            localStorage.setItem(
                "ilavarta_language",
                langCode
            );

            clearInterval(translatorLoader);
        }
    }, 500);
}

window.addEventListener("load", () => {
    const savedLanguage =
        localStorage.getItem("ilavarta_language");

    if (savedLanguage) {
        setTimeout(() => {
            changeLanguage(savedLanguage);

            const dropdown =
                document.getElementById("langSwitcher");

            if (dropdown) {
                dropdown.value = savedLanguage;
            }
        }, 1500);
    }
});

window.changeLanguage = changeLanguage;