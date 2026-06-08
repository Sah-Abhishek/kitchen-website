// Unsplash imagery. Every usage pairs an image with a warm fallback colour,
// so the layout degrades gracefully if a photo ever fails to load.
const base = "https://images.unsplash.com";
const q = "auto=format&fit=crop&q=80";

// Hero carousel — clean, appetizing food photos shown without any overlay.
export const heroSlides = [
  {
    src: `${base}/photo-1631452180519-c014fe946bc7?${q}&w=1400`,
    caption: "Home-style thali, made fresh daily",
  },
  {
    src: `${base}/photo-1585937421612-70a008356fbe?${q}&w=1400`,
    caption: "Slow-cooked gravies, minimal oil",
  },
  {
    src: `${base}/photo-1567188040759-fb8a883dc6d8?${q}&w=1400`,
    caption: "Tandoor-fresh paneer & sabzis",
  },
  {
    src: `${base}/photo-1606491956689-2ea866880c84?${q}&w=1400`,
    caption: "A spread worth gathering around",
  },
];

export const images = {
  hero: `${base}/photo-1631452180519-c014fe946bc7?${q}&w=2000`, // indian thali overhead
  aboutPlate: `${base}/photo-1596797038530-2c107229654b?${q}&w=1200`, // paratha / breakfast
  parallaxSpice: `${base}/photo-1596040033229-a9821ebd058d?${q}&w=2000`, // spices
  parallaxCurry: `${base}/photo-1585937421612-70a008356fbe?${q}&w=2000`, // curry close-up
  sourcing: `${base}/photo-1542838132-92c53300491e?${q}&w=1400`, // fresh market vegetables
  menuTexture: `${base}/photo-1606491956689-2ea866880c84?${q}&w=2000`, // indian spread
  contact: `${base}/photo-1414235077428-338989a2e8c0?${q}&w=2000`, // warm table setting
  servicesDish: `${base}/photo-1567188040759-fb8a883dc6d8?${q}&w=1200`, // plated meal
};
