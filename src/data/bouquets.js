// Single source of truth for products: used by the product grid, the
// reservation dropdown and the assistant's system prompt.
export const BOUQUETS = [
  { name: 'Blush Romance', price: 45, emoji: '🌹', tone: 'rose', imageLabel: 'Pink roses bouquet', description: "Soft pink roses with eucalyptus and baby's breath." },
  { name: 'Sunny Morning', price: 38, emoji: '🌻', tone: 'sun', imageLabel: 'Sunflower bouquet', description: 'Bright sunflowers, yellow craspedia and green foliage.' },
  { name: 'Tulip Garden', price: 32, emoji: '🌷', tone: 'tulip', imageLabel: 'Mixed tulip bouquet', description: 'A cheerful mix of seasonal tulips in pastel tones.' },
  { name: 'Cherry Blossom', price: 52, emoji: '🌸', tone: 'blossom', imageLabel: 'Cherry blossom branches', description: 'Delicate blossom branches with white ranunculus.' },
  { name: 'Wildflower Meadow', price: 35, emoji: '🌼', tone: 'meadow', imageLabel: 'Wildflower bouquet', description: 'Daisies, chamomile and lavender, loosely tied.' },
  { name: 'Bella Signature', price: 65, emoji: '💐', tone: 'signature', imageLabel: 'Luxury mixed bouquet', description: "Our florist's choice of the finest blooms of the week." },
];

export const BOUQUET_NAMES = BOUQUETS.map((b) => b.name);

export const GALLERY = [
  { src: 'images/image 1.jpg', width: 2510, height: 2560, alt: 'Large bouquet of deep red roses held in hand' },
  { src: 'images/images 2.jpeg', width: 335, height: 597, alt: 'White bridal bouquet of calla lilies, roses and snapdragons' },
  { src: 'images/Image 3.jpeg', width: 494, height: 619, alt: 'Pink, peach and cream roses with eucalyptus, wrapped in blush paper' },
  { src: 'images/images8.jpeg', width: 204, height: 247, alt: 'Yellow roses, sunflowers and daisies in a glass vase with a yellow bow' },
  { src: 'images/images9.jpeg', width: 399, height: 501, alt: 'Orange gerberas, cream roses and alstroemeria wrapped in kraft paper' },
];
