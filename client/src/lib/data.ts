import logo from "@assets/generated_images/logo_for_dheelarh's_collection.png";
import sofa1 from "@assets/stock_images/modern_living_room_f_01298905.jpg";
import sofa2 from "@assets/stock_images/modern_living_room_f_d3fff66d.jpg";
import bag1 from "@assets/stock_images/luxury_women_handbag_2811c932.jpg";
import bag2 from "@assets/stock_images/luxury_women_handbag_06bcc86d.jpg";
import shoe1 from "@assets/stock_images/men_formal_leather_s_ca2bae4c.jpg";
import shoe2 from "@assets/stock_images/men_formal_leather_s_7bf427c9.jpg";
import cloth1 from "@assets/stock_images/african_fashion_mode_715b2250.jpg";
import cloth2 from "@assets/stock_images/african_fashion_mode_ff918084.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export const logoImage = logo;

export const categories: Category[] = [
  { id: "furniture", name: "Furniture", image: sofa1 },
  { id: "fashion", name: "Fashion & Clothing", image: cloth1 },
  { id: "shoes", name: "Shoes", image: shoe1 },
  { id: "bags", name: "Bags & Accessories", image: bag1 },
  { id: "lifestyle", name: "Lifestyle", image: sofa2 },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Luxury Velvet Sofa",
    price: 450000,
    category: "furniture",
    image: sofa1,
    description: "Premium velvet sofa with gold legs, perfect for modern living rooms.",
    isFeatured: true,
  },
  {
    id: "2",
    name: "Minimalist Lounge Chair",
    price: 120000,
    category: "furniture",
    image: sofa2,
    description: "Comfortable and stylish lounge chair in neutral tones.",
  },
  {
    id: "3",
    name: "Classic Leather Oxfords",
    price: 45000,
    category: "shoes",
    image: shoe1,
    description: "Handcrafted genuine leather shoes for the modern gentleman.",
    isFeatured: true,
  },
  {
    id: "4",
    name: "Brown Derby Shoes",
    price: 42000,
    category: "shoes",
    image: shoe2,
    description: "Elegant brown leather shoes suitable for formal occasions.",
  },
  {
    id: "5",
    name: "Designer Tote Bag",
    price: 85000,
    category: "bags",
    image: bag1,
    description: "Spacious and chic tote bag for everyday luxury.",
    isFeatured: true,
  },
  {
    id: "6",
    name: "Evening Clutch",
    price: 35000,
    category: "bags",
    image: bag2,
    description: "Sophisticated clutch bag with gold hardware.",
  },
  {
    id: "7",
    name: "Traditional Agbada Set",
    price: 75000,
    category: "fashion",
    image: cloth1,
    description: "Premium fabric Agbada set with intricate embroidery.",
    isFeatured: true,
  },
  {
    id: "8",
    name: "Modern Ankara Dress",
    price: 35000,
    category: "fashion",
    image: cloth2,
    description: "Stylish Ankara print dress, perfect for any occasion.",
  },
];
