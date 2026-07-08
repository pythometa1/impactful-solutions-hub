import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";

export type ProjectCategory =
  | "Creative Design"
  | "Website"
  | "Reels"
  | "SEO"
  | "Performance Marketing";

export type Project = {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  cover: string;
  size: "sm" | "md" | "lg" | "wide" | "tall";
  metric: string;
  summary: string;
  services: string[];
};

export const projects: Project[] = [
  {
    id: "aureal-skin",
    title: "Bottling a ritual",
    client: "Aureal Skin",
    category: "Creative Design",
    cover: work1,
    size: "tall",
    metric: "+218% brand recall",
    summary: "A full identity refresh and campaign for a clean-beauty brand entering Tier-1 retail.",
    services: ["Brand Kit Design", "Graphics Designing", "Social Media Marketing"],
  },
  {
    id: "tiffin-street",
    title: "Home food, city famous",
    client: "Tiffin Street",
    category: "Performance Marketing",
    cover: work2,
    size: "wide",
    metric: "3.4x ROAS in Q1",
    summary: "Meta and Google campaigns that scaled a D2C food brand from ₹6L to ₹22L monthly revenue.",
    services: ["Performance Marketing", "Creative Design"],
  },
  {
    id: "northline-analytics",
    title: "From invisible to indexed",
    client: "Northline Analytics",
    category: "SEO",
    cover: work3,
    size: "md",
    metric: "+312% organic traffic",
    summary: "Topical authority + technical rebuild for a B2B SaaS product in the analytics space.",
    services: ["SEO", "AEO", "Website Development"],
  },
  {
    id: "lin-atelier",
    title: "Slow fashion, fast conversions",
    client: "Lin Atelier",
    category: "Website",
    cover: work4,
    size: "tall",
    metric: "+91% conversion rate",
    summary: "A headless Shopify build and content system for a sustainable ready-to-wear label.",
    services: ["E-Commerce Development", "Brand Kit Design"],
  },
  {
    id: "hearth-studio",
    title: "A studio site that sells the studio",
    client: "Hearth Studio",
    category: "Website",
    cover: work5,
    size: "wide",
    metric: "+47% inbound leads",
    summary: "Marketing site, CMS and analytics for an architecture practice building its own inbound engine.",
    services: ["Website Development", "SEO"],
  },
  {
    id: "moonset-films",
    title: "Reels that opened a category",
    client: "Moonset Films",
    category: "Reels",
    cover: work6,
    size: "md",
    metric: "12M+ organic views",
    summary: "Original short-form series for a film equipment rental brand — six weeks, thirty reels.",
    services: ["Video Production", "Social Media Marketing"],
  },
];
