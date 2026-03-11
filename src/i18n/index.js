const LOCALE_KEY = "tasklist-locale"

export function getSavedLocale() {
    try{
        const saved = localStorage.getItem(LOCALE_KEY)
        // expect stored values 'en' or 'uz'
        if(saved === 'en' || saved === 'uz') return saved
    }catch(_){ }
    // default to Uzbek ('uz')
    return 'uz'
}

export function setSavedLocale(lang){
    try{
        localStorage.setItem(LOCALE_KEY, lang)
    }catch(_){ }
}