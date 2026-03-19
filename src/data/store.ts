/* Noren store data — demo products and site configuration. */

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameJp: string;
  category: string;
  categoryJp: string;
  price: number;
  compareAtPrice?: number;
  isNew: boolean;
  featured: boolean;
  badge?: string;
  shortDescription: string;
  description: string;
  story: string;
  details: string[];
  materials: string[];
  /** Gradient or colour used as placeholder when no photo is available. */
  artGradient: string;
  /** Japanese character used as art placeholder. */
  artKanji: string;
  related?: string[];
}

export function formatPrice(cents: number, currency = 'JPY'): string {
  if (currency === 'JPY') {
    return `¥${cents.toLocaleString()}`;
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(cents / 100);
}

export const siteName = '暖簾 Noren';
export const siteTagline = 'Japanese goods for everyday life.';
export const siteDescription =
  'Noren brings Japanese craft goods — tableware, textiles, everyday tools — to a modern online shop. Aizome indigo, natural linen, and quiet rituals for your home.';

export const navLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'Categories', href: '/shop#categories' },
  { label: 'About', href: '/about' },
];

export const footerLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'Care Guides', href: '/about#care' },
  { label: 'Contact', href: '/about#contact' },
];

export const categories = [
  { slug: 'tableware', label: 'Tableware', labelJp: '食器' },
  { slug: 'textiles',  label: 'Textiles',  labelJp: '布'   },
  { slug: 'crafts',    label: 'Crafts',    labelJp: '工芸' },
  { slug: 'food',      label: 'Food',      labelJp: '食'   },
];

