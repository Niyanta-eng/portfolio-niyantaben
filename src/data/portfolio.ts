import projectKora from "@/assets/project-kora.jpg";
import projectSolis from "@/assets/project-solis.jpg";
import projectMeridian from "@/assets/project-meridian.jpg";
import heroStudio from "@/assets/hero-studio.jpg";

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  summary: string;
  overview: string;
  role: string;
  deliverables: string[];
  outcome: string;
  image: string;
}

export const HERO_IMAGE = heroStudio;

export const PROJECTS: Project[] = [
  {
    slug: "kora-living",
    title: "Kora Living",
    category: "Product Design",
    year: "2026",
    client: "Kora Architecture",
    summary: "A calm residential companion app for booking studio spaces and tracking interior builds.",
    overview:
      "Kora needed a digital experience that matched the quiet restraint of their physical spaces. I redesigned the end-to-end member journey, simplifying space reservations and project milestones into a single tactile interface.",
    role: "Lead Product Designer",
    deliverables: ["Design System", "iOS & Web App", "Interactive Prototypes"],
    outcome: "Reduced booking drop-off by 38% within the first quarter after launch.",
    image: projectKora,
  },
  {
    slug: "solis-botanicals",
    title: "Solis Botanicals",
    category: "Brand Identity",
    year: "2025",
    client: "Solis Apothecary",
    summary: "Tactile packaging, typography system, and e-commerce direction for a small-batch skincare line.",
    overview:
      "Built from the ground up for a founder-led apothecary, the Solis identity pairs uncoated cotton stocks with restrained serif typography and a sunlit digital storefront.",
    role: "Brand & Art Director",
    deliverables: ["Visual Identity", "Packaging Suite", "E-Commerce Direction"],
    outcome: "Sold out the inaugural 4,000-unit run in six weeks.",
    image: projectSolis,
  },
  {
    slug: "meridian-archive",
    title: "Meridian Archive",
    category: "Editorial & Web",
    year: "2025",
    client: "Meridian Cultural Foundation",
    summary: "Digital exhibition catalogue and print monograph for an annual architecture retrospective.",
    overview:
      "Translating a 240-page exhibition catalogue to the web required a grid that honored photographic pacing while staying fast and readable on phones.",
    role: "Editorial Designer",
    deliverables: ["Digital Archive", "Exhibition Monograph", "Typography System"],
    outcome: "Featured in three international design annuals with 42k+ archive readers.",
    image: projectMeridian,
  },
];

export const CAPABILITIES = [
  { title: "Product Design", description: "End-to-end web and mobile interfaces, design systems, and prototypes." },
  { title: "Brand Identity", description: "Visual systems, typography, packaging, and art direction for modern studios." },
  { title: "Editorial & Web", description: "Story-driven websites, digital catalogues, and launch experiences." },
];

export const EXPERIENCE = [
  { period: "2024 — Present", role: "Independent Product & Brand Designer", place: "Studio Niyanta" },
  { period: "2022 — 2024", role: "Senior Product Designer", place: "Atelier Digital" },
  { period: "2020 — 2022", role: "Brand & UI Designer", place: "Northwind Creative" },
];