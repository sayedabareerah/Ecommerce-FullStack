"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchProducts } from "../../../lib/api/productApi";

const ProductCard = ({ product }) => {
  return (
    <article className="product-card">
      <div className="product-card-image">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} />
        ) : null}
      </div>
      <div className="product-card-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">₹{product.price}</p>
        {product.category && (
          <div className="product-meta">{product.category}</div>
        )}
        <div style={{ marginTop: "0.5rem" }}>
          <Link
            href={`/mom/products/${product._id}`}
            className="btn btn-outline"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
};

export default function MomProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const list = await fetchProducts("MOM");
        setProducts(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="page">
      <header className="page-header">
        <h2 className="page-title">All dresses</h2>
        <p className="page-subtitle">
          Browse through The Nafees Clothing collection curated by your mom.
        </p>
      </header>

      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>No products yet. Ask admin to add some pretty dresses ✨</p>
      ) : (
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
