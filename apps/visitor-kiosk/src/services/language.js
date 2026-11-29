// --------------------------------
// Visitor Management System
// Version 0.1.4
// File: language.js
// Copyright: BigJ @2026
// --------------------------------

export const languages = [
    { code: "fi", label: "Suomi", shortLabel: "FI" },
    { code: "en", label: "English", shortLabel: "EN" },
    { code: "sv", label: "Svenska", shortLabel: "SV" },
];

const translations = {
    fi: {
        step: "Vaihe",
        welcomeTitle: "Tervetuloa",
        welcomeText: "Rekisteröidy vierailijaksi alle minuutissa",
        start: "Aloita",
        visitorTitle: "Kerro, kuka olet",
        name: "Nimi",
        company: "Yritys",
        email: "Sähköposti",
        meet: "Tapaat",
        chooseHost: "Hae henkilöä",
        loadingHosts: "Ladataan yhteyshenkilöitä…",
        hostsError: "Yhteyshenkilöitä ei voitu ladata",
        noHosts: "Yhteyshenkilöitä ei löytynyt",
        keyboard: "Näyttönäppäimistö",
        space: "Väli",
        back: "Takaisin",
        continue: "Jatka",
        ndaTitle: "Salassapitosopimus",
        ndaIntro: "Ennen vierailua pyydämme sinua hyväksymään seuraavat ehdot.",
        ndaUnavailable: "Aktiivista salassapitosopimusta ei voitu ladata.",
        acceptNda: "Olen lukenut ja hyväksyn ehdot",
        signatureTitle: "Allekirjoita tähän",
        signatureFor: "Allekirjoittaja",
        clear: "Tyhjennä",
        signatureRequired: "Lisää allekirjoitus ennen jatkamista.",
        finish: "Hyväksy ja allekirjoita",
        completeTitle: "Kiitos, olet valmis",
        hostSelected: "on valittu tapaamisyhteyshenkilöksi.",
        visitor: "Vierailija",
        signatureStored: "Allekirjoitus on tallennettu tähän istuntoon.",
        returnHome: "Palataan alkuun",
        startOver: "Aloita uusi rekisteröinti",
    },
    en: {
        step: "Step",
        welcomeTitle: "Welcome",
        welcomeText: "Register as a visitor in less than a minute",
        start: "Start",
        visitorTitle: "Tell us about yourself",
        name: "Name",
        company: "Company",
        email: "Email",
        meet: "Meeting",
        chooseHost: "Find a host",
        loadingHosts: "Loading hosts…",
        hostsError: "Hosts could not be loaded",
        noHosts: "No hosts found",
        keyboard: "On-screen keyboard",
        space: "Space",
        back: "Back",
        continue: "Continue",
        ndaTitle: "Non-disclosure agreement",
        ndaIntro: "Before your visit, please accept the following terms.",
        ndaUnavailable: "The active non-disclosure agreement could not be loaded.",
        acceptNda: "I have read and accept the terms",
        signatureTitle: "Sign here",
        signatureFor: "Signing as",
        clear: "Clear",
        signatureRequired: "Please add your signature before continuing.",
        finish: "Accept and sign",
        completeTitle: "Thank you, you're all set",
        hostSelected: "is your selected host.",
        visitor: "Visitor",
        signatureStored: "Your signature has been stored in this browser session.",
        returnHome: "Returning to the start",
        startOver: "Start a new registration",
    },
    sv: {
        step: "Steg",
        welcomeTitle: "Välkommen",
        welcomeText: "Registrera dig som besökare på mindre än en minut",
        start: "Börja",
        visitorTitle: "Berätta om dig själv",
        name: "Namn",
        company: "Företag",
        email: "E-post",
        meet: "Träffar",
        chooseHost: "Sök kontaktperson",
        loadingHosts: "Laddar kontaktpersoner…",
        hostsError: "Kontaktpersoner kunde inte laddas",
        noHosts: "Inga kontaktpersoner hittades",
        keyboard: "Skärmtangentbord",
        space: "Mellanslag",
        back: "Tillbaka",
        continue: "Fortsätt",
        ndaTitle: "Sekretessavtal",
        ndaIntro: "Före besöket ber vi dig godkänna följande villkor.",
        ndaUnavailable: "Det aktiva sekretessavtalet kunde inte laddas.",
        acceptNda: "Jag har läst och godkänner villkoren",
        signatureTitle: "Skriv under här",
        signatureFor: "Undertecknare",
        clear: "Rensa",
        signatureRequired: "Lägg till din underskrift innan du fortsätter.",
        finish: "Godkänn och skriv under",
        completeTitle: "Tack, du är klar",
        hostSelected: "är vald som din kontaktperson.",
        visitor: "Besökare",
        signatureStored: "Din underskrift har sparats i den här webbläsarsessionen.",
        returnHome: "Återgår till start",
        startOver: "Starta en ny registrering",
    },
};

export function getLanguage() {
    const saved = sessionStorage.getItem("kiosk-language");
    return languages.some(({ code }) => code === saved) ? saved : "fi";
}

export function setLanguage(language) {
    sessionStorage.setItem("kiosk-language", language);
}

export function translate(language, key) {
    return translations[language]?.[key] ?? translations.fi[key] ?? key;
}
