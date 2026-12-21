import {createContext, useContext} from "react";


// The site is in English except the service pages under /fi. ProLayout provides
// the page's language; the shared parts (header, footer, contact form, cookie
// banner) read their text from here. The default is what every other page gets.
export type Lang = "en" | "fi"

export const LangContext = createContext<Lang>("en")
export const useLang = () => useContext(LangContext)

// The language of a Next page path, for <html lang> in pages/_document.tsx.
export const langOfPage = (page: string): Lang => page === "/fi" || page.startsWith("/fi/") ? "fi" : "en"
