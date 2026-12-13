import { project_cards } from "@data/Data.json";

export const cards = project_cards.map((item) => ({
  title: item.title,
  tech: item.description,
  src: item.src,
  icon: item.icon || null,
  content: item.content,
  link: item.ctaLink || null,
  isPrivate: !item.ctaLink,
  // Shown on the disabled button when there is no link (defaults to "Private repository")
  linkNote: item.ctaText && item.ctaText !== "Repo is Private" ? item.ctaText : null,
}));
