import { MENU_ITEMS, MILK_OPTIONS, SIZE_OPTIONS } from './menuData';

const money = (value) => `₹${value}`;
const normalize = (value) => value.toLowerCase().replace(/[₹,]/g, ' ');

const MOOD_PROFILES = [
  {
    id: 'strong',
    label: 'strong and energising',
    keywords: ['strong', 'tired', 'bold', 'energized', 'energy', 'awake', 'productive'],
    preferredIds: ['classic-caffe-americano', 'velvet-flat-white', 'vanilla-cold-brew', 'caffe-latte'],
    reason: 'These are coffee-led choices: the Americano is described as clean and bold, the Flat White uses concentrated ristretto shots, and the Cold Brew is steeped for 20 hours.',
  },
  {
    id: 'refreshing',
    label: 'refreshing',
    keywords: ['refreshing', 'refresh', 'cool', 'thirsty', 'crisp', 'summer'],
    preferredIds: ['hibiscus-berry-tea', 'vanilla-cold-brew', 'ceremonial-matcha-latte', 'iced-caramel-macchiato'],
    reason: 'These are served iced or described as crisp, chilled, or bright in the current menu data.',
  },
  {
    id: 'sweet',
    label: 'sweet and indulgent',
    keywords: ['sweet', 'dessert', 'chocolate', 'caramel', 'indulgent', 'treat'],
    preferredIds: ['java-chip-frappuccino', 'caramel-ribbon-frappuccino', 'iced-caramel-macchiato'],
    reason: 'These menu descriptions explicitly mention chocolate, mocha, caramel, vanilla, or a sweet cream element.',
  },
  {
    id: 'light',
    label: 'light',
    keywords: ['light', 'healthy', 'less sweet', 'low calorie', 'simple', 'easy'],
    preferredIds: ['classic-caffe-americano', 'hibiscus-berry-tea', 'vanilla-cold-brew', 'velvet-flat-white'],
    reason: 'These are the lower-calorie options in the current menu, led by the Americano at 15 kcal and Hibiscus Berry Tea at 90 kcal.',
  },
  {
    id: 'comforting',
    label: 'warm and comforting',
    keywords: ['warm', 'comfort', 'cozy', 'cold day', 'relaxing', 'calm'],
    preferredIds: ['spiced-masala-chai', 'caffe-latte', 'velvet-flat-white', 'classic-caffe-americano'],
    reason: 'These options are in the hot menu or use warming, steamed, or velvety language in their existing descriptions.',
  },
  {
    id: 'different',
    label: 'something different',
    keywords: ['different', 'new', 'discover', 'unusual', 'adventurous', 'surprise'],
    preferredIds: ['ceremonial-matcha-latte', 'hibiscus-berry-tea', 'spiced-masala-chai', 'caramel-ribbon-frappuccino'],
    reason: 'These take you outside a standard hot coffee choice, using matcha, hibiscus, chai spices, or a blended format already listed in the menu.',
  },
  {
    id: 'creamy',
    label: 'creamy and smooth',
    keywords: ['creamy', 'smooth', 'velvety', 'silky', 'milk'],
    preferredIds: ['caffe-latte', 'velvet-flat-white', 'ceremonial-matcha-latte', 'java-chip-frappuccino'],
    reason: 'Their menu descriptions explicitly reference steamed milk, microfoam, chilled creamy milk, or a blended texture.',
  },
];

function findMood(text) {
  return MOOD_PROFILES.find((mood) => mood.keywords.some((keyword) => text.includes(keyword))) || null;
}

function findProducts(text) {
  const query = normalize(text);
  const exactMatches = MENU_ITEMS.filter((product) => query.includes(product.name.toLowerCase()));
  if (exactMatches.length) return exactMatches;

  return MENU_ITEMS.filter((product) => {
    const searchable = `${product.name} ${product.category} ${product.shortNote}`.toLowerCase();
    return searchable.split(/\s+/).some((token) => token.length > 4 && query.includes(token));
  });
}

function productTraits(product) {
  const haystack = `${product.name} ${product.category} ${product.shortNote} ${product.description} ${product.ingredients.join(' ')}`.toLowerCase();
  return {
    cold: ['Cold Coffee', 'Frappuccino'].includes(product.category) || /iced|chilled|cold|ice/.test(haystack),
    hot: product.category === 'Hot Coffee' || /hot|steamed|warm/.test(haystack),
    coffee: /coffee|espresso|ristretto|cold brew|roast/.test(haystack),
    tea: product.category === 'Tea' || /tea|matcha|hibiscus|chai/.test(haystack),
    sweet: /sweet|vanilla|caramel|chocolate|mocha|sugar|syrup|cream/.test(haystack),
    light: product.calories <= 180,
  };
}

