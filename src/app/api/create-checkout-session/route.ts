import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { cart, delivery } = body;

    if (!cart?.length) {
      return NextResponse.json(
        { error: "Cart empty" },
        { status: 400 }
      );
    }

    const line_items = cart.map((item: any) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    // Delivery fee
    line_items.push({
      price_data: {
        currency: "usd",
        product_data: { name: "Delivery Fee" },
        unit_amount: 499,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,

      customer_email: delivery?.email,

      automatic_tax: { enabled: true },

      billing_address_collection: "required",
      shipping_address_collection: {
        allowed_countries: ["US"],
      },

      success_url: `${req.headers.get("origin")}/checkout/success`,
      cancel_url: `${req.headers.get("origin")}/checkout`,
    });

    return NextResponse.json({ url: session.url });

  } catch (err: any) {
    console.error("Stripe Error:", err.message);

    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
