import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "ES" | "EN" | "CA";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Dictionary of translations
const translations: Record<string, Record<Language, string>> = {
  // Navigation
  "nav.portfolio": {
    ES: "LUCA CARRUBBA",
    EN: "LUCA CARRUBBA",
    CA: "LUCA CARRUBBA"
  },
  "nav.contact": {
    ES: "LINKEDIN",
    EN: "LINKEDIN",
    CA: "LINKEDIN"
  },
  "nav.bio": {
    ES: "BIO COMPLETA",
    EN: "FULL BIO",
    CA: "BIO COMPLETA"
  },
  
  // Hero
  "hero.line2": {
    ES: "En Cultura",
    EN: "In Culture",
    CA: "En Cultura"
  },
  "hero.line3": {
    ES: "Digital.",
    EN: "Digital.",
    CA: "Digital."
  },
  "hero.intro": {
    ES: "Soy profesor lector en los Estudios de Informática, Multimedia y Telecomunicación de la Universitat Oberta de Catalunya. Como investigador y comisario, exploro la cultura digital contemporánea desde una mirada crítica que combina la sociología de la comunicación y el arte.\n\nColaboro con organizaciones públicas y privadas de Europa y América Latina en el diseño de programas que abordan cómo las nuevas tecnologías transforman la industria cultural, los modelos de producción y las políticas del conocimiento.",
    EN: "I am an assistant professor in the Faculty of Computer Science, Multimedia and Telecommunications at the Universitat Oberta de Catalunya. As a researcher and curator, I draw on the sociology of communication and art to examine contemporary digital culture through a critical lens.\n\nI work with public and private organisations across Europe and Latin America to design programmes that explore how new technologies are transforming the cultural industries, models of production and the politics of knowledge.",
    CA: "Soc professor lector als Estudis d’Informàtica, Multimèdia i Telecomunicació de la Universitat Oberta de Catalunya. Com a investigador i comissari, exploro la cultura digital contemporània des d’una mirada crítica que combina la sociologia de la comunicació i l’art.\n\nCol·laboro amb organitzacions públiques i privades d’Europa i l’Amèrica Llatina en el disseny de programes que aborden com les noves tecnologies transformen la indústria cultural, els models de producció i les polítiques del coneixement."
  },

  // Projects Section
  "projects.title": {
    ES: "PROYECTOS",
    EN: "PROJECTS",
    CA: "PROJECTES"
  },
  "projects.selection": {
    ES: "SELECCIÓN 2020–2027",
    EN: "SELECTION 2020–2027",
    CA: "SELECCIÓ 2020–2027"
  },
  "projects.all": {
    ES: "TODOS",
    EN: "ALL",
    CA: "TOTS"
  },
  "category.research": {
    ES: "INVESTIGACIÓN",
    EN: "RESEARCH",
    CA: "RECERCA"
  },
  "category.curation": {
    ES: "COMISARIADO",
    EN: "CURATION",
    CA: "COMISSARIAT"
  },
  "category.teaching": {
    ES: "DOCENCIA",
    EN: "TEACHING",
    CA: "DOCÈNCIA"
  },
  "category.innovation": {
    ES: "INNOVACIÓN",
    EN: "INNOVATION",
    CA: "INNOVACIÓ"
  },
  "category.art": {
    ES: "ARTE",
    EN: "ART",
    CA: "ART"
  },
  
  // Philosophy Section
  "philosophy.title": {
    ES: "MÉTODO",
    EN: "METHOD",
    CA: "MÈTODE"
  },
  "philosophy.text": {
    ES: "Empiezo por una pregunta y combino análisis de contexto, investigación académica y diseño de producción. Mi diferencial es un enfoque crítico apoyado en conocimiento técnico de tecnología abierta, que facilita decisiones sostenibles, replicables y con impacto social. ",
    CA: "Començo des de una pregunta i combino anàlisi de context, recerca academica i disseny de producció. El meu diferencial és una mirada crítica sustentada en coneixement tècnic de tecnologia oberta, que facilita decisions sostenibles, replicables i amb impacte social.",
    EN: "I start from a question combining contextual analysis, academic research, and production design. My strength lies in my critical approach, backed by technical knowledge of open technology, which facilitates sustainable, replicable decisions with social impact.",
  },

  // Footer
  "footer.creating": {
    ES: "CREANDO",
    EN: "CREATING",
    CA: "CREANT"
  },
  "footer.future": {
    ES: "FUTURO",
    EN: "FUTURE",
    CA: "FUTUR"
  },
  "footer.designed": {
    ES: "DISEÑADO CON AMOR Y AYUDA DE LA IA.",
    EN: "DESIGNED WITH LOVE AND ALITTLE HELP FROM AI.",
    CA: "DISSENYAT AMB AMOR I AJUDA DE LA IA."
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ES");

  const t = (key: string): string => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[language] || entry["ES"];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
