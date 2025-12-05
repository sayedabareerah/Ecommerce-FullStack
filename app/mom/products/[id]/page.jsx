"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchProductById } from "../../../../lib/api/productApi";
import { useCart } from "../../../../context/CartContext";

export default function MomProductDetailPage() {
  const params = useParams();
  const id = params?.id;
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      try {
        const p = await fetchProductById(id);
        setProduct(p);
        if (p.sizes && p.sizes.length > 0) {
          setSize(p.sizes[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div className="page">Loading...</div>;
  if (!product) return <div className="page">Product not found.</div>;

  const isSoldOut =
  typeof product?.stock === "number" && Number(product.stock) <= 0;


  const images =
    product.images && product.images.length > 0 ? product.images : [];

  const handleAddToCart = () => {
    addToCart(product, {
      quantity: 1,
      size: size || null,
      store: "MOM",
    });
    alert("Added to cart");
  };

  const prevImage = () => {
    if (!images.length) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    if (!images.length) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="page">
      <div className="product-detail-layout">
        {/* LEFT SIDE: IMAGE + GALLERY */}
        <div>
          <div
            className="product-detail-image"
            style={{ cursor: images.length ? "zoom-in" : "default" }}
          >
            <div
              className="product-detail-image-inner"
              onClick={() => images.length && setShowModal(true)}
            >
              {images.length > 0 && (
                <img
                  src={images[activeIndex]}
                  alt={`${product.name} image ${activeIndex + 1}`}
                />
              )}
            </div>

            {images.length > 1 && (
              <div className="product-image-nav">
                <button type="button" onClick={prevImage}>
                  ‹
                </button>
                <button type="button" onClick={nextImage}>
                  ›
                </button>
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="product-thumbs-row">
              {images.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={
                    "product-thumb" +
                    (idx === activeIndex ? " product-thumb--active" : "")
                  }
                  onClick={() => setActiveIndex(idx)}
                >
                  <img src={src} alt={`${product.name} thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SIDE: DETAILS */}
        <div className="product-detail-panel">
          <h2 className="page-title">{product.name}</h2>
          {product.category && (
            <div className="page-subtitle">{product.category}</div>
          )}
          <p
            style={{
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "var(--color-primary-strong)",
              marginTop: "0.4rem",
            }}
          >
            ₹{product.price}
            {isSoldOut && (
              <span style={{ marginLeft: "0.5rem", color: "#b91c1c", fontSize: "0.9rem" }}>
                (Sold out)
                </span>
              )}
          </p>

          {product.description && (
            <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
              {product.description}
            </p>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div style={{ marginTop: "0.6rem" }}>
              <label style={{ fontSize: "0.9rem" }}>
                Size
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  style={{ marginTop: "0.25rem" }}
                >
                  {product.sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}

          <div style={{ marginTop: "1.1rem", display: "flex", gap: "0.75rem" }}>
            <button className="btn btn-primary" onClick={handleAddToCart}
            disabled={isSoldOut}
            style={isSoldOut ? { opacity: 0.5, cursor: "not-allowed" } : {}}>{isSoldOut ? "Sold out" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>

      {/* ZOOM MODAL */}
      {showModal && images.length > 0 && (
        <div
          className="image-modal-backdrop"
          onClick={() => setShowModal(false)}
        >
          <div
            className="image-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIndex]}
              alt={`${product.name} large view ${activeIndex + 1}`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
