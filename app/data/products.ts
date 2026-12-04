export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  accent: string;
  image: string;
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
    accent: "#dce5ff",
    image: "/shipyard/products/wave-runner.svg",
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
    accent: "#eadfff",
    image: "/shipyard/products/pulse-buds.svg",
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
    accent: "#d9f1e7",
    image: "/shipyard/products/orbit-watch.svg",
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
    accent: "#ffe8cf",
    image: "/shipyard/products/spark-speaker.svg",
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
    accent: "#e5e8d5",
    image: "/shipyard/products/trail-pack.svg",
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
    accent: "#d9eef2",
    image: "/shipyard/products/glide-bottle.svg",
    description:
      "A reusable insulated bottle with a leakproof lid and easy-carry loop.",
    specs: ["750ml capacity", "Double-wall steel", "Leakproof lid", "Dishwasher safe"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
