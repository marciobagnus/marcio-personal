"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { es } from "@/content/i18n/es";
import { en } from "@/content/i18n/en";
import type { Dictionary, Language } from "@/content/i18n/types";
import { usePathname } from "next/navigation";
import { getLocalizedMetadata } from "@/lib/metadata";
import {
  documentLanguages,
  isLanguage,
  LANGUAGE_KEY,
  readLanguage,
} from "@/lib/language";

const dictionaries: Record<Language, Dictionary> = { es, en };
const LanguageContext = createContext<{
  language: Language;
  copy: Dictionary;
  setLanguage: (language: Language) => void;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Server render and first client render must agree. Never read storage here.
  const [language, updateLanguage] = useState<Language>("es");
  const readingPosition = useRef<{ element: Element; top: number } | null>(
    null,
  );

  const setLanguage = (next: Language) => {
    const headerBottom =
      document.querySelector(".site-header")?.getBoundingClientRect().bottom ??
      0;
    const element = [
      ...document.querySelectorAll(
        "main h1, main h2, main h3, main p, main .diagram-label, .site-footer",
      ),
    ].find((element) => {
      const rect = element.getBoundingClientRect();
      return rect.bottom > headerBottom + 16 && rect.top < window.innerHeight;
    });
    readingPosition.current = element
      ? { element, top: element.getBoundingClientRect().top }
      : null;
    updateLanguage(next);
    try {
      localStorage.setItem(LANGUAGE_KEY, next);
    } catch {
      // In-memory preference still works for the lifetime of this app visit.
    }
  };

  useEffect(() => {
    try {
      updateLanguage(readLanguage(localStorage));
    } catch {
      // Some browsers deny access to the storage object itself.
    }
    const sync = (event: StorageEvent) => {
      if (event.key === LANGUAGE_KEY)
        updateLanguage(isLanguage(event.newValue) ? event.newValue : "es");
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.lang = documentLanguages[language];
    const position = readingPosition.current;
    if (position?.element.isConnected) {
      window.scrollBy({
        top: position.element.getBoundingClientRect().top - position.top,
        behavior: "instant",
      });
    }
    readingPosition.current = null;
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{ language, copy: dictionaries[language], setLanguage }}
    >
      <LanguageMetadata language={language} copy={dictionaries[language]} />
      {children}
    </LanguageContext.Provider>
  );
}

function LanguageMetadata({
  language,
  copy,
}: {
  language: Language;
  copy: Dictionary;
}) {
  const pathname = usePathname();
  useEffect(() => {
    const { title, description } = getLocalizedMetadata(pathname, copy);
    const entries = [
      ["name", "description", description],
      ["name", "twitter:title", title],
      ["name", "twitter:description", description],
      ["property", "og:title", title],
      ["property", "og:description", description],
      ["property", "og:locale", language === "es" ? "es_AR" : "en_US"],
      [
        "property",
        "og:locale:alternate",
        language === "es" ? "en_US" : "es_AR",
      ],
    ];
    const applyMetadata = () => {
      if (document.title !== title) document.title = title;
      for (const [attribute, key, value] of entries) {
        const existing = document.head.querySelectorAll<HTMLMetaElement>(
          `meta[${attribute}="${key}"]`,
        );
        if (existing.length) {
          existing.forEach((meta) => {
            if (meta.content !== value) meta.content = value;
          });
        } else {
          const meta = document.createElement("meta");
          meta.setAttribute(attribute, key);
          meta.content = value;
          document.head.append(meta);
        }
      }
    };
    applyMetadata();
    // Next can finish reconciling its static Spanish head after hydration or a
    // route change. Reapply this preference only when head values actually differ.
    const observer = new MutationObserver(applyMetadata);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["content"],
    });
    return () => observer.disconnect();
  }, [language, copy, pathname]);
  return null;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("LanguageProvider is required");
  return value;
}

export function SkipLink() {
  const { copy } = useLanguage();
  return (
    <a className="skip-link" href="#contenido">
      {copy.navigation.skip}
    </a>
  );
}
