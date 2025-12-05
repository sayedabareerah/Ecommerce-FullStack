"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ThankYouPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const pm = searchParams.get("pm"); // payment method: "UPI" or "COD"

  const isUPI = pm === "UPI";

  return (
    <div className="page">
      <section className="thankyou-hero">
        <div className="thankyou-badge">
          <span>✓</span>
          <span>Order placed successfully</span>
        </div>

        <h1 className="thankyou-title">
          Thank you for choosing{" "}
          <span className="hero-highlight">The Nafees Clothing</span>.
        </h1>

        <p className="thankyou-subtitle">
          Your order is now with us. We&apos;ll review it and your mom will
          arrange packing & delivery with lots of care.
        </p>

        {orderId && (
          <div style={{ marginTop: "0.8rem" }}>
            <span className="pill">
              <span>Order reference:</span>
              <strong>{orderId.slice(-6)}</strong>
            </span>
          </div>
        )}
      </section>

      <section className="thankyou-card card-soft">
        <h3 style={{ marginTop: 0, marginBottom: "0.8rem", fontSize: "1rem" }}>
          What happens next?
        </h3>

        <ul
          style={{
            margin: 0,
            paddingLeft: "1.2rem",
            fontSize: "0.9rem",
            color: "var(--color-text-muted)",
            lineHeight: 1.6,
          }}
        >
          <li>
            You&apos;ll receive a WhatsApp or call from mom to confirm your
            address and delivery timing.
          </li>
          {isUPI ? (
            <li>
              Since you chose <strong>UPI</strong>, you&apos;ll get a{" "}
              <strong>7% discount</strong> on your total bill. Please complete
              the UPI payment when mom shares the UPI ID or QR.
            </li>
          ) : (
            <li>
              You selected <strong>Cash on Delivery (COD)</strong>. Please keep
              the amount ready when the parcel arrives.
            </li>
          )}
          <li>
            If you have any questions, you can reply directly to mom on
            WhatsApp.
          </li>
        </ul>

        <div
          style={{
            marginTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            gap: "0.75rem",
            flexWrap: "wrap",
          }}
        >
          <Link href="/mom/products" className="btn btn-outline">
            Continue shopping
          </Link>
          <Link href="/mom/cart" className="btn btn-ghost">
            Go to cart
          </Link>
        </div>
      </section>
    </div>
  );
}
