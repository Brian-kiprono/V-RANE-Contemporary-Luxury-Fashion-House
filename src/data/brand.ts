import type { MediaAsset } from '../types';

export const VERIFIED_PHOTOS = {
  heroLimestone: '/src/assets/images/hero_limestone_original.webp',
  womensTailoring: '/src/assets/images/womens_tailoring_full.webp',
  mensOuterwear: '/src/assets/images/mens_outerwear_full.webp',
  leatherBag: '/src/assets/images/leather_bag_opt.webp',
  knitwearDetail: '/src/assets/images/knitwear_detail_opt.webp',
  atelierMaison: '/src/assets/images/atelier_maison_full.webp',
  womenSilkDress: '/src/assets/images/women_silk_column_editorial.webp',
  womenIvoryKnit: '/src/assets/images/women_ivory_knit_editorial.webp',
  menMerinoKnit: '/src/assets/images/men_merino_knit_editorial.webp',
  womenArchiveJacket: '/src/assets/images/women_archive_jacket_editorial.webp',
  accessoriesModel: '/src/assets/images/accessories_editorial_model.webp',
} as const;

export const BRAND_INFO = {
  name: 'VÉRANE',
  tagline: 'Architecture of Quiet Form',
  announcement: 'Autumn–Winter 2026 Collection · Complimentary Worldwide Courier Dispatch',
  headquarters: '14 Rue de Turenne, 75004 Paris',
  ateliers: [
    'Paris — Tailoring & Pattern Archive',
    'Milan — Vegetable-Tanned Leather',
    'Kyoto — Raw Silk & Merino Looms',
  ],
  email: 'atelier@verane-maison.example',
  phone: '+33 1 42 78 90 14',
  hours: 'Monday – Saturday, 10:00 – 19:00 CET',
  philosophy:
    'VÉRANE approaches clothing as habitable architecture. Stripping away ornament, each garment is constructed around weight, tension, and uninterrupted line—crafted in small numbered runs from undyed merino, double-faced wool, and matte calfskin.',
  storyParagraphs: [
    'Founded as a conceptual tailoring studio between Paris and Kyoto, VÉRANE rejects seasonal spectacle in favor of permanent form. Every silhouette begins on raw linen canvas, draped without rigid interfacing so fabric responds naturally to movement.',
    'Our monochromatic vocabulary—obsidian, chalk, warm limestone, and ash—allows texture, stitch density, and proportion to carry the visual weight traditionally delegated to color.',
    'Each collection is issued as an archival chapter. Pattern blocks evolve incrementally across seasons, allowing pieces acquired years apart to coexist within a single coherent wardrobe.',
  ],
  atelierHeroMedia: {
    id: 'maison-atelier-hero',
    src: VERIFIED_PHOTOS.atelierMaison,
    alt: 'VÉRANE Parisian couture master tailor pinning ivory muslin onto a linen dress form in bright studio light',
    objectPosition: '50% 15%',
    aspectRatio: '16:9',
  } satisfies MediaAsset,
};
