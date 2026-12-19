import { Product } from '../types';

const STOP_WORDS = new Set([
  'for',
  'with',
  'and',
  'or',
  'the',
  'in',
  'on',
  'of',
  'to',
  'a',
  'an',
  'at',
  'by',
  'from',
  'please',
  'show',
  'me',
  'find',
  'best',
  'top',
  'nice',
  'good',
  'cute',
  'pretty',
  'pyari',
  'pyara',
  'achay',
  'acha',
  'acchi',
  'wali',
  'wala',
  'wale',
  'ke',
  'ki',
  'ka',
  'ko',
  'se',
  'mein',
  'me',
  'hai',
  'hain',
  'rs',
  'pkr',
  'rupees',
  'price',
  'prices',
  'cost',
  'rate',
  'under',
  'below',
  'less',
  'than',
  'upto',
  'max',
  'within',
  'around',
  'about',
  'above',
  'over',
  'more',
  'min',
  'between',
  'from',
  'tak',
  'kam',
  'zyada',
  'zyad',
  'upar',
  'ooper',
  'neeche',
  'neechy',
  'andar',
  'keemat',
  'qimat',
  'daam',
  'dam',
  'range',
  'jewellery',
  'jewelry',
  'jewelery',
  'artificial',
  'fashion',
  'accessories',
  'accessory',
  'zavayaa',
  'zavaya',
  'item',
  'items',
  'thing',
  'things',
  'piece',
  'pieces',
  'style',
  'look',
]);