function rankRecommendations(text, preferences = {}) {
  const query = normalize(text);
  const mood = findMood(query);
  const seen = new Set(preferences.seenProductIds || []);
  const budget = preferences.maxPrice;

  const scored = MENU_ITEMS.map((product) => {
    const traits = productTraits(product);
    let score = 0;
    let matched = false;

    if (mood) {
      const moodIndex = mood.preferredIds.indexOf(product.id);
      if (moodIndex >= 0) {
        score += 30 - moodIndex * 4;
        matched = true;
      }
    }

    if (query.includes('hot') && traits.hot) { score += 10; matched = true; }
    if ((query.includes('cold') || query.includes('iced')) && traits.cold) { score += 10; matched = true; }
    if ((query.includes('coffee') || query.includes('espresso')) && traits.coffee) { score += 8; matched = true; }
    if ((query.includes('tea') || query.includes('matcha') || query.includes('chai')) && traits.tea) { score += 8; matched = true; }
    if (query.includes('sweet') && traits.sweet) { score += 9; matched = true; }
    if ((query.includes('light') || query.includes('less sweet')) && traits.light) { score += 9; matched = true; }
    if (budget) score += product.price <= budget ? 12 : -18;
    if (seen.has(product.id)) score -= 40;
    if (!matched && !mood && !budget) score = product.featured ? 4 : 1;

    return { product, score };
  });

  const unseen = scored.filter(({ product }) => !seen.has(product.id));
  // Prefer a shorter fresh answer over repeating an older card. Only restart
  // the catalogue cycle once every product has already been shown.
  const pool = unseen.length ? unseen : scored;
  return pool
    .sort((a, b) => b.score - a.score || a.product.price - b.product.price)
    .slice(0, 3)
    .map(({ product }) => product);
}

function productCard(product, why) {
  return { product, why };
}

function basePreferences(preferences, text) {
  const next = { ...preferences };
  const budgetMatch = text.match(/(?:under|below|within|budget(?: of)?|less than)\s*(?:₹|rs\.?|inr\s*)?(\d+)/i);
  if (budgetMatch) next.maxPrice = Number(budgetMatch[1]);
  const mood = findMood(text);
  if (mood) next.lastMood = mood.id;
  return next;
}

