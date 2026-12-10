
export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  emoji: string;
  description: string;
};

export type Shop = {
  id: string;
  name: string;
  category: string;
  distance: string;
  emoji: string;
  description: string;
};

export const categories = [
  "All",
  "Groceries",
  "Fruits",
  "Vegetables",
  "Electronics",
  "Fashion",
  "Home",
  "Bakery",
  "Dairy",
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Fresh Apples",
    price: 120,
    category: "Fruits",
    emoji: "🍎",
    description: "Fresh and crisp apples selected for everyday freshness.",
  },
  {
    id: "p2",
    name: "Organic Rice",
    price: 80,
    category: "Groceries",
    emoji: "🍚",
    description: "Quality rice suitable for everyday meals.",
  },
  {
    id: "p3",
    name: "Milk Packet",
    price: 30,
    category: "Dairy",
    emoji: "🥛",
    description: "Fresh milk for your daily needs.",
  },
  {
    id: "p4",
    name: "Fresh Bread",
    price: 45,
    category: "Bakery",
    emoji: "🍞",
    description: "Soft bread for breakfast and snacks.",
  },
  {
    id: "p5",
    name: "Tomatoes",
    price: 35,
    category: "Vegetables",
    emoji: "🍅",
    description: "Fresh tomatoes for your kitchen.",
  },
  {
    id: "p6",
    name: "Wireless Earbuds",
    price: 899,
    category: "Electronics",
    emoji: "🎧",
    description: "Compact wireless earbuds for everyday listening.",
  },
  {
    id: "p7",
    name: "Cotton T-Shirt",
    price: 299,
    category: "Fashion",
    emoji: "👕",
    description: "Comfortable cotton T-shirt for daily wear.",
  },
  {
    id: "p8",
    name: "Ceramic Coffee Mug",
    price: 149,
    category: "Home",
    emoji: "☕",
    description: "A simple ceramic mug for your favourite drink.",
  },
];

export const shops: Shop[] = [
  {
    id: "s1",
    name: "Fresh Mart",
    category: "Groceries",
    distance: "0.5 km",
    emoji: "🛒",
    description: "Everyday groceries and household essentials.",
  },
  {
    id: "s2",
    name: "Green Basket",
    category: "Fruits & Vegetables",
    distance: "0.8 km",
    emoji: "🥬",
    description: "Fresh fruits and vegetables for your family.",
  },
  {
    id: "s3",
    name: "Tech Corner",
    category: "Electronics",
    distance: "1.2 km",
    emoji: "🎧",
    description: "Electronics and useful accessories.",
  },
  {
    id: "s4",
    name: "Style Street",
    category: "Fashion",
    distance: "1.5 km",
    emoji: "👕",
    description: "Clothing and fashion essentials.",
  },
  {
    id: "s5",
    name: "Daily Dairy",
    category: "Dairy",
    distance: "0.6 km",
    emoji: "🥛",
    description: "Milk, dairy products and daily essentials.",
  },
  {
    id: "s6",
    name: "Home Needs",
    category: "Home",
    distance: "1.1 km",
    emoji: "🏠",
    description: "Useful products for your home.",
  },
];
