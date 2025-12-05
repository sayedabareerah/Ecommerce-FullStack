"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../../context/CartContext";
import { createOrder } from "../../../lib/api/orderApi";

export default function MomCheckoutPage() {
  const { cartItems, clearCartForStore, totalForStore } = useCart();
  const momItems = cartItems.filter((item) => item.store === "MOM");
  const router = useRouter();

  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    paymentMethod: "COD",
  });

  const total = totalForStore("MOM");
  const discount =
    form.paymentMethod === "UPI" ? Math.round(total * 0.07) : 0;
  const finalTotal = total - discount;

  if (momItems.length === 0) {
    return (
      <div className="page">
        <h2 className="page-title">Checkout</h2>
        <p className="page-subtitle">Your cart is empty for now.</p>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const orderPayload = {
      store: "MOM",
      items: momItems.map((item) => ({
        productId: item.product._id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        size: item.size || null,
      })),
      customerName: form.customerName,
      customerPhone: form.customerPhone,
      customerAddress: form.customerAddress,
      paymentMethod: form.paymentMethod,
    };

    try {
      await createOrder(orderPayload);
      clearCartForStore("MOM");
      alert("Order placed successfully!");
      router.push("/mom");
    } catch (err) {
      console.error(err);
      alert("Error placing order");
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <h2 className="page-title">Checkout</h2>
        <p className="page-subtitle">
          Add your details and confirm your The Nafees Clothing order.
        </p>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr)",
          gap: "1.8rem",
        }}
      >
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="card-soft"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.8rem",
          }}
        >
          <div>
            <label style={{ fontSize: "0.85rem" }}>Name</label>
            <input
              name="customerName"
              className="form-field"
              placeholder="Your name"
              value={form.customerName}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "0.85rem" }}>Phone</label>
            <input
              name="customerPhone"
              className="form-field"
              placeholder="Phone number"
              value={form.customerPhone}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "0.85rem" }}>Delivery address</label>
            <textarea
              name="customerAddress"
              placeholder="House / street / area / city"
              value={form.customerAddress}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "0.85rem" }}>Payment method</label>
            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              style={{ marginTop: "0.25rem" }}
            >
              <option value="COD">Cash on Delivery (COD)</option>
              <option value="UPI">UPI (7% discount)</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: "0.8rem" }}>
            Place order
          </button>
        </form>

        {/* Summary */}
        <aside className="card">
          <h3 style={{ margin: 0, marginBottom: "0.8rem", fontSize: "1rem" }}>
            Order summary
          </h3>
          <div style={{ maxHeight: 220, overflowY: "auto", marginBottom: "0.8rem" }}>
            {momItems.map((item) => (
              <div
                key={`${item.product._id}-${item.size || "nosize"}`}
                className="cart-item-row"
                style={{ borderBottom: "1px solid rgba(229,231,235,0.6)" }}
              >
                <div>
                  <div>{item.product.name}</div>
                  {item.size && (
                    <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                      Size: {item.size}
                    </div>
                  )}
                  <div style={{ fontSize: "0.8rem" }}>Qty: {item.quantity}</div>
                </div>
                <div>₹{item.product.price * item.quantity}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: "0.9rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.25rem",
              }}
            >
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            {form.paymentMethod === "UPI" && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.25rem",
                  color: "var(--color-primary-strong)",
                  fontSize: "0.85rem",
                }}
              >
                <span>UPI discount (7%)</span>
                <span>-₹{discount}</span>
              </div>
            )}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "0.5rem",
                paddingTop: "0.4rem",
                borderTop: "1px dashed rgba(148,163,184,0.6)",
              }}
            >
              <strong>Total payable</strong>
              <strong>₹{finalTotal}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
