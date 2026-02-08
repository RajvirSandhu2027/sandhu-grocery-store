"use client";

import { useState, useEffect } from "react";
import { ShoppingCart } from "lucide-react";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
};

/* ===============================
   PRODUCTS
================================ */
const products: Product[] = [
  { id: 1, name: "Tilda Basmati Rice", price: 10.99, image: "/products/tilda-basmati-rice.jpg", category: "Rice" },
  { id: 2, name: "Daawat Basmati Rice", price: 12.49, image: "/products/daawat-basmati-rice.jpg", category: "Rice" },
  { id: 3, name: "Pillsbury Atta", price: 8.99, image: "/products/pillsbury-atta.jpg", category: "Flour" },
  { id: 4, name: "Sharbati Atta", price: 9.49, image: "/products/sharbati-atta.jpg", category: "Flour" },
  { id: 5, name: "Toor Dal", price: 4.99, image: "/products/toor-dal.jpg", category: "Dal/Beans" },
  { id: 6, name: "Masoor Dal", price: 3.99, image: "/products/masoor-dal.jpg", category: "Dal/Beans" },
  { id: 7, name: "Chana Dal", price: 4.49, image: "/products/chana-dal.jpg", category: "Dal/Beans" },
  { id: 8, name: "Kabuli Chana", price: 4.79, image: "/products/kabuli-chana.jpg", category: "Dal/Beans" },
  { id: 9, name: "MDH Garam Masala", price: 2.99, image: "/products/mdh-garam-masala.jpg", category: "Spices" },
  { id: 10, name: "Everest Chili Powder", price: 2.49, image: "/products/everest-chili-powder.jpg", category: "Spices" },
  { id: 11, name: "Turmeric Powder", price: 2.29, image: "/products/turmeric-powder.jpg", category: "Spices" },
  { id: 12, name: "Coriander Powder", price: 2.29, image: "/products/coriander-powder.jpg", category: "Spices" },
  { id: 13, name: "Deep Paratha", price: 5.99, image: "/products/deep-paratha.jpg", category: "Frozen" },
  { id: 14, name: "Haldiram Samosa", price: 6.49, image: "/products/haldiram-samosa.jpg", category: "Frozen" },
  { id: 15, name: "Deep Paneer", price: 5.49, image: "/products/deep-paneer.jpg", category: "Dairy" },
  { id: 16, name: "Amul Butter", price: 3.49, image: "/products/amul-butter.jpg", category: "Dairy" },
  { id: 17, name: "Amul Fresh Cream", price: 2.99, image: "/products/amul-fresh-cream.jpg", category: "Dairy" },
  { id: 18, name: "Lay's Magic Masala", price: 2.19, image: "/products/lays-magic-masala.jpg", category: "Snacks" },
  { id: 19, name: "Haldiram Bhujia", price: 3.19, image: "/products/haldiram-bhujia.jpg", category: "Snacks" },
  { id: 20, name: "Kurkure Masala Munch", price: 1.99, image: "/products/kurkure-masala-munch.jpg", category: "Snacks" },
  { id: 21, name: "Bru Coffee", price: 4.99, image: "/products/bru-coffee.jpg", category: "Drinks" },
  { id: 22, name: "Tata Tea Gold", price: 5.99, image: "/products/tata-tea-gold.jpg", category: "Drinks" },
  { id: 23, name: "Mother's Mango Pickle", price: 4.49, image: "/products/mothers-mango-pickle.jpg", category: "Pickle/Paste" },
  { id: 24, name: "Ginger Garlic Paste", price: 2.79, image: "/products/ginger-garlic-paste.jpg", category: "Pickle/Paste" },
  { id: 25, name: "Green Chilli Paste", price: 2.49, image: "/products/green-chilli-paste.jpg", category: "Pickle/Paste" },
];

export default function HomePage() {
  const [cart, setCart] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        return prev.map(i =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev =>
      prev.map(i =>
        i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i
      )
    );
  };

  const removeItem = (id: number) =>
    setCart(prev => prev.filter(i => i.id !== id));

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HEADER */}
      <header className="sticky top-0 bg-white shadow p-4 flex justify-between items-center z-50">
        <h1 className="text-xl font-bold">Sandhu Grocery Store</h1>

        <input
          placeholder="Search groceries..."
          className="border rounded px-3 py-1 w-64"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <button onClick={() => setDrawer(true)} className="relative">
          <ShoppingCart />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs px-2 rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      {/* PRODUCTS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
        {filtered.map(product => (
          <div key={product.id} className="bg-white rounded shadow p-4 flex flex-col hover:shadow-lg transition">
            <div className="h-36 flex items-center justify-center mb-2">
              <img src={product.image} className="max-h-full object-contain" />
            </div>
            <p className="text-sm font-medium">{product.name}</p>
            <p className="font-bold">${product.price.toFixed(2)}</p>

            <button
              onClick={() => addToCart(product)}
              className="mt-auto bg-green-600 text-white py-1 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* CART DRAWER */}
      {drawer && (
        <div className="fixed right-0 top-0 w-80 h-full bg-white shadow-lg p-4 z-50">
          <button onClick={() => setDrawer(false)}>Close</button>

          {cart.length === 0 ? (
            <p className="mt-6">Your cart is empty</p>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="flex items-center mb-3">
                  <img src={item.image} className="w-12 h-12 object-contain" />
                  <div className="ml-2 flex-1 text-sm">{item.name}</div>
                  <button onClick={() => updateQty(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, 1)}>+</button>
                  <button onClick={() => removeItem(item.id)}>✕</button>
                </div>
              ))}

              <p className="font-bold mt-4">Subtotal: ${subtotal.toFixed(2)}</p>

              <a
                href="/checkout"
                className="block text-center mt-3 bg-green-600 text-white py-2 rounded"
              >
                Checkout
              </a>
            </>
          )}
        </div>
      )}
    </div>
  );
}