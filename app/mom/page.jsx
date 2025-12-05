"use client";

import Link from "next/link";

export default function MomHome() {
  return (
    <div className="page">
      <section className="hero">
        <div>
          <div className="hero-badge">
            <span>New</span>
            <span>Curated drops every week</span>
          </div>
          <h1 className="hero-title">
            Everyday elegance for{" "}
            <span className="hero-highlight">The Nafees Clothing</span> circle.
          </h1>
          <p className="page-subtitle" style={{ marginTop: "0.6rem" }}>
            Handpicked dresses, abayas and kurtis your mom would proudly show
            her closest people. Limited pieces, lots of love.
          </p>
          <div style={{ marginTop: "1.4rem", display: "flex", gap: "0.75rem" }}>
            <Link href="/mom/products" className="btn btn-primary">
              Shop new arrivals
            </Link>
            <Link href="/mom/cart" className="btn btn-outline">
              View cart
            </Link>
          </div>
        </div>

        <div className="hero-image-shell">
          <div className="hero-image-inner">
            {/* You can put a nice hero photo under /public/hero-dress.jpg */}
            <img
              src="/hero-dress.jpg"
              alt="Elegant clothing from The Nafees Clothing"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
