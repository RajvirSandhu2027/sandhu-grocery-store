"use client";

import { useState, useEffect } from "react";

/* ===============================
   WASHINGTON STATE PRICING
================================ */
const TAX_RATE = 0.1025; // 10.25% Seattle/King County
const DELIVERY_FEE = 4.99;
const FREE_DELIVERY_THRESHOLD = 50;

export default function CheckoutPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  /* ===============================
     LOAD CART
  ================================ */
  useEffect(() => {
    const saved = localStorage.getItem("cart");

    if (saved) {
      const parsed = JSON.parse(saved);

      const normalized = parsed.map((item: any) => ({
        ...item,
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1,
      }));

      setCart(normalized);
    }
  }, []);

  /* ===============================
     SAVE CART
  ================================ */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /* ===============================
     QUANTITY
  ================================ */
  const updateQuantity = (id: number, delta: number) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  /* ===============================
     PRICE CALCULATIONS
  ================================ */
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * TAX_RATE;

  const delivery =
    subtotal >= FREE_DELIVERY_THRESHOLD || cart.length === 0
      ? 0
      : DELIVERY_FEE;

  const total = subtotal + tax + delivery;

  /* ===============================
     STRIPE PAYMENT
  ================================ */
  const handlePayment = async () => {
    if (!name || !email || !address || !phone) {
      alert("Please fill all delivery fields.");
      return;
    }

    if (!cart.length) {
      alert("Cart is empty.");
      return;
    }

    setLoading(true);

    const cartWithImages = cart.map(item => ({
      ...item,
      image: `${window.location.origin}${item.image}`,
    }));

    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cart: cartWithImages,
          delivery: { name, email, address, phone },
          fees: { tax, delivery },
        }),
      });

      const data = await res.json();

      if (data.url) {
        localStorage.removeItem("cart");
        window.location.href = data.url;
      } else {
        alert("Stripe session failed.");
        setLoading(false);
      }
    } catch {
      alert("Payment failed.");
      setLoading(false);
    }
  };

  /* ===============================
     UI
  ================================ */
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
      <div className="grid md:grid-cols-2 gap-8 w-full max-w-6xl">

        {/* DELIVERY FORM */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4">Delivery Information</h2>

          <input
            placeholder="Full Name"
            className="w-full border p-2 mb-3 rounded"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <input
            placeholder="Email"
            className="w-full border p-2 mb-3 rounded"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <textarea
            placeholder="Address"
            className="w-full border p-2 mb-3 rounded"
            value={address}
            onChange={e => setAddress(e.target.value)}
          />

          <input
            placeholder="Phone"
            className="w-full border p-2 mb-3 rounded"
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded font-semibold mt-4"
          >
            {loading ? "Redirecting..." : "Pay with Stripe"}
          </button>
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

          <div className="max-h-80 overflow-y-auto mb-4">
            {cart.map(item => (
              <div
                key={item.id}
                className="flex items-center border-b pb-2 mb-2"
              >
                <img
                  src={`${window.location.origin}${item.image}`}
                  alt={item.name}
                  className="w-14 h-14 object-contain"
                />

                <div className="ml-3 flex-1">
                  <p className="font-medium">{item.name}</p>

                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-2 bg-gray-200 rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-2 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>

                <p className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          {/* TOTALS */}
          <div className="space-y-2 border-t pt-3 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery</span>
              <span>
                {delivery === 0 ? "FREE" : `$${delivery.toFixed(2)}`}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Tax (10.25%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