export const SYNONYM_MAP: Record<string, string[]> = {
  // Audience & Gender (English + Roman Urdu)
  girl: ['women', 'girls'],
  girls: ['women', 'girls'],
  woman: ['women'],
  female: ['women'],
  ladies: ['women'],
  lady: ['women'],
  aurat: ['women'],
  larki: ['women', 'girls'],
  larkiyon: ['women', 'girls'],
  larkiyan: ['women', 'girls'],
  her: ['women', 'gift for her'],
  wife: ['women', 'gift for her', 'anniversary'],
  begum: ['women', 'gift for her', 'anniversary'],
  girlfriend: ['women', 'gift for her', 'heart', 'valentine'],
  gf: ['women', 'gift for her'],
  sister: ['women', 'gift for her'],
  behen: ['women', 'gift for her'],
  baji: ['women', 'gift for her'],
  mom: ['women', 'pearl', 'classic'],
  mother: ['women', 'pearl', 'classic'],
  ammi: ['women', 'pearl', 'classic'],
  dulhan: ['women', 'bridal', 'wedding', 'pearl'],
  bride: ['women', 'bridal', 'wedding', 'pearl'],
  bridal: ['women', 'wedding', 'pearl', 'crystal', 'festive'],

  boy: ['men', 'boys'],
  boys: ['men', 'boys'],
  man: ['men'],
  male: ['men'],
  gents: ['men'],
  gent: ['men'],
  mard: ['men'],
  guy: ['men', 'boys'],
  guys: ['men', 'boys'],
  larka: ['men', 'boys'],
  larkon: ['men', 'boys'],
  larke: ['men', 'boys'],
  him: ['men', 'gift for him'],
  husband: ['men', 'gift for him'],
  shohar: ['men', 'gift for him'],
  boyfriend: ['men', 'gift for him'],
  bf: ['men', 'gift for him'],
  brother: ['men', 'gift for him'],
  bhai: ['men', 'gift for him'],
  dad: ['men', 'gift for him'],
  father: ['men', 'gift for him'],
  unisex: ['men', 'women'],

  // Glasses / Eyewear Synonyms
  glasses: ['glasses', 'sunglasses', 'eyewear', 'frames'],
  glass: ['glasses', 'sunglasses', 'eyewear', 'frames'],
  glases: ['glasses', 'sunglasses', 'eyewear'],
  sunglass: ['glasses', 'sunglasses', 'eyewear', 'frames'],
  sunglasses: ['glasses', 'sunglasses', 'eyewear', 'frames'],
  sunglases: ['glasses', 'sunglasses', 'eyewear'],
  shades: ['glasses', 'sunglasses', 'eyewear'],
  shade: ['glasses', 'sunglasses', 'eyewear'],
  goggle: ['glasses', 'sunglasses', 'eyewear'],
  goggles: ['glasses', 'sunglasses', 'eyewear'],
  gogles: ['glasses', 'sunglasses', 'eyewear'],
  specs: ['glasses', 'eyewear', 'frames'],
  spec: ['glasses', 'eyewear', 'frames'],
  spectacles: ['glasses', 'eyewear', 'frames'],
  chashma: ['glasses', 'sunglasses', 'eyewear'],
  chashme: ['glasses', 'sunglasses', 'eyewear'],
  ainak: ['glasses', 'sunglasses', 'eyewear'],
  enuk: ['glasses', 'sunglasses', 'eyewear'],
  eyewear: ['glasses', 'sunglasses', 'frames'],
  sunnies: ['glasses', 'sunglasses'],
  eyes: ['glasses', 'sunglasses', 'eyewear'],
  frame: ['glasses', 'frames'],
  frames: ['glasses', 'frames'],
  aviator: ['glasses', 'aviator'],
  wayfarer: ['glasses', 'wayfarer'],
  polarized: ['glasses', 'polarized'],

  // Earrings Synonyms
  earring: ['earrings', 'studs', 'drops', 'hoops'],
  earings: ['earrings', 'studs', 'drops', 'hoops'],
  earing: ['earrings', 'studs', 'drops', 'hoops'],
  errings: ['earrings', 'studs', 'drops', 'hoops'],
  stud: ['earrings', 'studs'],
  studs: ['earrings', 'studs'],
  jhumka: ['earrings', 'drops', 'jhumka'],
  jhumki: ['earrings', 'drops', 'jhumka'],
  jhumke: ['earrings', 'drops', 'jhumka'],
  tops: ['earrings', 'studs', 'tops'],
  bali: ['earrings', 'hoops', 'bali'],
  baali: ['earrings', 'hoops', 'bali'],
  baliyan: ['earrings', 'hoops', 'bali'],
  hoop: ['earrings', 'hoops'],
  hoops: ['earrings', 'hoops'],
  huggie: ['earrings', 'hoops', 'huggie'],
  huggies: ['earrings', 'hoops', 'huggie'],
  drop: ['earrings', 'drops'],
  drops: ['earrings', 'drops'],
  dangle: ['earrings', 'drops', 'dangles'],
  dangles: ['earrings', 'drops', 'dangles'],
  kante: ['earrings', 'drops', 'studs'],
  kaan: ['earrings'],
  kan: ['earrings'],
  ear: ['earrings'],
  earpiece: ['earrings'],

  // Necklaces Synonyms
  necklace: ['necklaces', 'chains', 'pendants'],
  neclace: ['necklaces', 'chains', 'pendants'],
  neklace: ['necklaces', 'chains', 'pendants'],
  neckles: ['necklaces', 'chains', 'pendants'],
  neckpiece: ['necklaces', 'pendants'],
  neckwear: ['necklaces', 'pendants', 'chains'],
  pendant: ['necklaces', 'pendants', 'chains'],
  pendents: ['necklaces', 'pendants', 'chains'],
  pendants: ['necklaces', 'pendants', 'chains'],
  locket: ['necklaces', 'pendants', 'locket'],
  loket: ['necklaces', 'pendants', 'locket'],
  choker: ['necklaces', 'choker', 'choker style'],
  chokar: ['necklaces', 'choker', 'choker style'],
  haar: ['necklaces', 'bridal', 'pearl', 'haar'],
  har: ['necklaces', 'bridal', 'pearl', 'haar'],
  mala: ['necklaces', 'beaded', 'mala'],
  maala: ['necklaces', 'beaded', 'mala'],
  collar: ['necklaces', 'choker'],
  neck: ['necklaces', 'chains'],
  gale: ['necklaces', 'chains'],

  // Men's Chains Synonyms
  chain: ['chains', 'necklaces'],
  chains: ['chains', 'necklaces'],
  chen: ['chains', 'necklaces'],
  chian: ['chains', 'necklaces'],
  gala: ['chains', 'necklaces'],
  cuban: ['chains', 'cuban'],
  curb: ['chains', 'curb'],
  rope: ['chains', 'rope'],
  boxchain: ['chains', 'box'],
  linkchain: ['chains', 'link'],
  korean: ['korean style', 'korean fashion', 'minimalist'],
  kpop: ['korean style', 'korean fashion', 'star', 'crescent'],
  streetwear: ['chains', 'streetwear', 'hip hop'],
  hiphop: ['chains', 'hip hop', 'streetwear'],

  // Rings Synonyms
  ring: ['rings', 'band', 'signet', 'solitaire'],
  rings: ['rings', 'band', 'signet', 'solitaire'],
  rng: ['rings', 'band', 'signet', 'solitaire'],
  angoothi: ['rings', 'angoothi', 'gemstone'],
  angothi: ['rings', 'angoothi', 'gemstone'],
  angooti: ['rings', 'angoothi', 'gemstone'],
  challa: ['rings', 'band', 'challa'],
  chala: ['rings', 'band', 'challa'],
  mundri: ['rings', 'band', 'mundri'],
  band: ['rings', 'band'],
  bands: ['rings', 'band'],
  signet: ['rings', 'signet'],
  solitaire: ['rings', 'solitaire'],
  solitare: ['rings', 'solitaire'],
  engagement: ['solitaire', 'rings', 'promise ring'],
  mangni: ['solitaire', 'rings', 'engagement'],
  promise: ['solitaire', 'rings', 'heart'],
  couple: ['rings', 'band', 'heart'],
  knuckle: ['rings', 'band'],
  midi: ['rings', 'minimalist'],

  // Bracelets & Bangles Synonyms (bangles -> bracelets!)
  bracelet: ['bracelets', 'bangles', 'bangle', 'cuffs', 'cuff', 'kara', 'kangan'],
  bracelets: ['bracelets', 'bangles', 'bangle', 'cuffs', 'cuff', 'kara', 'kangan'],
  braclet: ['bracelets', 'bangles', 'cuff'],
  braslet: ['bracelets', 'bangles', 'cuff'],
  bracelts: ['bracelets', 'bangles', 'cuff'],
  bangle: ['bracelets', 'bangle', 'bangles', 'cuff', 'kara', 'kangan'],
  bangles: ['bracelets', 'bangle', 'bangles', 'cuff', 'kara', 'kangan'],
  bangel: ['bracelets', 'bangle', 'bangles', 'cuff'],
  bangels: ['bracelets', 'bangle', 'bangles', 'cuff'],
  bangl: ['bracelets', 'bangle', 'bangles', 'cuff'],
  kangan: ['bracelets', 'bangles', 'kangan', 'cuff'],
  kangna: ['bracelets', 'bangles', 'kangan', 'cuff'],
  churi: ['bracelets', 'bangles', 'kangan'],
  churiya: ['bracelets', 'bangles', 'kangan'],
  churiyan: ['bracelets', 'bangles', 'kangan'],
  chooriyan: ['bracelets', 'bangles', 'kangan'],
  kara: ['bracelets', 'bangles', 'cuff', 'steel', 'kara'],
  kada: ['bracelets', 'bangles', 'cuff', 'steel', 'kara'],
  kade: ['bracelets', 'bangles', 'cuff', 'steel', 'kara'],
  cuff: ['bracelets', 'cuff', 'bangles', 'kara'],
  cuffs: ['bracelets', 'cuff', 'bangles', 'kara'],
  wristband: ['bracelets', 'wristwear', 'cuff'],
  wristlet: ['bracelets', 'wristwear'],
  armlet: ['bracelets', 'cuff', 'bangles'],
  handchain: ['bracelets', 'chain'],
  wrist: ['bracelets', 'wristwear'],
  kalai: ['bracelets', 'bangles'],
  tennis: ['bracelets', 'tennis', 'crystal'],

  // Color Synonyms (English + Roman Urdu + Shades)
  black: ['black', 'noir', 'obsidian', 'dark', 'matte black', 'onyx', 'kaala'],
  kaala: ['black', 'noir', 'obsidian', 'dark'],
  kala: ['black', 'noir', 'obsidian', 'dark'],
  siyah: ['black', 'noir', 'obsidian', 'dark'],
  noir: ['black', 'obsidian', 'dark'],
  obsidian: ['black', 'noir', 'dark'],
  ebony: ['black', 'noir', 'dark'],
  dark: ['black', 'noir', 'obsidian', 'dark'],

  white: ['white', 'pearl', 'ivory', 'cream', 'white pearl', 'safed'],
  safed: ['white', 'pearl', 'ivory', 'cream'],
  sufaid: ['white', 'pearl', 'ivory', 'cream'],
  ivory: ['white', 'pearl', 'cream', 'ivory'],
  cream: ['white', 'pearl', 'cream', 'ivory'],
  offwhite: ['white', 'pearl', 'cream', 'ivory'],
  pearl: ['pearl', 'moti', 'white', 'white pearl'],
  pearls: ['pearl', 'moti', 'white', 'white pearl'],
  moti: ['pearl', 'white', 'white pearl'],

  gold: ['gold', 'golden', 'champagne', 'amber', 'warm tone', 'sunehri'],
  golden: ['gold', 'golden', 'champagne', 'amber', 'warm tone', 'sunehri'],
  sunehri: ['gold', 'golden', 'champagne', 'warm tone'],
  sunheri: ['gold', 'golden', 'champagne', 'warm tone'],
  sona: ['gold', 'golden'],
  yellow: ['gold', 'golden', 'amber', 'warm tone'],
  peela: ['gold', 'golden', 'amber'],
  champagne: ['champagne', 'gold', 'golden', 'warm tone'],

  silver: ['silver', 'steel', 'stainless steel', 'chrome', 'metallic', 'chandi'],
  chandi: ['silver', 'steel', 'stainless steel', 'chrome'],
  steel: ['silver', 'stainless steel', 'steel', 'metallic'],
  stainless: ['silver', 'stainless steel', 'steel'],
  metallic: ['silver', 'gold', 'metallic', 'steel'],
  chrome: ['silver', 'chrome', 'steel'],
  platinum: ['silver', 'steel', 'chrome'],
  rhodium: ['silver', 'steel', 'chrome'],

  grey: ['grey', 'gray', 'smoke', 'slate', 'dark'],
  gray: ['grey', 'gray', 'smoke', 'slate', 'dark'],
  smoke: ['grey', 'gray', 'smoke', 'dark'],
  slate: ['grey', 'gray', 'slate', 'dark'],

  pink: ['pink', 'blush', 'rose', 'soft pink', 'pastel'],
  gulabi: ['pink', 'blush', 'rose'],
  blush: ['pink', 'blush', 'rose'],
  rose: ['rose', 'pink', 'blush', 'rose gold'],
  rosegold: ['rose gold', 'rose', 'pink', 'gold'],
  peach: ['pink', 'blush', 'coral', 'warm tone'],

  blue: ['blue', 'ice blue', 'navy', 'aqua', 'turquoise', 'crystal'],
  neela: ['blue', 'navy', 'ice blue'],
  nila: ['blue', 'navy', 'ice blue'],
  navy: ['blue', 'navy', 'dark'],
  sky: ['blue', 'ice blue', 'aqua'],
  aqua: ['blue', 'mint', 'turquoise', 'emerald'],
  turquoise: ['blue', 'mint', 'turquoise', 'emerald'],
  teal: ['blue', 'green', 'mint', 'emerald'],

  green: ['green', 'mint', 'emerald', 'olive', 'sage'],
  hara: ['green', 'mint', 'emerald'],
  sabz: ['green', 'mint', 'emerald'],
  mint: ['mint', 'green', 'emerald', 'pastel'],
  emerald: ['emerald', 'green', 'mint'],
  pista: ['mint', 'green', 'pastel'],

  red: ['red', 'maroon', 'crimson', 'ruby', 'aqeeq', 'burgundy'],
  laal: ['red', 'maroon', 'aqeeq', 'crimson'],
  lal: ['red', 'maroon', 'aqeeq', 'crimson'],
  surkh: ['red', 'maroon', 'aqeeq', 'crimson'],
  maroon: ['maroon', 'red', 'aqeeq', 'burgundy'],
  burgundy: ['maroon', 'red', 'crimson'],
  crimson: ['red', 'maroon', 'aqeeq'],
  ruby: ['red', 'aqeeq', 'maroon'],
  aqeeq: ['aqeeq', 'red', 'gemstone', 'maroon'],

  purple: ['purple', 'violet', 'amethyst', 'lavender', 'lilac'],
  jamni: ['purple', 'violet', 'amethyst', 'lavender'],
  baingani: ['purple', 'violet', 'amethyst'],
  violet: ['violet', 'purple', 'amethyst', 'lavender'],
  amethyst: ['amethyst', 'purple', 'violet', 'lavender'],
  lavender: ['lavender', 'purple', 'violet', 'amethyst'],
  lilac: ['lavender', 'purple', 'violet'],

  brown: ['brown', 'tortoise', 'amber', 'bronze', 'copper', 'warm tone'],
  bhoora: ['brown', 'tortoise', 'amber', 'bronze'],
  bhura: ['brown', 'tortoise', 'amber', 'bronze'],
  tortoise: ['tortoise', 'brown', 'amber', 'warm tone'],
  amber: ['amber', 'brown', 'tortoise', 'gold', 'warm tone'],
  bronze: ['bronze', 'brown', 'amber', 'copper'],
  copper: ['copper', 'bronze', 'brown', 'rose'],
  tan: ['brown', 'amber', 'tortoise'],
  coffee: ['brown', 'tortoise', 'dark'],
  chocolate: ['brown', 'tortoise', 'dark'],
  beige: ['cream', 'champagne', 'ivory', 'warm tone'],

  clear: ['clear', 'transparent', 'crystal', 'zircon', 'sparkle'],
  transparent: ['clear', 'transparent', 'crystal', 'glass'],
  multi: ['multi', 'multicolor', 'colorful', 'rainbow'],
  multicolor: ['multi', 'multicolor', 'colorful'],
  colorful: ['multi', 'multicolor', 'colorful'],
  dual: ['dual', 'two tone', 'gold', 'silver'],
  twotone: ['dual', 'two tone', 'gold', 'silver'],

  // Motifs, Stones, Styles & Occasions
  dil: ['heart', 'love'],
  heart: ['heart', 'love', 'valentine'],
  love: ['heart', 'love', 'valentine', 'gift'],
  phool: ['flower', 'floral', 'blossom', 'petal'],
  flower: ['flower', 'floral', 'blossom', 'petal'],
  flowers: ['flower', 'floral', 'petal', 'blossom'],
  floral: ['flower', 'floral', 'petal', 'blossom'],
  titli: ['butterfly'],
  butterfly: ['butterfly'],
  bow: ['bow', 'ribbon', 'coquette'],
  ribbon: ['bow', 'ribbon', 'coquette'],
  star: ['star', 'celestial', 'crescent'],
  tara: ['star', 'celestial'],
  moon: ['moon', 'crescent', 'celestial'],
  chand: ['moon', 'crescent', 'celestial'],
  clover: ['clover', 'flower', 'lucky'],
  leaf: ['leaf', 'nature', 'floral'],
  patta: ['leaf', 'nature'],
  sparkly: ['crystal', 'zircon', 'sparkle', 'pave', 'moissanite'],
  sparkle: ['crystal', 'zircon', 'sparkle', 'pave'],
  shiny: ['sparkle', 'crystal', 'zircon', 'polished'],
  diamond: ['crystal', 'zircon', 'solitaire', 'moissanite', 'sparkle'],
  heera: ['crystal', 'zircon', 'solitaire', 'sparkle'],
  stone: ['crystal', 'zircon', 'gemstone', 'aqeeq'],
  stones: ['crystal', 'zircon', 'gemstone'],
  nag: ['crystal', 'zircon', 'gemstone'],
  nagin: ['crystal', 'zircon', 'gemstone'],
  crystal: ['crystal', 'zircon', 'sparkle', 'clear'],
  zircon: ['zircon', 'crystal', 'sparkle'],
  simple: ['minimalist', 'sleek', 'daily wear', 'delicate'],
  decent: ['minimalist', 'elegant', 'classic', 'sleek'],
  nazuk: ['delicate', 'minimalist', 'dainty', 'lightweight'],
  lightweight: ['daily wear', 'lightweight', 'minimalist'],
  daily: ['daily wear', 'everyday', 'casual'],
  everyday: ['daily wear', 'everyday', 'casual'],
  casual: ['casual', 'daily wear', 'everyday'],
  college: ['casual', 'daily wear', 'minimalist', 'korean style'],
  university: ['casual', 'daily wear', 'minimalist', 'korean style'],
  uni: ['casual', 'daily wear', 'minimalist', 'korean style'],
  office: ['office wear', 'minimalist', 'sleek'],
  shaadi: ['wedding', 'bridal', 'festive', 'party wear'],
  shadi: ['wedding', 'bridal', 'festive', 'party wear'],
  baraat: ['wedding', 'bridal', 'festive', 'party wear'],
  walima: ['wedding', 'bridal', 'festive', 'party wear'],
  nikah: ['wedding', 'bridal', 'pearl', 'white'],
  mehndi: ['mehndi', 'wedding', 'floral', 'festive'],
  party: ['party wear', 'festive', 'crystal'],
  dawat: ['party wear', 'festive', 'elegant'],
  eid: ['eid', 'eid collection', 'festive'],
  gift: ['gift', 'gift for her', 'gift for him', 'heart', 'anniversary', 'birthday'],
  tohfa: ['gift', 'gift for her', 'gift for him'],
  present: ['gift', 'gift for her', 'gift for him'],
  birthday: ['gift', 'heart', 'butterfly', 'pearl'],
  salgirah: ['gift', 'heart', 'birthday'],
  anniversary: ['gift', 'heart', 'solitaire', 'pearl'],
  valentine: ['heart', 'gift', 'valentine', 'love'],
  summer: ['summer', 'glasses', 'travel', 'outdoor'],
  travel: ['travel', 'glasses', 'outdoor'],
  driving: ['driving', 'glasses', 'polarized'],
  cheap: ['affordable', 'budget friendly', 'value'],
  sasta: ['affordable', 'budget friendly', 'value'],
  sasti: ['affordable', 'budget friendly', 'value'],
  budget: ['affordable', 'budget friendly', 'value'],
  affordable: ['affordable', 'budget friendly', 'value'],
  luxury: ['premium', 'luxury inspired', 'moissanite', 'elegant'],
  premium: ['premium', 'luxury inspired', 'elegant'],
  fancy: ['party wear', 'festive', 'bridal', 'crystal'],
  trendy: ['korean style', 'modern', 'minimalist'],
  aesthetic: ['korean style', 'minimalist', 'pearl', 'dainty'],
  vintage: ['vintage', 'classic', 'retro'],
};

