import { createContext, useContext, useState, type ReactElement } from "react";
import { type NavType } from "../../types/nav";
import { type HeroType } from "../../types/hero";
import { type CareerType } from "../../types/career";
import { type ProjectsType } from "../../types/projects";
import { type SkillsType } from "../../types/skills";
import { type FooterType } from "../../types/footer";
import LocaleEng from "../../locale/eng.json";
import LocaleEsp from "../../locale/esp.json";

interface LanguageContextType {
  language: string;
  selectedLanguage: LanguageObject;
  toggleLanguage: (value: string) => void;
}

interface LanguageObject {
  nav: NavType;
  hero: HeroType;
  career: CareerType;
  projects: ProjectsType;
  skills: SkillsType;
  footer: FooterType;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

const LanguageProvider = ({ children }: { children: ReactElement }) => {
  const toggleLanguage = (value: string) => {
    setLanguage(value);
  };

  const selectLocale = () => {
    if (language != "es") {
      return LocaleEng;
    } else {
      return LocaleEsp;
    }
  };

  const initialLanguage = (): string => {
    if (localStorage.getItem("language") != null) {
      return localStorage.getItem("language")!;
    } else {
      const raw: string = navigator.language;
      const splitString = raw.split("-")[0].toLowerCase();
      if (splitString != "es") {
        localStorage.setItem("language", "en");
        return "en";
      } else {
        localStorage.setItem("language", "es");
        return "es";
      }
    }
  };

  const [language, setLanguage] = useState(initialLanguage());
  const selectedLanguage: LanguageObject = selectLocale();
  return (
    <LanguageContext.Provider
      value={{ language, selectedLanguage, toggleLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("no provider");
  }
  return context;
}

export default LanguageProvider;