export function createAssistantReply(input, preferences = {}) {
  const raw = input.trim();
  const text = normalize(raw);
  const nextPreferences = basePreferences(preferences, text);
  const namedProducts = findProducts(raw);
  const mood = findMood(text);
  const isBooking = /book|reserve|reservation|seating|seat/.test(text);
  const isCompare = /compare|difference|choose between|versus|\bvs\b|should i choose/.test(text);
  const isCart = /cart|bag|order summary|subtotal|remove|quantity|checkout/.test(text);
  const isCustomisation = /size|custom|customi[sz]|milk|base|tall|grande|venti/.test(text);
  const isMenuQuestion = /menu|available|offer|price|cost|calor|ingredient|what do you have/.test(text);

  if (/size|custom|customi[sz]|milk|base|tall|grande|venti/.test(text) && !namedProducts.length) {
    return {
      text: `The menu supports ${SIZE_OPTIONS.map((size) => `${size.id} (${size.label})`).join(', ')}. Milk/base choices are ${MILK_OPTIONS.join(', ')}. Size price adjustments are applied from each product's Tall starting price in the existing customization modal.`,
      intent: 'customization',
      suggestions: ['I feel tired and want something strong', 'I want something refreshing', 'Show my bag'],
      preferences: nextPreferences,
    };
  }

  if (/cold coffee|hot coffee|frappuccino|tea/.test(text) && /available|which|what|list/.test(text)) {
    const category = ['Cold Coffee', 'Hot Coffee', 'Frappuccino', 'Tea'].find((item) => text.includes(item.toLowerCase()));
    const items = MENU_ITEMS.filter((item) => item.category === category);
    return {
      text: `${category} currently includes ${items.map((item) => `${item.name} (${money(item.price)} Tall)`).join(', ')}.`,
      intent: 'menu-list',
      recommendations: items.slice(0, 3).map((product) => productCard(product, 'Listed in the current menu catalogue.')),
      suggestions: ['I want something refreshing', 'I want something warm and comforting', 'Show available sizes'],
      preferences: nextPreferences,
    };
  }

  if (isBooking) {
    return {
      text: 'I can help with a demonstration booking. Choose a date, time, party size, and seating preference below. This uses sample availability only; it does not check live availability or create a real reservation.',
      intent: 'booking',
      booking: true,
      suggestions: [],
      preferences: nextPreferences,
    };
  }

  if (isCart) {
    return {
      text: 'Your bag is managed by the existing Verdant Roast cart. I can add recommendations to it, while the Bag button lets you change quantities, remove items, review the 5% GST summary, and place the existing sample order.',
      intent: 'cart',
      openCart: /cart|bag|summary|checkout/.test(text),
      suggestions: ['I feel tired and want something strong', 'I want something refreshing', 'Book a seat'],
      preferences: nextPreferences,
    };
  }

  if (isCompare && namedProducts.length >= 2) {
    const [first, second] = namedProducts;
    return {
      text: `Here is a catalogue-based comparison. ${first.name} is ${first.shortNote.toLowerCase()} It is ${money(first.price)} from Tall. ${second.name} is ${second.shortNote.toLowerCase()} It is ${money(second.price)} from Tall. Both can be customized with the listed cup sizes and milk/base options.`,
      intent: 'compare',
      comparison: [first, second],
      suggestions: ['I want something refreshing', 'I want something different', 'Show my bag'],
      preferences: nextPreferences,
    };
  }

  if (isCompare) {
    return {
      text: 'Tell me the two drinks you are deciding between, for example “compare Signature Caffè Latte and Iced Caramel Macchiato”. I will compare their actual menu descriptions, category, calories, price, and listed ingredients.',
      intent: 'compare',
      suggestions: [`Compare ${MENU_ITEMS[0].name} and ${MENU_ITEMS[1].name}`, `Compare ${MENU_ITEMS[4].name} and ${MENU_ITEMS[3].name}`, 'Show available sizes'],
      preferences: nextPreferences,
    };
  }

  if (isCustomisation && namedProducts.length) {
    const product = namedProducts[0];
    return {
      text: `${product.name} starts at ${money(product.price)} for Tall. Available sizes are ${SIZE_OPTIONS.map((size) => `${size.id} (${money(product.price + size.delta)})`).join(', ')}. The listed milk/base choices are ${MILK_OPTIONS.join(', ')}. Open the product card to choose these before adding it to the shared bag.`,
      intent: 'product-info',
      recommendations: [productCard(product, 'Selected from the existing menu catalogue.')],
      suggestions: [`Add ${product.name}`, 'I want something refreshing', 'Show my bag'],
      preferences: nextPreferences,
    };
  }

  if (isMenuQuestion && namedProducts.length) {
    const product = namedProducts[0];
    return {
      text: `${product.name} is in ${product.category}. It starts at ${money(product.price)} for Tall, has ${product.calories} kcal, and is described as: ${product.shortNote} Ingredients listed in the menu: ${product.ingredients.join(', ')}.`,
      intent: 'product-info',
      recommendations: [productCard(product, 'Details are taken directly from the menu data.')],
      suggestions: [`Customize ${product.name}`, 'I want something different', 'Show available sizes'],
      preferences: nextPreferences,
    };
  }

  if (/what does verdant|about verdant|offer|available products/.test(text)) {
    return {
      text: `Verdant Roast is an educational coffee-house storefront with ${MENU_ITEMS.length} beverages across ${[...new Set(MENU_ITEMS.map((item) => item.category))].length} menu families: ${[...new Set(MENU_ITEMS.map((item) => item.category))].join(', ')}. I can help you explore the menu, compare drinks, customize an item, manage your bag, or prepare a sample seat booking.`,
      intent: 'support',
      suggestions: ['I feel tired and want something strong', 'I want something refreshing', 'I want something different'],
      preferences: nextPreferences,
    };
  }

  if (/reward|star|loyalty/.test(text)) {
    return {
      text: 'The Rewards page is a sample loyalty guide. It includes an interactive estimator using the existing example rate of 2 Stars per ₹100 ordered, sample tiers, and redemption milestones. No account or real loyalty balance is required.',
      intent: 'support',
      suggestions: ['I want something sweet', 'I want something light', 'Show my bag'],
      preferences: nextPreferences,
    };
  }

  if (/about page|where can i find|physical|address|hours|delivery|payment/.test(text)) {
    return {
      text: 'The About page contains the project story, craft pillars, and architecture notes. Business hours, physical address, delivery services, and payment policies are not listed in this frontend-only project, so I do not want to guess at them.',
      intent: 'support',
      suggestions: ['What does Verdant Roast offer?', 'I want something refreshing', 'Book a seat'],
      preferences: nextPreferences,
    };
  }

  const recommendations = rankRecommendations(raw, nextPreferences);
  const budgetText = nextPreferences.maxPrice ? ` within ${money(nextPreferences.maxPrice)}` : '';
  const moodText = mood ? ` Because you described feeling ${mood.label}, I prioritized this mood profile. ${mood.reason}` : 'Tell me a mood such as tired, refreshed, cosy, light, sweet, or adventurous and I will change the ranking.';
  const responseText = `I heard “${raw}”. Here are different menu matches${budgetText}.${moodText} I also rotate away from drinks already recommended in this conversation so a new request does not keep returning the same cards.`;
  const nextSeen = [...new Set([...(nextPreferences.seenProductIds || []), ...recommendations.map((product) => product.id)])];

  return {
    text: responseText,
    intent: 'recommendation',
    recommendations: recommendations.map((product, index) => productCard(product, `${mood ? mood.label : 'menu discovery'} match ${index + 1}: ${product.shortNote}`)),
    suggestions: ['I feel tired and want something strong', 'I want something refreshing', 'I want something sweet', 'I want something light', 'I want something different', 'Compare two drinks'],
    preferences: { ...nextPreferences, seenProductIds: nextSeen },
  };
}

export { findMood, rankRecommendations };
