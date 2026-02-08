"use client";

import { useEffect, useState } from "react";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

type DeliveryInfo = {
  name: string;
  address: string;
  phone: string;
  email?: string;
};

export default function PaymentPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [delivery, setDelivery] = useState<DeliveryInfo | null>(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const savedDelivery = localStorage.getItem("delivery");

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedDelivery) {
      const data = JSON.parse(savedDelivery);
      setDelivery(data);
      setEmail(data.email || ""); // prefill email if saved
    }
  }, []);

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handlePayment = async () => {
    if (!email) {
      alert("Please enter your email to receive the receipt.");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart, delivery: { ...delivery, email } }),
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url; // redirect to Stripe Checkout
    } else {
      setLoading(false);
      alert("Error creating Stripe session.");
    }
  };

  if (!cart.length || !delivery) return <div className="p-6">Loading...</div>;

  return (
    <div className="min-h-screen p-6 bg-gray-50 flex justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Confirm & Pay</h1>

        <div className="mb-4">
          <h2 className="font-semibold">Delivery Info</h2>
          <p>{delivery.name}</p>
          <p>{delivery.address}</p>
          <p>{delivery.phone}</p>

          <label className="block mt-2">
            Email (for receipt)
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded p-2 mt-1"
              placeholder="you@example.com"
            />
          </label>
        </div>

        <div className="mb-4">
          <h2 className="font-semibold">Cart Summary</h2>
          <ul className="space-y-1 max-h-40 overflow-y-auto">
            {cart.map((i) => (
              <li key={i.id} className="flex justify-between text-sm">
                <span>{i.name} x{i.quantity}</span>
                <span>${(i.price * i.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <p className="font-bold mt-2 text-right">Total: ${total.toFixed(2)}</p>
        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
        >
          {loading ? "Redirecting..." : "Pay with Stripe"}
        </button>
      </div>
    </div>
  );
}