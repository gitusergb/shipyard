
export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  stock: number;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 2499,
    category: "Shoes",
    description: "Comfortable running shoes for everyday use.",
    image: "👟",
    stock: 15,
  },
  {
    id: "urban-backpack",
    name: "Urban Backpack",
    price: 1799,
    category: "Bags",
    description: "A stylish backpack for work and travel.",
    image: "🎒",
    stock: 20,
  },
  {
    id: "smart-watch",
    name: "Smart Watch",
    price: 3999,
    category: "Electronics",
    description: "A smart watch with fitness tracking features.",
    image: "⌚",
    stock: 10,
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    price: 2999,
    category: "Electronics",
    description: "Enjoy music with wireless headphones.",
    image: "🎧",
    stock: 12,
  },
  {
    id: "classic-tshirt",
    name: "Classic T-Shirt",
    price: 799,
    category: "Clothing",
    description: "A comfortable cotton t-shirt.",
    image: "👕",
    stock: 30,
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    price: 1299,
    category: "Accessories",
    description: "Modern sunglasses for everyday style.",
    image: "🕶️",
    stock: 18,
  },
  {
    id: "travel-mug",
    name: "Travel Mug",
    price: 599,
    category: "Accessories",
    description: "A reusable mug for your daily coffee.",
    image: "☕",
    stock: 25,
  },
  {
    id: "gaming-mouse",
    name: "Gaming Mouse",
    price: 1499,
    category: "Electronics",
    description: "A responsive mouse designed for gaming.",
    image: "🖱️",
    stock: 14,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
