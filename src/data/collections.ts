import type { Collection } from '../types';
import { VERIFIED_PHOTOS } from './brand';

export const COLLECTIONS: Collection[] = [
  {
    id: 'col-aw26',
    slug: 'autumn-winter-2026',
    name: 'Autumn–Winter 2026: Form & Void',
    season: 'Autumn–Winter 2026',
    subtitle: 'Architectural coats, raw-edge tailoring, and undyed merino volumes.',
    description:
      'Photographed inside monumental limestone halls, Autumn–Winter 2026 examines how heavy double-faced wool, raw tussah silk, and pebble-grain calfskin carve stillness out of empty architectural space.',
    heroImage: {
      id: 'col-aw26-hero',
      src: VERIFIED_PHOTOS.heroLimestone,
      alt: 'Model in ivory wool overcoat inside monumental limestone hall',
      objectPosition: '70% 16%',
      aspectRatio: '16:9',
    },
    secondaryImage: {
      id: 'col-aw26-sec',
      src: VERIFIED_PHOTOS.womenIvoryKnit,
      alt: 'Model wearing undyed ecru merino knitwear',
      objectPosition: '50% 14%',
      aspectRatio: '3:4',
    },
    productSlugs: [
      'limestone-double-faced-overcoat',
      'deconstructed-obsidian-atelier-blazer',
      'charcoal-cashmere-trench',
      'monolith-calfskin-tote',
      'raw-ecru-cable-merino-cardigan',
      'draped-raw-silk-column-dress',
    ],
  },
  {
    id: 'col-women',
    slug: 'womens-ready-to-wear',
    name: "Women's Ready-to-Wear",
    season: 'Permanent & Seasonal Edit',
    subtitle: 'Uncanvassed tailoring, bias-cut raw silk, and enveloping outerwear.',
    description:
      'Defined by elongated proportions and exposed atelier handwork, VÉRANE womenswear pairs severe obsidian tailoring with tactile ivory wool and unbleached silk.',
    heroImage: {
      id: 'col-women-hero',
      src: VERIFIED_PHOTOS.womensTailoring,
      alt: "Model wearing VÉRANE Women's Ready-to-Wear obsidian blazer and wide pleated trousers",
      objectPosition: '50% 12%',
      aspectRatio: '3:4',
    },
    secondaryImage: {
      id: 'col-women-sec',
      src: VERIFIED_PHOTOS.womenSilkDress,
      alt: 'Model wearing floor-skimming draped raw silk column dress',
      objectPosition: '50% 15%',
      aspectRatio: '3:4',
    },
    productSlugs: [
      'deconstructed-obsidian-atelier-blazer',
      'limestone-double-faced-overcoat',
      'raw-ecru-cable-merino-cardigan',
      'draped-raw-silk-column-dress',
      'muslin-canvas-atelier-jacket',
      'atelier-no14-merino-silk-edition',
    ],
  },
  {
    id: 'col-men',
    slug: 'mens-ready-to-wear',
    name: "Men's Ready-to-Wear",
    season: 'Autumn–Winter 2026',
    subtitle: 'Disciplined melton coats, fine-gauge merino, and worsted trousers.',
    description:
      'Built around severe rectilinear shoulders and heavy brushed cashmere-wool melton, the men’s wardrobe strips everyday tailoring back to clean line and endurance.',
    heroImage: {
      id: 'col-men-hero',
      src: VERIFIED_PHOTOS.mensOuterwear,
      alt: "Model wearing VÉRANE Men's charcoal cashmere trench in travertine courtyard",
      objectPosition: '50% 12%',
      aspectRatio: '3:4',
    },
    secondaryImage: {
      id: 'col-men-sec',
      src: VERIFIED_PHOTOS.menMerinoKnit,
      alt: 'Model wearing fine-gauge black merino rollneck and charcoal trousers',
      objectPosition: '50% 12%',
      aspectRatio: '3:4',
    },
    productSlugs: [
      'charcoal-cashmere-trench',
      'merino-architectural-turtleneck',
      'atelier-leather-document-folio',
    ],
  },
  {
    id: 'col-acc',
    slug: 'accessories',
    name: 'Leather Goods & Accessories',
    season: 'Milan Leather Atelier',
    subtitle: 'Vegetable-tanned calfskin volumes and milled gunmetal hardware.',
    description:
      'Constructed in Milan using full-grain French hides without synthetic stiffeners, VÉRANE leather objects soften and deepen with decades of carry.',
    heroImage: {
      id: 'col-acc-hero',
      src: VERIFIED_PHOTOS.accessoriesModel,
      alt: 'Model wearing matte black calfskin belt and holding leather document portfolio',
      objectPosition: '50% 12%',
      aspectRatio: '3:4',
    },
    secondaryImage: {
      id: 'col-acc-sec',
      src: VERIFIED_PHOTOS.leatherBag,
      alt: 'Monolith Structured Calfskin Tote on raw travertine plinth',
      objectPosition: '50% 50%',
      aspectRatio: '4:3',
    },
    productSlugs: [
      'monolith-calfskin-tote',
      'atelier-leather-document-folio',
    ],
  },
  {
    id: 'col-atelier',
    slug: 'atelier-editions',
    name: 'Atelier Numbered Editions',
    season: 'Archival Release',
    subtitle: 'Small-batch pattern studies crafted directly in our Rue de Turenne workroom.',
    description:
      'Numbered garments translating raw muslin toiles and undyed Kyoto looms directly into wearable archival pieces.',
    heroImage: {
      id: 'col-atelier-hero',
      src: VERIFIED_PHOTOS.womenArchiveJacket,
      alt: 'Model wearing chalk-white gabardine Atelier Edition suit in Parisian studio',
      objectPosition: '50% 14%',
      aspectRatio: '3:4',
    },
    secondaryImage: {
      id: 'col-atelier-sec',
      src: VERIFIED_PHOTOS.atelierMaison,
      alt: 'Paris couture master tailor pinning ivory muslin on dress form',
      objectPosition: '50% 15%',
      aspectRatio: '16:9',
    },
    productSlugs: [
      'muslin-canvas-atelier-jacket',
      'atelier-no14-merino-silk-edition',
      'draped-raw-silk-column-dress',
      'limestone-double-faced-overcoat',
    ],
  },
];
