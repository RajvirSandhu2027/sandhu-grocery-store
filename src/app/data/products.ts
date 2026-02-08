export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

export const products: Product[] = [
  { id: 1, name: "Sneakers", price: 79, image: "/images/sneakers.jpg", category: "Shoes" },
  { id: 2, name: "Backpack", price: 49, image: "/images/backpack.jpg", category: "Accessories" },
  { id: 3, name: "T-Shirt", price: 25, image: "/images/tshirt.jpg", category: "Clothing" },
];
