"use client";

import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 p-6">
      <div className="bg-white p-8 rounded-xl shadow-md text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-green-700 mb-4">Payment Successful!</h1>
        <p className="mb-6 text-gray-700">
          Thank you for your order. A receipt has been sent to your email.
        </p>

        <Link
          href="/"
          className="bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded-lg"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}