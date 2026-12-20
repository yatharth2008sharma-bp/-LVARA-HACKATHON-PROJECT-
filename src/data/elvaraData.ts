export type CollectionKey = 'All' | 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets';

export interface JewelleryCreation {
  id: string;
  name: string;
  category: Exclude<CollectionKey, 'All'>;
  priceEur: number;
  priceFormatted: string;
  image: string;
  alt: string;
  shortDescription: string;
  editorialNote: string;
  metal: string;
  caratWeight: string;
  cut: string;
  setting: string;
  origin: string;
  atelierHours: string;
  sizes: string[];
  sizeLabel: string;
  reference: string;
}

export interface SignatureCollection {
  id: string;
  index: string;
  title: string;
  description: string;
  ctaLabel: string;
  category: Exclude<CollectionKey, 'All'>;
  image: string;
  alt: string;
}

export interface StoryStep {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface SavedEnquiry {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  enquiryType: string;
  collection: string;
  message: string;
}

export interface BagItem {
  creationId: string;
  size: string;
  quantity: number;
}

export const MEDIA = {
  heroPoster:
    'https://lh3.googleusercontent.com/aida/ALJJyrA_pQD9YIdQ6y3kP6y07glMj3n58B7rzNqk5rlYHui-NH-z5WXjjnwtEpaDrZble_-cdldrCwyqp6nfhtKgG2AS5HfQYs0nO7vpQzJK7JdbGPcZwLifFd4Bph-plbxxQ0BsYloABH6p6i2h0zVkbwgW4k0KxKfsfXBYkaP-YcLl-wSWZGQJrvLt5b3xQavpJJ5NWHfjsFLuiA4LDY_gKkqUJnGkEt4rFnFZrOnOs_D_oX7ae8aIdhClg8Y',
  introSculpture:
    'https://lh3.googleusercontent.com/aida/ALJJyrCJHKlME0ZQ58WBtAsVYpyJomZ5NX2hstRSSOMTXyPbnEN6xycTge6kEpXKXSKQw10APfk_eFOvUSgeiLShpo3KemgFKAwZKHk2d1n_kOwwsm5nDSRgN5uOqNkyVxcde4C18JupULHqOnBjKgNQ1kCsknddrQ23J9IsU3K0Buk6BQ9HkhF9h6LNypcpdOCIypkUSI51gW8PRiwDIRpVGsmQ0rirYZXUNqzO7efgGVQrqn5Ns4D3Ne9wSRU',
  storyReveal:
    'https://lh3.googleusercontent.com/aida/ALJJyrDvrp0RqYKESHK8ZgoJpIvagjoCvoE6kpM0cUk8_LGiDWzr2qUIeZvRvXP9O1xEfdwJPOulz54eOGQsXx980e_tjtQOItCzKa6CNmi2lHnmV4wdgtp_DwZ6kYFtyVZdmXiqkiIGPazWeEEAc0oBFzeO-PTMhhiH7iypJ9DJ1uKlGDJoSa0r8lBTK7kOOEvyaz3vTS-v9QTC4F08NaXMr4YB5uutUIKfAO6TJ4NRGPH8dWXpX-vUnPvEsFNi47anww',
  craftMacro:
    'https://lh3.googleusercontent.com/aida/ALJJyrCObvpgAtcGAkNKqnp3wsA-5M3ru2X3VQxeUibM5GhTUdWy2jXYYhXOFkd29bZkDEHjN0CY14gDyhHRD-JM6LCtDsFl_SXnwWzbYf_QC3x0eQJuvTEj_GY76EdWkFIu5inFP4GRH9zHrRFSjpnPy4KFHVZbS9cN1cCLLJdtPKXmktQ90s6gHuvG-2L3cuDaXnsCpLTwlsDNHer2pEluKQULmEn2YHjLBntb7Sp1qsjydauARNQ',
  campaignEditorial:
    'https://lh3.googleusercontent.com/aida/ALJJyrB56i3lEpXs7_h2dhh2b3H04bbRdOTyNytgfTHPKleouoI2wphXVWQKplHrZB7l21jd5bi7K4ikFsvCIPUPh0cfkZ2nkTW3A_1HwR1rlJ7ZB8bxqfy-tsF_HKXCSKvUCsJTAFeVxGaJc-g5fZ1qTy8-Ijbz7USiv4wkbKPUMAhwRkjeIBdpzc5_JeY2t5WE8u-DgQDSPYdPH6R5Aoh9MPX14xpVEeguWsKfhK6WjYmWEpNeP-nP0UX7PQo2pl0',
  contactSalon:
    'https://lh3.googleusercontent.com/aida/ALJJyrBlV1v17qQYfniggcwtwlaUzoyeWbbaIzeGqwdViXi4-IAbiYnY1NrAdqOPjJPlScSXTuHTXuYSAaA_NH0lxgQzN354ZhBIfHkEwam8TSnvz6VwlCIdAzu-Os6TWoPTzRhABpMqfmlOysEo337cuVKrR_55eZXv_6Vm1KaU9BlMh97c9f6o0ve96toBjXnlAEJ5De72y2CHpMbtDMJJBmRbVdINSNqGBV4MBbriUOohbLNVIzPIEv0',
} as const;

export const SIGNATURE_COLLECTIONS: SignatureCollection[] = [
  {
    id: 'ring-edit',
    index: '01 — Collection',
    title: 'THE RING EDIT',
    description: 'Luxury diamond rings and exceptional statement rings.',
    ctaLabel: 'View Ring Creations',
    category: 'Rings',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAGBzA3V-h1XS940x76cJYfjkakAnhcbkS9ftP6Jd9vL_bQ4vv2auvGq9YJ4WHISWVBkh2v4ihSHd0maIWr_1du8PYCvq1hu_ALblGO_L78lp99zpt6quB0jhUKntkHQRPoFpiOe7qJ_ZcFngHTakC4H2VSDKAzPcRA6UNanwbV245BjuuH40TzfJXl8LceldIEi3_lUsS1bennF9bePQGqMhoJWU_94Sp6QyK6mLGHoWkir0GUkiWU-P2q',
    alt: '01 — The Ring Edit: Luxury diamond solitaire and statement rings',
  },
  {
    id: 'necklace-stories',
    index: '02 — Collection',
    title: 'NECKLACE STORIES',
    description: 'Elegant necklaces, pendants and refined statement pieces.',
    ctaLabel: 'Explore Necklaces',
    category: 'Necklaces',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCE5-nt8SmNFKwnZCjEBENQFd-_gH0LtkiZ9jLmfl7r1Dba_CCCJWJoyeilZuxkgPUnuD1Kkl-rDFWEVkJefdWdNyrrTzL7oM4yMYVYt-MXYO09X93ngOPJZnkDcGyEKysCrDCm2t78Jm9UZxa2DPJ7BPGWO1vkAGOKrOQ0yphc9fZHJlHzXAL6z-xFtMkSKQdS50MnKjgGjojYhHviezV_oloWSsTA-j5gmQFkfdwZXtUIg7cpCHUSIF-0DUJBpg',
    alt: '02 — Necklace Stories: Diamond rivière and pendant necklaces',
  },
  {
    id: 'earring-collection',
    index: '03 — Collection',
    title: 'THE EARRING COLLECTION',
    description: 'Timeless earrings with contemporary elegance.',
    ctaLabel: 'Discover Earrings',
    category: 'Earrings',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCxxtwGIzr_Ll26DHliumQYG4yaiWoctOQCMz9auvlP3-XmRHTpN-AEnTjF2YCcC2xA0G_uu-rqXmODP0pT5Shfshux2xz6pXJx4gxgCqBSLhAkmJYMzH2BXhpbf2-lYR9z9eh2vCl7j53Ra7LR26PcW4EZm1c8GetXNEV6y6i2lOb2rvSqaTFMACvL5vPTtsh4VzAg0wVnJm1rHxcyhPT2Bo9yoRpMlQgytgB1F_m64-UORCfHWN9R425FWhdb',
    alt: '03 — The Earring Collection: Cascading diamond drop earrings',
  },
  {
    id: 'bracelet-bangles',
    index: '04 — Collection',
    title: 'BRACELET & BANGLES',
    description: 'Beautifully crafted bracelets and sophisticated wristwear.',
    ctaLabel: 'Explore Wristwear',
    category: 'Bracelets',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDlEupRNuF8tJ2FwjEyBPPIgpNRpQ8M8aIH6NNIKLJYBDEFN1s9VGcUrGH5pKxN8LfuLXVwo4aswWLK50pcS5FTo-KG33t1-nsk8AtxK3zH_gSAeB6qnEXFAyNl7YRMZsmWAkNr95ZcOuiRptYk1pzjd1kEU2_jMLc-yfqx6psz5rwZfyFRbyC-lKx5UVwnO5tQPCmDVjWdBl9rCqhfV0LGSr3ycLnMgfOslFcc6LQvsf97Nsd8x50Sr3de55Q3oQ',
    alt: '04 — Bracelet & Bangles: Diamond tennis bracelets and platinum bangles',
  },
];

export const HIGH_JEWELLERY: JewelleryCreation[] = [
  {
    id: 'celestia-ring',
    name: 'The Celestia Diamond Ring',
    category: 'Rings',
    priceEur: 18400,
    priceFormatted: '€18,400',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBgAcxT5clJIVOkmxFvcphan28b5HSVI4yQ8EoKlgPEFiXIe02oMCS39y3swK8M9wULsZXp-hkMyYfSdi8u-Qut3Vml0m1mrEbXskz_VlGeCH6cbox07P0am7z7Oo4iQ-e_mA2KsEtNz3VdyqaF0LtfUjj36yWNVYWUxpoVKOJ7MNvOCLDPi5eOV8dPoPpZsKB-l9qzej_di9COvh2JMGzv9SjiuSFwuYHp43RTl4QDDwn1O1ToxACQDaiP',
    alt: 'The Celestia Diamond Ring',
    shortDescription:
      'Hand-forged platinum solitaire crowned with a 2.40ct oval-cut diamond and architectural pavé gallery.',
    editorialNote:
      'Sculpted to elevate light from every angle, The Celestia balances a razor-fine tapered shank with an open cathedral basket that bathes the central stone in natural brilliance.',
    metal: 'Platinum 950',
    caratWeight: '2.40 ct center · 0.36 ct pavé',
    cut: 'Oval Brilliant, D / VVS1',
    setting: 'Four-claw micro-pavé gallery',
    origin: 'Conflict-free, GIA certified',
    atelierHours: '64 hours',
    sizes: ['49', '50', '52', '54', '56'],
    sizeLabel: 'Ring Size (EU)',
    reference: 'ELV-RG-0104',
  },
  {
    id: 'aurora-pendant',
    name: 'The Aurora Pendant',
    category: 'Necklaces',
    priceEur: 12900,
    priceFormatted: '€12,900',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC2mRjXtiuGMPSBYc7iuiNdpz0Ouiw_I01z9am_XtkKr2NVyQR8SVro3EblSefgiUhFLHE-F7o1hcSwiFvE2erD9ipytziYbQGciUDxR6MfM8cPrGUZ7INvQOvtC7-U2ORLeFCivAQidpDitKGFyIAMYkFph8C71Wcw9lj5ejSaiY4bpG82GMJ6GbTXSVwWHCi4ny20UQyucX6KVqkTxn4oUyeSx2uzsQzLkMo90LUjxLuF77g1PusfGQ',
    alt: 'The Aurora Pendant',
    shortDescription:
      'A luminous pear-cut diamond suspended from a whisper-thin platinum chain, capturing lavender-hour light.',
    editorialNote:
      'Poised at the hollow of the throat, The Aurora Pendant pairs fluid balance with knife-edge platinum framing so the diamond appears effortlessly afloat.',
    metal: 'Platinum 950',
    caratWeight: '1.65 ct pear-cut solitaire',
    cut: 'Pear Brilliant, E / IF',
    setting: 'Articulated gallery bail',
    origin: 'Conflict-free, GIA certified',
    atelierHours: '42 hours',
    sizes: ['40 cm', '42 cm', '45 cm'],
    sizeLabel: 'Chain Length',
    reference: 'ELV-NK-0208',
  },
  {
    id: 'etoile-earrings',
    name: 'The Étoile Drop Earrings',
    category: 'Earrings',
    priceEur: 15600,
    priceFormatted: '€15,600',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDUWLapK8q7S2iWIjgD2XgOz9F1fC8AHl60E9u5DKAimfcsTYwc1D83t_tCy_dNXDh8QqxK6_lruAMKAAFcUl1L_v-OrnNlHShEJZo7wWHVCn2sX9DsKRUREBJxt9iYfvdwK6Lf1i1Da6D07KP7odF5M8mpwjMfPs3H0_uylzDjGHhL55Zkl0oFAAlMpSkvqWzqzfl-FT0YQssLCJh1u18j8kTcUmK0UgiiG8K9IZFIe3uR4QRVtqui',
    alt: 'The Étoile Drop Earrings',
    shortDescription:
      'Symmetrical star-cut diamond clusters articulated in 18k white gold for fluid, celestial movement.',
    editorialNote:
      'Engineered with concealed micro-hinges between each diamond motif, The Étoile responds to the gentlest turn of the head with hushed scintillation.',
    metal: '18k White Gold',
    caratWeight: '3.10 ct total weight',
    cut: 'Star & Marquise Brilliant, D / VVS2',
    setting: 'Articulated tension cluster',
    origin: 'Conflict-free, GIA certified',
    atelierHours: '78 hours',
    sizes: ['One Size'],
    sizeLabel: 'Format',
    reference: 'ELV-ER-0312',
  },
  {
    id: 'solenne-bracelet',
    name: 'The Solenne Tennis Bracelet',
    category: 'Bracelets',
    priceEur: 24200,
    priceFormatted: '€24,200',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBHO4z92ZTd7AVpakOGFSYcfGc2SBVjkzoWc4Giaff2WT57il_mJwh2fOUK_3PnuHhTRORPul5KtVRl2jVwItZNylEvmkqp_dJGZPhdtkFtIcpMwEEkYYMBeW_xbgICFmIeIffVw-aaxMq2gFmmcH1e5Dx_RZZ61wMmmpvbO3QiIRj_bUt-tTjF7KCGPDsx3ekbVkZ5KT2nhMlJYQgkawgEti5r1ppslrDXwcxkAfvXfFcPyKco-uSyrEY',
    alt: 'The Solenne Tennis Bracelet',
    shortDescription:
      'Forty-eight calibrated emerald-cut diamonds set in seamless articulated platinum links.',
    editorialNote:
      'Each stone in The Solenne is matched by hand under north-facing daylight to achieve an unbroken ribbon of cool fire around the wrist, secured by a flush double-safety clasp.',
    metal: 'Platinum 950',
    caratWeight: '6.80 ct total weight',
    cut: 'Emerald Step-Cut, E / VVS1',
    setting: 'Low-profile four-prong bar',
    origin: 'Conflict-free, GIA certified',
    atelierHours: '112 hours',
    sizes: ['16 cm', '17 cm', '18 cm'],
    sizeLabel: 'Wrist Length',
    reference: 'ELV-BR-0419',
  },
];

export const STORY_STEPS: StoryStep[] = [
  {
    id: 'light',
    index: '01 — Light & Refraction',
    title: 'Light & Refraction',
    description:
      'Each facet is angled to awaken silver and champagne-gold brilliance under soft twilight.',
  },
  {
    id: 'silhouette',
    index: '02 — Sculpted Silhouette',
    title: 'Sculpted Silhouette',
    description:
      'Fluid platinum architecture engineered to rest effortlessly against the collarbone.',
  },
  {
    id: 'poise',
    index: '03 — Eternal Poise',
    title: 'Eternal Poise',
    description:
      'A finished high-jewellery creation conceived to transcend seasons and generations.',
  },
];

export const CRAFTSMANSHIP_PILLARS = [
  {
    title: 'PRECISION',
    description: 'Every detail matters.',
  },
  {
    title: 'ARTISTRY',
    description: 'Beauty shaped with imagination.',
  },
  {
    title: 'TIMELESSNESS',
    description: 'Creations beyond passing trends.',
  },
];

export function formatEur(amount: number): string {
  return `€${amount.toLocaleString('en-US')}`;
}
