import { translations } from "./translations.js";
function setLanguage(lang) {
    localStorage.setItem('preferredLanguage', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        const translation = translations[lang][key];

        if (translation) {
            element.textContent = translation;
        } else {
            console.log("pas de traduction trouvée pour", element )
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-switcher button').forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
    const savedLang = localStorage.getItem('preferredLanguage');
    const browserLang = navigator.language.slice(0, 2);
    const defaultLang = savedLang || (translations[browserLang] ? browserLang : 'fr');

    setLanguage(defaultLang);
});




const mots = document.querySelectorAll('.accueil h1');
const zone = document.querySelector('.scroll');

function afficherMots() {
    const avancement = window.scrollY / (zone.offsetHeight - window.innerHeight);
    const actuel = Math.min(Math.floor(avancement * mots.length), mots.length - 1);
    mots.forEach((mot, i) => {
        mot.classList.toggle('visible', i === actuel);
    });
}

window.addEventListener('scroll', afficherMots);
afficherMots();