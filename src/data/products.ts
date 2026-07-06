export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: string;
  image: string;
  imageAlt: string;
  images: string[];
  description: string;
  material: string;
  dimensions: string;
  colors: string[];
  weight: string;
  style: string;
}

export const allProducts: Product[] = [
  {
    id: '1',
    name: 'Meridian Sectional Sofa',
    category: 'Living Room',
    price: 4850,
    rating: 4.9,
    reviews: 124,
    inStock: true,
    badge: 'Bestseller',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1312120a9-1775868580998.png',
    imageAlt: 'Large grey sectional sofa in bright modern living room with natural light',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200&auto=format&fit=crop',
    ],

    description:
      'The Meridian Sectional redefines comfort with its deep-seat cushions and modular design. Upholstered in premium performance fabric that resists stains and wear, this sofa is built for real life without compromising on elegance.',
    material: 'Solid hardwood frame, premium performance fabric',
    dimensions: 'W: 110" × D: 68" × H: 34"',
    colors: ['Dove Grey', 'Warm Ivory', 'Slate Blue', 'Charcoal'],
    weight: '185 lbs',
    style: 'Contemporary',
  },
  {
    id: '2',
    name: 'Oslo Dining Table',
    category: 'Dining Room',
    price: 2290,
    rating: 4.8,
    reviews: 87,
    inStock: true,
    badge: 'New',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_16be3c6c2-1772173142757.png',
    imageAlt: 'Elegant solid oak dining table with modern chairs in warm dining room',
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop',
    ],

    description:
      'Crafted from sustainably sourced solid white oak, the Oslo Dining Table features a hand-rubbed oil finish that highlights the natural grain. Seats 6-8 comfortably.',
    material: 'Solid white oak with hand-rubbed oil finish',
    dimensions: 'W: 84" × D: 40" × H: 30"',
    colors: ['Natural Oak', 'Smoked Oak', 'Walnut'],
    weight: '120 lbs',
    style: 'Scandinavian Modern',
  },
  {
    id: '3',
    name: 'Palazzo King Bed',
    category: 'Bedroom',
    price: 3680,
    rating: 4.9,
    reviews: 203,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1721523262943-801b89aca3ef',
    imageAlt: 'Luxurious upholstered king bed with tall headboard in elegant bedroom',
    images: [
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1200&auto=format&fit=crop',
    ],

    description:
      'The Palazzo King Bed commands attention with its floor-to-ceiling upholstered headboard. The solid walnut base and premium bouclé upholstery create a statement piece that anchors any bedroom.',
    material: 'Solid walnut base, premium bouclé upholstery',
    dimensions: 'W: 80" × D: 88" × H: 62"',
    colors: ['Ivory Bouclé', 'Camel', 'Charcoal Linen'],
    weight: '145 lbs',
    style: 'Contemporary Luxe',
  },
  {
    id: '4',
    name: 'Arc Task Chair',
    category: 'Office',
    price: 1490,
    rating: 4.7,
    reviews: 56,
    inStock: true,
    badge: "Editor's Pick",
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1516488d0-1766852411178.png',
    imageAlt: 'Premium ergonomic office chair in minimal home office with wooden desk',
    images: [
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?q=80&w=1200&auto=format&fit=crop',
    ],

    description:
      'Engineered for the modern professional, the Arc Task Chair offers lumbar support and breathable mesh back for all-day comfort. Adjustable in 12 ways.',
    material: 'Aluminum base, breathable mesh back, foam seat',
    dimensions: 'W: 26" × D: 26" × H: 36-42" (adjustable)',
    colors: ['Matte Black', 'Warm White', 'Cognac Leather'],
    weight: '42 lbs',
    style: 'Modern Ergonomic',
  },
  {
    id: '5',
    name: 'Cane & Teak Lounge Chair',
    category: 'Living Room',
    price: 1850,
    rating: 4.8,
    reviews: 78,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1722268994698-b85790171832',
    imageAlt: 'Artisan rattan lounge chair with cushion in bright Scandinavian living room',
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=1200&auto=format&fit=crop',
    ],

    description:
      'Hand-woven cane meets sustainably harvested teak in this artisan lounge chair. Includes a removable cushion in premium outdoor-grade fabric.',
    material: 'Hand-woven cane, solid teak frame',
    dimensions: 'W: 32" × D: 34" × H: 30"',
    colors: ['Natural Cane', 'Whitewashed'],
    weight: '28 lbs',
    style: 'Organic Modern',
  },
  {
    id: '6',
    name: 'Contour Marble Coffee Table',
    category: 'Living Room',
    price: 2980,
    rating: 4.6,
    reviews: 41,
    inStock: false,
    image: 'https://images.unsplash.com/photo-1676213185722-252caa34d1ae',
    imageAlt: 'Sculptural marble and brass coffee table as centerpiece in luxury living room',
    images: [
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200&auto=format&fit=crop',
    ],

    description:
      'A sculptural statement piece. The Contour Coffee Table pairs Calacatta marble with a hand-finished brass base, creating an organic silhouette that elevates any living space.',
    material: 'Calacatta marble top, solid brass base',
    dimensions: 'W: 48" × D: 28" × H: 16"',
    colors: ['Calacatta White', 'Nero Marquina'],
    weight: '95 lbs',
    style: 'Luxury Contemporary',
  },
  {
    id: '7',
    name: 'Coastal Outdoor Sofa Set',
    category: 'Outdoor',
    price: 3200,
    rating: 4.7,
    reviews: 33,
    inStock: true,
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_132c13dfa-1772996518401.png',
    imageAlt: 'Luxury outdoor sofa set on sunlit terrace with ocean view',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    ],

    description:
      'Weather-resistant teak and marine-grade stainless steel construction. Includes 4 deep-seat chairs and a sofa with all-weather cushions rated for UV and rain.',
    material: 'Grade A teak, marine stainless steel, all-weather fabric',
    dimensions: 'Sofa: W: 90" × D: 36" × H: 32"',
    colors: ['Natural Teak', 'Grey Wash'],
    weight: '210 lbs (set)',
    style: 'Coastal Luxury',
  },
  {
    id: '8',
    name: 'Velvet Accent Chair',
    category: 'Living Room',
    price: 1240,
    rating: 4.8,
    reviews: 95,
    inStock: true,
    badge: 'New',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_15ca3d9ba-1772220157825.png',
    imageAlt: 'Plush emerald velvet accent chair with gold legs in elegant living room',
    images: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1200&auto=format&fit=crop',
    ],

    description:
      'A jewel of any room. The Velvet Accent Chair features hand-tufted back cushioning, solid brass legs, and premium Italian velvet that feels as luxurious as it looks.',
    material: 'Italian velvet, solid brass legs, high-density foam',
    dimensions: 'W: 30" × D: 32" × H: 34"',
    colors: ['Emerald', 'Dusty Rose', 'Midnight Blue', 'Champagne'],
    weight: '38 lbs',
    style: 'Glam Contemporary',
  },
];

export const featuredProducts = allProducts.filter((_, i) => i < 8);
