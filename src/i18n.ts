import { createContext, useContext } from 'react'

export type Lang = 'en' | 'ja'

const KEY = 'ptt-lang'

export const LangContext = createContext<Lang>('en')

export function useLang(): Lang {
  return useContext(LangContext)
}

// ?lang= first, then the saved choice, else English: never the browser language. Storage can throw in private windows.
export function initialLang(): Lang {
  const asked = new URLSearchParams(window.location.search).get('lang')
  if (asked === 'en' || asked === 'ja') return asked
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'ja') return saved
  } catch {
    // no storage: fall through
  }
  return 'en'
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    // no storage: the choice lasts until reload
  }
}