export const products: Product[] = [
  {
    id:    'NR-01',
    slug:  'ichimatsu-teacup',
    name:  'Ichimatsu Teacup',
    nameJp: '市松ティーカップ',
    category: 'Tableware',
    categoryJp: '食器',
    price: 3200,
    isNew: true,
    featured: true,
    badge: '新作',
    shortDescription: 'Hand-turned stoneware teacup with a checkerboard ichimatsu glaze pattern on a warm cream base.',
    description:
      'Thrown on the wheel by a third-generation potter in Tamba, this teacup pairs the warmth of iron-rich Tamba clay with a precise ichimatsu glaze applied by hand. The squared dot pattern evokes traditional textile design translated into ceramics.',
    story:
      'The ichimatsu checkerboard has been a Japanese design motif since the Edo period, named after a kabuki actor famed for wearing such a pattern. We asked our potter to render it in glaze rather than fabric — the result is a cup that tells a cultural story with every morning brew.',
    details: [
      'Hand-thrown and hand-glazed',
      'Capacity: approx. 180ml',
      'Safe for dishwasher (top rack) and microwave',
      'Slight variations in pattern are a feature, not a flaw',
    ],
    materials: ['Tamba stoneware clay', 'Iron oxide glaze', 'Celadon glaze'],
    artGradient: 'linear-gradient(145deg, #d8cfc4 0%, #9e8e7e 50%, #4a3e33 100%)',
    artKanji: '食',
    related: ['kasuri-linen-tray', 'kumiko-chopstick-set'],
  },
  {
    id:    'NR-02',
    slug:  'kasuri-linen-tray',
    name:  'Kasuri Linen Tray',
    nameJp: '絣リネントレー',
    category: 'Textiles',
    categoryJp: '布',
    price: 8400,
    isNew: false,
    featured: true,
    shortDescription: 'A woven kasuri-dyed linen tray for your desk or dressing table. Traditional ikat resist-dye in aizome indigo.',
    description:
      'Woven on a hand loom in Niigata using kasuri (ikat) resist-dyeing, this linen tray organises your desk or dressing table with a gentle textile warmth. The kasuri pattern creates natural irregularities in the indigo dye that make each piece unique.',
    story:
      'Kasuri weaving requires planning the pattern before dyeing — the threads are bound at precise intervals, then dyed, unwound, and woven so the pattern emerges from the interplay of dyed and undyed threads. It is an act of patience and trust.',
    details: [
      'Hand-woven kasuri linen',
      'Size: 30 × 20 cm',
      'Linen-stiffened with natural sizing — wipe clean with a damp cloth',
      'Pattern placement varies per piece',
    ],
    materials: ['Hand-woven linen', 'Natural indigo dye (aizome)'],
    artGradient: 'linear-gradient(145deg, #c4d0d8 0%, #4a6e8e 50%, #1f3a5f 100%)',
    artKanji: '布',
    related: ['ichimatsu-teacup', 'noren-cotton-doorway'],
  },
  {
    id:    'NR-03',
    slug:  'kumiko-chopstick-set',
    name:  'Kumiko Chopstick Set',
    nameJp: '組子箸セット',
    category: 'Crafts',
    categoryJp: '工芸',
    price: 6800,
    isNew: false,
    featured: true,
    shortDescription: 'A pair of lacquered chopsticks with kumiko joinery patterns inlaid at the grip. Presented in a paulownia wood box.',
    description:
      'Crafted in Wakayama by a lacquerware specialist with twenty years of experience, these chopsticks feature a kumiko geometric inlay at the grip — tiny pieces of contrasting wood fitted together without nails or glue. A functional demonstration of Japanese joinery in miniature.',
    story:
      'Kumiko (組子) is the ancient craft of assembling small wooden pieces into precise geometric patterns. Practiced for centuries in shoji screens and tansu drawer faces, we asked our maker to translate the technique into the grip of chopsticks — so everyday meals carry a moment of quiet craft.',
    details: [
      'Lacquered hinoki cypress with kumiko inlay grip',
      'Length: 23cm (adult standard)',
      'Paulownia wood presentation box included',
      'Hand wash recommended; do not soak',
    ],
    materials: ['Hinoki cypress', 'Lacquer', 'Keyaki zelkova wood inlay', 'Paulownia wood'],
    artGradient: 'linear-gradient(145deg, #e0d4c0 0%, #b89060 50%, #6a4020 100%)',
    artKanji: '工',
    related: ['ichimatsu-teacup', 'yuzu-kosho-paste'],
  },
  {
    id:    'NR-04',
    slug:  'noren-cotton-doorway',
    name:  'Noren Cotton Doorway',
    nameJp: '暖簾',
    category: 'Textiles',
    categoryJp: '布',
    price: 14800,
    isNew: false,
    featured: false,
    badge: '人気',
    shortDescription: 'A hand-dyed aizome cotton noren for your doorway or kitchen. Width 90cm, drop 60cm. Indigo on natural cotton.',
    description:
      'A traditional two-panel noren dyed with natural aizome (plant indigo) in Tokushima prefecture. The dye is made from fermented Japanese indigo plants, resulting in the specific muted-blue depth that aizome is known for — distinct from synthetic indigo.',
    story:
      'Noren are hung when the shop is open. They signal welcome, divide spaces, and carry the identity of a place in their color and pattern. We worked with a Tokushima dyer to produce this piece in small batches — each panel is dyed by hand, so the tone varies slightly across the width.',
    details: [
      'Hand-dyed natural cotton, 100%',
      'Width: 90cm total (two 45cm panels), Drop: 60cm',
      'Dye is lightfast but will patina naturally with UV exposure',
      'Machine wash cold, hang to dry',
    ],
    materials: ['100% natural cotton', 'Aizome natural indigo dye'],
    artGradient: 'linear-gradient(145deg, #bfcfe0 0%, #2e5497 50%, #1f3a5f 100%)',
    artKanji: '暖',
    related: ['kasuri-linen-tray'],
  },
  {
    id:    'NR-05',
    slug:  'yuzu-kosho-paste',
    name:  'Yuzu Kosho Paste',
    nameJp: '柚子胡椒',
    category: 'Food',
    categoryJp: '食',
    price: 1200,
    compareAtPrice: 1600,
    isNew: false,
    featured: false,
    badge: 'SALE',
    shortDescription: 'Green yuzu kosho from Kyushu — a sharp, citrus-forward fermented chilli paste. 60g. Perfect with grilled fish, hot pot, or noodles.',
    description:
      'Made in Oita prefecture from fresh green yuzu zest, green chilli, and sea salt, fermented for a minimum of six months. The paste is citrus-sharp, grassy, and deeply aromatic — a few grams transforms grilled fish, hot pot, or plain rice.',
    story:
      'Yuzu kosho is deeply regional — every household in Kyushu has its own recipe. Our producer is a retired fisherman who began making it for family use. Requests from neighbours and local restaurants turned a seasonal ritual into a small craft production.',
    details: [
      'Contents: 60g glass jar',
      'Ingredients: green yuzu zest, green chilli, salt',
      'Refrigerate after opening; use within 3 months',
      'No additives or preservatives',
    ],
    materials: ['Green yuzu', 'Green chilli', 'Sea salt'],
    artGradient: 'linear-gradient(145deg, #d8e8c0 0%, #8ea850 50%, #4a6020 100%)',
    artKanji: '食',
    related: ['kumiko-chopstick-set'],
  },
  {
    id:    'NR-06',
    slug:  'binchotan-charcoal-sticks',
    name:  'Binchotan Charcoal Sticks',
    nameJp: '備長炭',
    category: 'Crafts',
    categoryJp: '工芸',
    price: 2400,
    isNew: true,
    featured: false,
    badge: '新作',
    shortDescription: 'Traditional binchotan white charcoal sticks from Wakayama. Used for water purification, deodorising, and as far-infrared emitters.',
    description:
      'Binchotan is made from ubame oak (Quercus phillyraeoides) fired at high temperature in traditional kilns in Wakayama, creating an extremely dense charcoal with a metallic ring when struck. These sticks are graded for household use: place them in a water carafe to absorb chlorine and release beneficial minerals.',
    story:
      'The technique of binchotan charcoal-making has been practised in Wakayama for over three hundred years. The charcoal is fired at 1200°C, sealed with a white ash mixture (hence "white charcoal"), and slowly cooled over several days. The result is a material harder and purer than almost any other charcoal in the world.',
    details: [
      'Pack of 3 sticks, approx 15cm each',
      'Rinse before first use; boil to reactivate after one month',
      'Replace after 3 months of water purification use',
      'Also effective as a natural deodoriser in refrigerators and shoes',
    ],
    materials: ['Ubame oak', 'White ash'],
    artGradient: 'linear-gradient(145deg, #c4c4c0 0%, #606060 50%, #1a1a18 100%)',
    artKanji: '炭',
    related: [],
  },
  {
    id:    'NR-07',
    slug:  'tsubaki-oil-bottle',
    name:  'Tsubaki Oil Bottle',
    nameJp: '椿油瓶',
    category: 'Crafts',
    categoryJp: '工芸',
    price: 4600,
    isNew: false,
    featured: false,
    shortDescription: 'A hand-blown glass bottle with a ceramic stopper for tsubaki camellia oil. Warm honey glass, indigo clay stopper.',
    description:
      'Blown by a glass artisan on Oshima island, where tsubaki camellia oil has been produced for centuries, this bottle is designed to store the oil at room temperature away from light. The ceramic stopper is thrown locally in complementary indigo clay.',
    story:
      'Tsubaki oil from Oshima island is one of the oldest Japanese cosmetic ingredients — used for hair care, as a cooking oil, and to condition wooden tools. The island\'s camellia forests produce an oil with a particularly clean, light character. We commissioned a local glassblower to make a bottle worthy of the oil.',
    details: [
      'Bottle capacity: 100ml',
      'Mouth fits standard dropper insert (not included)',
      'Hand-blown — slight variations in form are characteristic',
      'Wash by hand with warm water only',
    ],
    materials: ['Hand-blown glass', 'Thrown ceramic stopper'],
    artGradient: 'linear-gradient(145deg, #e8d8b0 0%, #c0a060 50%, #7a5820 100%)',
    artKanji: '椿',
    related: ['binchotan-charcoal-sticks'],
  },
  {
    id:    'NR-08',
    slug:  'shiso-salt',
    name:  'Shiso Salt',
    nameJp: '紫蘇塩',
    category: 'Food',
    categoryJp: '食',
    price: 980,
    isNew: false,
    featured: false,
    shortDescription: 'Red shiso and natural sea salt blended into a fragrant finishing salt. Sprinkle on rice, grilled fish, or edamame.',
    description:
      'Red shiso leaves grown in Kyoto are sun-dried and blended with coarse Goto island sea salt to make this bright, lightly savoury finishing salt. The shiso gives a clean, almost floral herbaceous note and a faint pink-red colour.',
    story:
      'The shiso for this salt is grown in small plots in the hills east of Kyoto, where cool summers and mineral-rich soil produce particularly fragrant leaves. The farmer sends us the first harvest each July.',
    details: [
      'Contents: 50g kraft pouch',
      'Ingredients: sea salt, red shiso',
      'Store in a cool, dry place; use within 12 months',
    ],
    materials: ['Goto island sea salt', 'Red shiso (Perilla frutescens)'],
    artGradient: 'linear-gradient(145deg, #e0c8c8 0%, #c87880 50%, #7a2838 100%)',
    artKanji: '塩',
    related: ['yuzu-kosho-paste'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  if (!product.related || product.related.length === 0) {
    return products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3);
  }
  return product.related
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getNewArrivals(count = 4): Product[] {
  return products.filter((p) => p.isNew).slice(0, count);
}
