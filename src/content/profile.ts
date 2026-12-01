import { es } from "./i18n/es";

// Contact and professional facts are shared between languages.
export const profile = {
  name: "Marcio Bagnus",
  email: "marciobagnus@gmail.com",
  location: "Córdoba, Argentina",
  github: "https://github.com/marciobagnus",
  linkedin: "https://www.linkedin.com/in/marciobagnus/",
  description: es.seo.description,
  tagline: "Ingeniería con mirada humana.",
};
export const experience = [
  {
    id: "bagnus",
    start: "2026-09",
    end: "2026-11",
    company: "Máquinas Bagnus",
  },
  {
    id: "libellula",
    start: "2023-07",
    end: "2023-12",
    company: "Libellula Software",
  },
  {
    id: "mercadolibre",
    start: "2021-09",
    end: "2023-01",
    company: "Mercado Libre",
  },
  {
    id: "municipality",
    start: "2016-08",
    end: "2021-03",
    company: "Municipalidad de Córdoba / CIDS",
  },
  {
    id: "iveco",
    start: "2012-08",
    end: "2014-01",
    company: "Iveco",
  },
] as const;
export const curiosities = [
  {
    number: "01",
    kind: "music",
  },
  {
    number: "02",
    kind: "mind",
  },
  {
    number: "03",
    kind: "books",
  },
  {
    number: "04",
    kind: "nature",
  },
  {
    number: "05",
    kind: "cinema",
  },
  {
    number: "06",
    kind: "italy",
  },
] as const;
