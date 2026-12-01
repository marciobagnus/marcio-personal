export type Category =
  "Industria" | "Backend" | "IoT" | "Exploración" | "IA académica";
export type ProjectSlug =
  | "bagnus-platform"
  | "loomarq"
  | "quasar"
  | "esp32-iot-web-server"
  | "cinematica-robotica"
  | "computer-vision-metrology"
  | "nlp-ticket-classification";
export type Project = {
  slug: ProjectSlug;
  category: Category;
  tags: string[];
  year?: number;
  github?: string;
  website?: string;
  visual:
    "platform" | "loomarq" | "quasar" | "esp32" | "robot" | "vision" | "nlp";
  pipeline?: "vision";
};
// Shared facts only. Editorial copy lives in content/i18n.
export const projects: Project[] = [
  {
    slug: "bagnus-platform",
    category: "Industria",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    github: "https://github.com/marciobagnus/bagnus-platform",
    website: "https://bagnus-platform-pilot.vercel.app",
    visual: "platform",
  },
  {
    slug: "esp32-iot-web-server",
    category: "IoT",
    tags: ["ESP32", "Arduino", "C++", "HTTP"],
    github: "https://github.com/marciobagnus/esp32-iot-web-server",
    visual: "esp32",
    year: 2024,
  },
  {
    slug: "cinematica-robotica",
    category: "Exploración",
    tags: ["Octave", "Robótica", "Simulación"],
    github: "https://github.com/marciobagnus/proyecto_robotica",
    visual: "robot",
  },
  {
    slug: "quasar",
    category: "Backend",
    tags: ["Go", "API REST", "Trilateración"],
    github: "https://github.com/marciobagnus/quasar",
    visual: "quasar",
  },
  {
    slug: "loomarq",
    category: "Industria",
    tags: ["Digitalización", "Manufactura", "Web"],
    github: "https://github.com/marciobagnus/loomarq-web",
    website: "https://getloomarq.com",
    visual: "loomarq",
  },
  {
    slug: "computer-vision-metrology",
    category: "IA académica",
    tags: ["Fiji / ImageJ", "Visión artificial", "Metrología en píxeles"],
    year: 2026,
    visual: "vision",
    pipeline: "vision",
  },
  {
    slug: "nlp-ticket-classification",
    category: "IA académica",
    tags: ["Orange Data Mining", "Voyant Tools", "AntConc", "NLP"],
    year: 2026,
    visual: "nlp",
  },
];