function editDistanceOne(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a === b) return true;
  let diffs = 0;
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      diffs++;
      if (diffs > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  if (i < a.length || j < b.length) diffs++;
  return diffs <= 1;
}

export interface SearchResult {
  product: Product;
  score: number;
}

interface ParsedPriceFilter {
  min: number | null;
  max: number | null;
  approx: number | null;
}

function parsePriceFilter(clean: string): ParsedPriceFilter {
  let min: number | null = null;
  let max: number | null = null;
  let approx: number | null = null;

  // 1) Explicit range: "600 to 1000", "600-1000", "between 700 and 1200", "600 se 1000"
  const rangeMatch = clean.match(
    /(?:between\s+|from\s+)?(?:rs\.?|pkr)?\s*(\d{3,5})\s*(?:to|-|and|se)\s*(?:rs\.?|pkr)?\s*(\d{3,5})/i
  );
  if (rangeMatch) {
    const a = Number(rangeMatch[1]);
    const b = Number(rangeMatch[2]);
    min = Math.min(a, b);
    max = Math.max(a, b);
    return { min, max, approx: null };
  }

  // 2) Upper bound: "under 1000", "below 1200", "less than 1500", "upto 900", "max 1000", "within 800"
  const maxMatch = clean.match(
    /(?:under|below|less\s+than|up\s*to|upto|max|within|budget)\s*(?:rs\.?|pkr)?\s*(\d{3,5})/i
  );
  if (maxMatch) {
    max = Number(maxMatch[1]);
  }
  // Roman Urdu upper bound: "1000 tak", "1000 se kam", "1000 ke andar", "1000 se neeche"
  const maxUrduMatch = clean.match(
    /(?:rs\.?|pkr)?\s*(\d{3,5})\s*(?:tak|se\s+kam|ke\s+andar|se\s+neeche|se\s+neechy)/i
  );
  if (maxUrduMatch) {
    max = Number(maxUrduMatch[1]);
  }

  // 3) Lower bound: "above 1200", "over 1000", "more than 1500", "min 1000", "1200+"
  const minMatch = clean.match(
    /(?:above|over|more\s+than|min|greater\s+than|starting\s+from)\s*(?:rs\.?|pkr)?\s*(\d{3,5})/i
  );
  if (minMatch) {
    min = Number(minMatch[1]);
  }
  const minPlusMatch = clean.match(/(?:rs\.?|pkr)?\s*(\d{3,5})\s*(?:\+|se\s+upar|se\s+ooper|se\s+zyada)/i);
  if (minPlusMatch) {
    min = Number(minPlusMatch[1]);
  }

  // 4) Approximate / exact price: "around 1000", "rs 800", or bare number "1000"
  if (min === null && max === null) {
    const approxMatch = clean.match(/(?:around|about|approx|near)\s*(?:rs\.?|pkr)?\s*(\d{3,5})/i);
    if (approxMatch) {
      approx = Number(approxMatch[1]);
    } else {
      const barePriceMatch = clean.match(/(?:^|\s)(?:rs\.?|pkr)?\s*(\d{3,4})(?:\s|$)/i);
      if (barePriceMatch) {
        const val = Number(barePriceMatch[1]);
        if (val >= 400 && val <= 5000) {
          approx = val;
        }
      }
    }
  }

  return { min, max, approx };
}

