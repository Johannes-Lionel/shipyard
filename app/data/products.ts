export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#dce5ff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#eadfff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "A simple smartwatch for everyday movement.",
    price: 179,
    category: "Wearables",
    emoji: "⌚",
    accent: "#d9f1e7",
    description:
      "Track your activity, check notifications, and keep your day on schedule.",
    specs: ["Fitness tracking", "7-day battery", "Water resistant", "GPS"],
  },
  {
    id: "spark-speaker",
    name: "Spark Speaker",
    tagline: "Big sound in a small, portable package.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#ffe8cf",
    description:
      "A pocket-sized Bluetooth speaker made for music at home or on the go.",
    specs: ["Bluetooth 5", "12h battery", "USB-C charging", "Splash resistant"],
  },
  {
    id: "trail-pack",
    name: "Trail Pack",
    tagline: "A lightweight bag for commutes and day hikes.",
    price: 74,
    category: "Gadgets",
    emoji: "🎒",
    accent: "#e5e8d5",
    description:
      "A durable everyday backpack with room for your essentials and a laptop.",
    specs: ["20L capacity", "Laptop sleeve", "Water-resistant fabric", "Padded straps"],
  },
  {
    id: "glide-bottle",
    name: "Glide Bottle",
    tagline: "Keep your drink cold from the first mile to the last.",
    price: 32,
    category: "Gadgets",
    emoji: "🧴",
    accent: "#d9eef2",
    description:
      "A reusable insulated bottle with a leakproof lid and easy-carry loop.",
    specs: ["750ml capacity", "Double-wall steel", "Leakproof lid", "Dishwasher safe"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
