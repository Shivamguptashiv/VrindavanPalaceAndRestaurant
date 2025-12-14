import { Room, Restaurant, BlogPost, SiteSettings, MenuCategory } from './types';

export const INITIAL_ROOMS: Room[] = [
  {
    id: '1',
    name: 'Royal Executive Suite',
    description: 'A spacious modern suite featuring elegant wooden wall paneling, false ceilings with ambient LED lighting, and a luxurious king-size bed. Perfect for a premium stay.',
    price: 2499,
    image: 'https://picsum.photos/800/600?random=1',
    amenities: ['King Size Bed', 'AC', 'LED TV', 'Room Service', 'Free Wi-Fi', 'Wardrobe'],
    capacity: 2,
    available: true,
  },
  {
    id: '2',
    name: 'Deluxe Comfort Room',
    description: 'Designed for comfort and style, this room offers modern amenities, a cozy ambiance with contemporary interiors, and a pristine attached bathroom.',
    price: 1899,
    image: 'https://picsum.photos/800/600?random=2',
    amenities: ['Queen Size Bed', 'AC', 'TV', 'Geyser', '24/7 Power Backup'],
    capacity: 2,
    available: true,
  },
  {
    id: '3',
    name: 'Standard Room',
    description: 'An affordable yet luxurious option for travelers, offering a clean, well-lit space with all essential modern conveniences.',
    price: 1499,
    image: 'https://picsum.photos/800/600?random=3',
    amenities: ['Double Bed', 'Fan/AC', 'Room Service', 'Attached Bath'],
    capacity: 2,
    available: true,
  },
];

export const INITIAL_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Vrindavan Palace & Restro',
    cuisine: 'North Indian, Chinese, Continental & South Indian',
    description: 'A vibrant dining destination featuring modern decor, a celebratory atmosphere with custom lighting, and a diverse menu ranging from spicy Tandoori starters to creamy Shakes.',
    hours: '10:00 AM - 11:00 PM',
    image: 'https://picsum.photos/800/600?random=4',
    menuLink: '#menu',
  }
];

export const FULL_MENU: MenuCategory[] = [
  {
    id: 'beverages',
    title: 'Beverages',
    items: [
      { name: 'Soft Drink', price: 25 },
      { name: 'Masala Tea', price: 19 },
      { name: 'Hot Coffee', price: 29 },
      { name: 'Cold Coffee', price: 89 },
      { name: 'Cold Coffee With Ice-Cream', price: 119 },
      { name: 'Vrindavan Special Lassi', price: 59 },
      { name: 'Mint Mojito', price: 99 },
      { name: 'Kit Kat Shake', price: 109 },
      { name: 'Oreo Shake', price: 119 },
    ]
  },
  {
    id: 'breakfast',
    title: 'Breakfast & Snacks',
    items: [
      { name: 'Aloo Paratha', price: 69 },
      { name: 'Mix Paratha', price: 79 },
      { name: 'Paneer Paratha', price: 99 },
      { name: 'Butter Toast', price: 49 },
      { name: 'Paneer Chole Bhature', price: 119 },
      { name: 'Pav Bhaji', price: 79 },
      { name: 'Veg Grill Sandwich', price: 79 },
      { name: 'Club Sandwich', price: 129 },
    ]
  },
  {
    id: 'starters',
    title: 'Veg Chinese Starter',
    items: [
      { name: 'Veg Spring Roll', price: 109 },
      { name: 'Crispy Corn', price: 149 },
      { name: 'Chilli Potato', price: 99 },
      { name: 'Honey Chilli Potato', price: 109 },
      { name: 'Paneer Chilli Dry', price: 159 },
      { name: 'Paneer 65', price: 169 },
      { name: 'Manchow Soup', price: 109 },
    ]
  },
  {
    id: 'main_course',
    title: 'Indian Main Course',
    items: [
      { name: 'Dal Handi', price: 159 },
      { name: 'Dal Makhani', price: 179 },
      { name: 'Shahi Paneer', price: 259 },
      { name: 'Kadai Paneer', price: 269 },
      { name: 'Paneer Butter Masala', price: 279 },
      { name: 'Kaju Curry', price: 319 },
      { name: 'Malai Kofta', price: 279 },
      { name: 'Mix Veg', price: 169 },
    ]
  },
  {
    id: 'tandoor',
    title: 'Tandoor & Breads',
    items: [
      { name: 'Paneer Tikka', price: 249 },
      { name: 'Malai Chaap', price: 199 },
      { name: 'Tandoori Roti', price: 15 },
      { name: 'Butter Naan', price: 50 },
      { name: 'Garlic Naan', price: 60 },
      { name: 'Stuffed Naan', price: 70 },
      { name: 'Lachha Paratha', price: 40 },
    ]
  },
  {
    id: 'continental',
    title: 'Continental & Pizza',
    items: [
      { name: 'Veg Burger', price: 49 },
      { name: 'Cheese Burger', price: 69 },
      { name: 'White Sauce Pasta', price: 149 },
      { name: 'Red Sauce Pasta', price: 139 },
      { name: 'Margarita Pizza', price: 199 },
      { name: 'Farm House Pizza', price: 319 },
      { name: 'Vdn. Spl. Green Garden Pizza', price: 349 },
    ]
  },
  {
    id: 'south_indian',
    title: 'South Indian',
    items: [
      { name: 'Masala Dosa', price: 99 },
      { name: 'Paneer Dosa', price: 119 },
      { name: 'Cheese Dosa', price: 139 },
      { name: 'Vdn. Spl. Dosa', price: 149 },
      { name: 'Idli Sambhar', price: 79 }, /* Assumed combo based on components */
      { name: 'Veg Onion Uttapam', price: 129 },
    ]
  }
];

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Celebrations at Vrindavan Restro',
    excerpt: 'Make your birthdays and anniversaries special with our dedicated party themes and delicious food.',
    content: 'Full content...',
    author: 'Manager',
    date: '2023-11-15',
    category: 'Events',
    image: 'https://picsum.photos/800/400?random=6',
  },
  {
    id: '2',
    title: 'The Beauty of Narora',
    excerpt: 'Explore the scenic banks of the Ganges and the serene environment surrounding our hotel.',
    content: 'Full content...',
    author: 'Travel Desk',
    date: '2023-12-01',
    category: 'Travel',
    image: 'https://picsum.photos/800/400?random=7',
  },
];

export const INITIAL_SETTINGS: SiteSettings = {
  contactPhone: '+91 99171 07070',
  contactEmail: 'vrindavanpalaceandrestaurant@gmail.com',
  contactAddress: 'In Front of Saraswati Vidya Mandir, NAPS Road, Narora (Bulandshahr)',
  welcomeMessage: 'Experience Royal Hospitality at Vrindavan Palace & Restro',
};