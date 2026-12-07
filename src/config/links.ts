/**
 * Único lugar de los enlaces del sitio.
 * Las cadenas vacías quedan sin destino hasta que se configure la URL real.
 */
export const links: {
  agenda: string;
  instagram: string;
  linkedin: string;
  solicitar: {
    marketing: string;
    chatbots: string;
    rebranding: string;
  };
} = {
  agenda: "",
  instagram: "https://www.instagram.com/huidobrodigital/",
  linkedin: "https://www.linkedin.com/company/huidobro-digital/",
  solicitar: {
    marketing: "",
    chatbots: "",
    rebranding: "",
  },
};

export const sections = {
  portada: "portada",
  soluciones: "soluciones",
  proceso: "como-trabajamos",
  confianza: "confianza",
  founder: "founder",
} as const;

export type SectionId = keyof typeof sections;
export type Experience = "d" | "m";

export function sectionHref(experience: Experience, section: SectionId) {
  return `#${experience}-${sections[section]}`;
}

export function sectionDomId(experience: Experience, section: SectionId) {
  return `${experience}-${sections[section]}`;
}
