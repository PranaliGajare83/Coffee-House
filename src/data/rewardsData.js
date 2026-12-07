export const REWARD_TIERS = [
  {
    id: 'green-tier',
    name: 'Green Member',
    starsRequired: '0 – 249 Stars',
    accent: '#006241',
    summary: 'Start earning 2 Stars for every ₹100 spent in-store or via sample orders.',
    perks: [
      'Birthday handcrafted beverage on the house',
      'Complimentary flavor syrup customization on Fridays',
      'Early preview access to seasonal roast releases',
    ],
  },
  {
    id: 'gold-tier',
    name: 'Gold Reserve',
    starsRequired: '250+ Stars Annually',
    accent: '#9A6B2F',
    summary: 'Unlock elevated craft perks, free milk alternatives, and priority seasonal tastings.',
    perks: [
      'Free Espresso shot or Oat/Almond milk upgrade on every drink',
      'Double Star Days every first Tuesday of the month',
      'Complimentary handcrafted drink every 150 Stars',
    ],
  },
];

export const REWARD_MILESTONES = [
  {
    stars: 50,
    title: 'Customize Your Brew',
    description: 'Add an extra espresso shot, oat milk upgrade, or caramel drizzle free.',
    sampleDrinkId: 'classic-caffe-americano',
  },
  {
    stars: 150,
    title: 'Handcrafted Hot or Cold Coffee',
    description: 'Redeem for any Tall or Grande Caffè Latte, Cold Brew, or Chai Latte.',
    sampleDrinkId: 'caffe-latte',
  },
  {
    stars: 250,
    title: 'Signature Frappuccino or Reserve Pour',
    description: 'Enjoy any blended Frappuccino or Ceremonial Matcha beverage on us.',
    sampleDrinkId: 'java-chip-frappuccino',
  },
  {
    stars: 400,
    title: 'Whole Bean Bag or Ceramic Tumbler',
    description: 'Take home a 250g single-origin roast bag or matte stoneware cup.',
    sampleDrinkId: 'ceremonial-matcha-latte',
  },
];