export function searchProducts(products: Product[], rawQuery: string): SearchResult[] {
  const clean = rawQuery.trim().toLowerCase();
  if (!clean) {
    return products.map((product) => ({ product, score: 1 }));
  }

  const priceFilter = parsePriceFilter(clean);
  const hasStrictPriceRange = priceFilter.min !== null || priceFilter.max !== null;

  const matchesPriceFilter = (p: Product): boolean => {
    if (priceFilter.max !== null && p.price > priceFilter.max) return false;
    if (priceFilter.min !== null && p.price < priceFilter.min) return false;
    if (priceFilter.approx !== null && Math.abs(p.price - priceFilter.approx) > 200) return false;
    return true;
  };

  // Strip matched price phrases before extracting semantic tokens
  const semanticClean = clean
    .replace(
      /(?:between\s+|from\s+)?(?:rs\.?|pkr)?\s*\d{3,5}\s*(?:to|-|and|se)\s*(?:rs\.?|pkr)?\s*\d{3,5}/gi,
      ' '
    )
    .replace(
      /(?:under|below|less\s+than|up\s*to|upto|max|within|above|over|more\s+than|min|around|about|approx|near|budget)\s*(?:rs\.?|pkr)?\s*\d{3,5}/gi,
      ' '
    )
    .replace(
      /(?:rs\.?|pkr)?\s*\d{3,5}\s*(?:\+|tak|se\s+kam|ke\s+andar|se\s+neeche|se\s+neechy|se\s+upar|se\s+ooper|se\s+zyada)/gi,
      ' '
    );

  // Tokenize raw query
  const rawTokens = semanticClean
    .replace(/[^a-z0-9-\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t) && !/^\d+$/.test(t));

  // If query contained only price / generic jewellery words (e.g. "under 1000", "600 to 1200", "1000")
  if (rawTokens.length === 0) {
    return products
      .filter((p) => matchesPriceFilter(p))
      .map((p) => {
        let score = (p.isBestSeller ? 10 : 0) + (p.isNewArrival ? 5 : 0);
        if (hasStrictPriceRange) score += 40;
        if (priceFilter.approx !== null) {
          score += Math.max(0, 40 - Math.round(Math.abs(p.price - priceFilter.approx) / 10));
        }
        return { product: p, score };
      })
      .sort((a, b) => b.score - a.score || a.product.price - b.product.price);
  }

  // Detect explicit gender and subcategory intent in query
  let preferredGender: 'women' | 'men' | null = null;
  const preferredSubs = new Set<string>();
  for (const tok of rawTokens) {
    if (
      [
        'women',
        'woman',
        'girl',
        'girls',
        'ladies',
        'lady',
        'female',
        'aurat',
        'her',
        'wife',
        'begum',
        'gf',
        'girlfriend',
        'sister',
        'behen',
        'baji',
        'dulhan',
        'bride',
        'bridal',
        'larki',
      ].includes(tok)
    ) {
      preferredGender = 'women';
    } else if (
      [
        'men',
        'man',
        'boy',
        'boys',
        'gents',
        'gent',
        'male',
        'mard',
        'guy',
        'guys',
        'him',
        'husband',
        'shohar',
        'bf',
        'boyfriend',
        'brother',
        'bhai',
        'larka',
      ].includes(tok)
    ) {
      preferredGender = preferredGender === 'women' ? null : 'men';
    }

    const mapped = [tok, ...(SYNONYM_MAP[tok] || [])];
    for (const sub of ['earrings', 'necklaces', 'chains', 'rings', 'bracelets', 'glasses']) {
      if (mapped.includes(sub)) preferredSubs.add(sub);
    }
  }

  const scored: SearchResult[] = [];

  for (const p of products) {
    // Strictly apply price constraints when user asked e.g. "ring under 1000"
    if (hasStrictPriceRange && !matchesPriceFilter(p)) continue;
    if (priceFilter.approx !== null && !matchesPriceFilter(p)) continue;

    let score = 0;
    let matchedRawTokens = 0;

    const nameLower = p.name.toLowerCase();
    const descLower = p.description.toLowerCase();
    const subLower = p.subcategory.toLowerCase();
    const genderLower = p.gender.toLowerCase();
    const kwList = p.searchKeywords.map((k) => k.toLowerCase());
    const searchableWords = `${nameLower} ${subLower} ${genderLower} ${descLower} ${kwList.join(' ')}`
      .replace(/[^a-z0-9-\s]/g, ' ')
      .split(/\s+/);

    // Word-boundary helper prevents e.g. "ring" from matching "earring" or "featuring"
    const hasWord = (text: string, term: string): boolean => {
      if (!term) return false;
      if (term.includes(' ') || term.includes('-')) return text.includes(term);
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
    };

    // Exact phrase match bonus
    if (nameLower.includes(clean)) score += 140;
    else if (descLower.includes(clean)) score += 75;
    else if (kwList.some((k) => k === clean)) score += 90;

    // Evaluate each meaningful user query token (plus expanded synonyms)
    for (const tok of rawTokens) {
      const variants = [tok, ...(SYNONYM_MAP[tok] || [])];
      let tokenHitScore = 0;

      for (let vIdx = 0; vIdx < variants.length; vIdx++) {
        const v = variants[vIdx];
        const isPrimary = vIdx === 0;
        const mult = isPrimary ? 1 : 0.85;

        if (subLower === v) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(62 * mult));
        } else if (hasWord(nameLower, v)) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(38 * mult));
        } else if (hasWord(subLower, v)) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(34 * mult));
        } else if (genderLower === v) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(24 * mult));
        } else if (kwList.some((k) => k === v || hasWord(k, v))) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(22 * mult));
        } else if (hasWord(descLower, v)) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(14 * mult));
        } else if (v.length >= 5) {
          // Typo-tolerant fallback against catalog words
          if (searchableWords.some((w) => w.length >= 4 && editDistanceOne(v, w))) {
            tokenHitScore = Math.max(tokenHitScore, 11);
          }
        }
      }

      if (tokenHitScore > 0) {
        matchedRawTokens++;
        score += tokenHitScore;
      }
    }

    if (matchedRawTokens === 0) continue;

    // Bonus for covering multiple tokens from a long descriptive query
    const coverageRatio = matchedRawTokens / rawTokens.length;
    score += Math.round(coverageRatio * 45);
    if (matchedRawTokens === rawTokens.length && rawTokens.length > 1) {
      score += 35;
    }

    // Subcategory intent alignment boost
    if (preferredSubs.size > 0) {
      if (preferredSubs.has(subLower)) score += 55;
      else score -= 22;
    }

    // Gender alignment boost / penalty so e.g. "rings for boys" prioritizes men's rings
    if (preferredGender) {
      if (p.gender === preferredGender) score += 28;
      else score -= 18;
    }

    // Price proximity bonus
    if (hasStrictPriceRange) {
      score += 30;
    }
    if (priceFilter.approx !== null) {
      score += Math.max(0, 30 - Math.round(Math.abs(p.price - priceFilter.approx) / 10));
    }

    if (score > 0) {
      scored.push({ product: p, score });
    }
  }

  return scored.sort((a, b) => b.score - a.score || a.product.price - b.product.price);
}

export const QUICK_SEARCH_SUGGESTIONS = [
  'Bangles',
  'Ring Under 1000',
  'Black Earrings',
  'Silver Necklace',
  'Korean Chain for Men',
  'Glasses Under 1200',
  'Pearl Bracelet',
  'Under 800',
];
