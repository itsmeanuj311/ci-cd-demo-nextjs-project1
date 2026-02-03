import { Product, Category } from '@/types/product';

export const categories: Category[] = [
  { id: '1', name: 'Smartphones', slug: 'smartphones' },
  { id: '2', name: 'Laptops', slug: 'laptops' },
  { id: '3', name: 'Tablets', slug: 'tablets' },
  { id: '4', name: 'Headphones', slug: 'headphones' },
  { id: '5', name: 'Smart Watches', slug: 'smart-watches' },
  { id: '6', name: 'Cameras', slug: 'cameras' },
  { id: '7', name: 'Gaming', slug: 'gaming' },
  { id: '8', name: 'Accessories', slug: 'accessories' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    description: 'The latest iPhone with A17 Pro chip, titanium design, and advanced camera system',
    price: 1199,
    originalPrice: 1299,
    category: 'Smartphones',
    brand: 'Apple',
    image: '/api/placeholder/300/300',
    rating: 4.8,
    reviews: 2453,
    inStock: true,
    features: ['A17 Pro Chip', 'Titanium Design', '48MP Camera', 'ProMotion Display'],
    specifications: {
      'Display': '6.7" Super Retina XDR',
      'Storage': '256GB',
      'Camera': '48MP Main + 12MP Ultra Wide',
      'Battery': 'Up to 29 hours video playback'
    }
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Premium Android smartphone with S Pen, 200MP camera, and Galaxy AI features',
    price: 1099,
    originalPrice: 1199,
    category: 'Smartphones',
    brand: 'Samsung',
    image: '/api/placeholder/300/300',
    rating: 4.7,
    reviews: 1832,
    inStock: true,
    features: ['200MP Camera', 'S Pen Included', 'Galaxy AI', '5000mAh Battery'],
    specifications: {
      'Display': '6.8" Dynamic AMOLED 2X',
      'Storage': '256GB',
      'Camera': '200MP Main + 50MP Periscope',
      'Battery': '5000mAh'
    }
  },
  {
    id: '3',
    name: 'MacBook Pro 16"',
    description: 'Powerful laptop with M3 Pro chip, stunning Liquid Retina XDR display',
    price: 2499,
    originalPrice: 2699,
    category: 'Laptops',
    brand: 'Apple',
    image: '/api/placeholder/300/300',
    rating: 4.9,
    reviews: 987,
    inStock: true,
    features: ['M3 Pro Chip', '16" Liquid Retina XDR', '22-hour Battery', '6 Speakers'],
    specifications: {
      'Processor': 'Apple M3 Pro',
      'Memory': '18GB Unified Memory',
      'Storage': '512GB SSD',
      'Display': '16.2" Liquid Retina XDR'
    }
  },
  {
    id: '4',
    name: 'Dell XPS 15',
    description: 'High-performance Windows laptop with OLED display and powerful graphics',
    price: 1899,
    originalPrice: 2099,
    category: 'Laptops',
    brand: 'Dell',
    image: '/api/placeholder/300/300',
    rating: 4.6,
    reviews: 654,
    inStock: true,
    features: ['Intel Core i7', 'NVIDIA RTX 4050', 'OLED Display', 'Thunderbolt 4'],
    specifications: {
      'Processor': 'Intel Core i7-13700H',
      'Memory': '16GB DDR5',
      'Storage': '1TB SSD',
      'Display': '15.6" 3.5K OLED'
    }
  },
  {
    id: '5',
    name: 'AirPods Pro 2',
    description: 'Active noise cancelling earbuds with personalized spatial audio',
    price: 249,
    originalPrice: 279,
    category: 'Headphones',
    brand: 'Apple',
    image: '/api/placeholder/300/300',
    rating: 4.7,
    reviews: 3421,
    inStock: true,
    features: ['Active Noise Cancellation', 'Spatial Audio', 'MagSafe Charging', '6hr Battery'],
    specifications: {
      'Battery Life': '6 hours listening time',
      'Charging Case': '30 hours total listening',
      'Connectivity': 'Bluetooth 5.3',
      'Water Resistance': 'IPX4'
    }
  },
  {
    id: '6',
    name: 'Sony WH-1000XM5',
    description: 'Industry leading noise cancelling headphones with exceptional sound quality',
    price: 379,
    originalPrice: 399,
    category: 'Headphones',
    brand: 'Sony',
    image: '/api/placeholder/300/300',
    rating: 4.8,
    reviews: 2156,
    inStock: true,
    features: ['Industry Leading ANC', '30-hour Battery', 'Multipoint Connection', 'LDAC Support'],
    specifications: {
      'Battery Life': '30 hours',
      'Charging': '3 min charge = 3 hours playback',
      'Drivers': '30mm',
      'Weight': '250g'
    }
  },
  {
    id: '7',
    name: 'Apple Watch Series 9',
    description: 'Advanced smartwatch with health monitoring and fitness tracking',
    price: 399,
    originalPrice: 429,
    category: 'Smart Watches',
    brand: 'Apple',
    image: '/api/placeholder/300/300',
    rating: 4.6,
    reviews: 1876,
    inStock: true,
    features: ['Health Monitoring', 'GPS + Cellular', 'Water Resistant', '18-hour Battery'],
    specifications: {
      'Display': 'Always-On Retina LTPO OLED',
      'Water Resistance': '50m water resistant',
      'Battery Life': '18 hours',
      'Sensors': 'Blood oxygen, ECG, Temperature'
    }
  },
  {
    id: '8',
    name: 'iPad Pro 12.9"',
    description: 'Professional tablet with M2 chip and stunning Liquid Retina XDR display',
    price: 1099,
    originalPrice: 1199,
    category: 'Tablets',
    brand: 'Apple',
    image: '/api/placeholder/300/300',
    rating: 4.8,
    reviews: 1234,
    inStock: true,
    features: ['M2 Chip', 'Liquid Retina XDR', 'ProMotion', '5G Connectivity'],
    specifications: {
      'Display': '12.9" Liquid Retina XDR',
      'Chip': 'Apple M2',
      'Storage': '128GB',
      'Camera': '12MP Wide + 10MP Ultra Wide'
    }
  },
  {
    id: '9',
    name: 'PlayStation 5',
    description: 'Next-gen gaming console with ultra-high speed SSD and immersive gaming',
    price: 499,
    originalPrice: 549,
    category: 'Gaming',
    brand: 'Sony',
    image: '/api/placeholder/300/300',
    rating: 4.7,
    reviews: 3421,
    inStock: false,
    features: ['4K Gaming', 'Ray Tracing', '3D Audio', 'Ultra-fast SSD'],
    specifications: {
      'Storage': '825GB SSD',
      'Graphics': 'Up to 4K 120fps',
      'Audio': 'Tempest 3D AudioTech',
      'Backwards Compatibility': 'PS4 games'
    }
  },
  {
    id: '10',
    name: 'Canon EOS R6 Mark II',
    description: 'Professional mirrorless camera with advanced autofocus and video capabilities',
    price: 2499,
    originalPrice: 2799,
    category: 'Cameras',
    brand: 'Canon',
    image: '/api/placeholder/300/300',
    rating: 4.8,
    reviews: 543,
    inStock: true,
    features: ['24.2MP Full Frame', 'DIGIC X Processor', 'In-body Stabilization', '4K 60fps Video'],
    specifications: {
      'Sensor': '24.2MP Full-Frame CMOS',
      'ISO Range': '100-102400',
      'Video': '4K 60fps, Full HD 120fps',
      'Autofocus': '1053 AF points'
    }
  },
  {
    id: '11',
    name: 'Samsung Galaxy Tab S9 Ultra',
    description: 'Premium Android tablet with massive 14.6" display and S Pen included',
    price: 1199,
    originalPrice: 1299,
    category: 'Tablets',
    brand: 'Samsung',
    image: '/api/placeholder/300/300',
    rating: 4.5,
    reviews: 876,
    inStock: true,
    features: ['14.6" AMOLED Display', 'S Pen Included', 'Snapdragon 8 Gen 2', 'IP68 Water Resistant'],
    specifications: {
      'Display': '14.6" Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 2 for Galaxy',
      'Storage': '256GB',
      'Battery': '11200mAh'
    }
  },
  {
    id: '12',
    name: 'Xbox Series X',
    description: 'Most powerful Xbox console with 12 TFLOPS of processing power',
    price: 499,
    originalPrice: 549,
    category: 'Gaming',
    brand: 'Microsoft',
    image: '/api/placeholder/300/300',
    rating: 4.6,
    reviews: 2876,
    inStock: true,
    features: ['12 TFLOPS Power', '4K Gaming', 'Quick Resume', 'Xbox Game Pass'],
    specifications: {
      'Processor': 'Custom Zen 2 CPU',
      'Graphics': '12 TFLOPS GPU',
      'Memory': '16GB GDDR6',
      'Storage': '1TB SSD'
    }
  }
];
