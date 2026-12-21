export type Tone = "olive" | "emerald" | "geode" | "amber" | "onyx" | "walnut";

export type CollectionMeta = {
  slug: string;
  tone: Tone;
};

export const collections: CollectionMeta[] = [
  { slug: "dining-river-tables", tone: "olive" },
  { slug: "serving-trays-boards", tone: "emerald" },
  { slug: "wall-art-geodes", tone: "geode" },
  { slug: "home-bar-accents", tone: "amber" },
];

export function getCollectionMeta(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export const WHATSAPP_NUMBER = "905359285805";

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export function productPageUrl(locale: string, slug: string) {
  return `${siteUrl()}/${locale}/products/${slug}`;
}

export function whatsappHref(message: string, linkUrl?: string) {
  // Appending a link (the product page, not the image) lets the recipient
  // tap straight through to the product instead of just seeing a photo.
  const fullMessage = linkUrl ? `${message}\n${linkUrl}` : message;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
}
