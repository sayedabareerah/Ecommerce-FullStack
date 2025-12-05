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
    customerEmail: "",
    street: "",
    area: "",
    city: "",
    landmark: "",
    pincode: "",
    paymentMethod: "COD",
  });

  const [error, setError] = useState("");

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
    const { name, value } = e.target;

    setForm((prev) => {
      const next = { ...prev };

      if (name === "customerPhone") {
        // allow only digits, max 10
        const digits = value.replace(/\D/g, "").slice(0, 10);
        next.customerPhone = digits;
      } else if (name === "pincode") {
        // only digits, max 6
        const digits = value.replace(/\D/g, "").slice(0, 6);
        next.pincode = digits;
      } else {
        next[name] = value;
      }

      return next;
    });

    setError("");
  };

  const validateForm = () => {
    const {
      customerName,
      customerPhone,
      customerEmail,
      street,
      area,
      city,
      landmark,
      pincode,
    } = form;

    if (!customerName.trim()) {
      return "Please enter valid name.";
    }

    if (!/^\d{10}$/.test(customerPhone)) {
      return "Please enter a valid 10 digit WhatsApp number.";
    }

    // very simple email check + HTML validation
    if (!customerEmail.trim() || !/^\S+@\S+\.\S+$/.test(customerEmail)) {
      return "Please enter a valid email address.";
    }

    if (!street.trim()) return "Please enter valid street details.";
    if (!area.trim()) return "Please enter valid area.";
    if (!city.trim()) return "Please enter valid city.";
    if (!landmark.trim()) return "Please enter a nearby landmark.";

    if (!/^\d{6}$/.test(pincode)) {
      return "Please enter a valid 6 digit pincode.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError("Please enter valid details. " + validationError);
      return;
    }

    const orderPayload = {
      store: "MOM",
      items: momItems.map((item) => ({
        productId: item.product._id,
        name: item.product.name,
        price: item.product.price,
        quantity: 1, // quantity always 1
        size: item.size || null,
      })),
      customerName: form.customerName.trim(),
      customerPhone: form.customerPhone,
      customerEmail: form.customerEmail.trim(),
      // send structured parts to backend
      address: {
        street: form.street.trim(),
        area: form.area.trim(),
        city: form.city.trim(),
        landmark: form.landmark.trim(),
        pincode: form.pincode,
      },
      paymentMethod: form.paymentMethod,
    };

    try {
      const order = await createOrder(orderPayload);
      clearCartForStore("MOM");

      router.push(
        `/mom/thank-you?orderId=${order._id}&pm=${form.paymentMethod}`
      );
    } catch (err) {
      console.error(err);
      setError("Error placing order. Please try again.");
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <h2 className="page-title">Checkout</h2>
        <p className="page-subtitle">
          Add your details and confirm your order.
        </p>
      </header>

      {error && (
        <div
          style={{
            marginBottom: "1rem",
            padding: "0.6rem 0.8rem",
            borderRadius: 10,
            background: "rgba(248,113,113,0.08)",
            color: "#b91c1c",
            fontSize: "0.85rem",
          }}
        >
          {error}
        </div>
      )}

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
            <label style={{ fontSize: "0.85rem" }}>
              WhatsApp Number (10 digits)
            </label>
            <input
              name="customerPhone"
              className="form-field"
              placeholder="WhatsApp mobile number"
              value={form.customerPhone}
              onChange={handleChange}
              inputMode="numeric"
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "0.85rem" }}>Email</label>
            <input
              type="email"
              name="customerEmail"
              className="form-field"
              placeholder="Your email"
              value={form.customerEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "0.85rem" }}>Street details</label>
            <input
              name="street"
              className="form-field"
              placeholder="House / flat / street"
              value={form.street}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "0.85rem" }}>Area</label>
            <input
              name="area"
              className="form-field"
              placeholder="Area / locality"
              value={form.area}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "0.85rem" }}>City</label>
            <input
              name="city"
              className="form-field"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "0.85rem" }}>Landmark</label>
            <input
              name="landmark"
              className="form-field"
              placeholder="Nearby landmark"
              value={form.landmark}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "0.85rem" }}>Pincode (6 digits)</label>
            <input
              name="pincode"
              className="form-field"
              placeholder="Pincode"
              value={form.pincode}
              onChange={handleChange}
              inputMode="numeric"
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

          <button
            type="submit"
            className="btn btn-primary"
            style={{ marginTop: "0.8rem" }}
          >
            Place order
          </button>
        </form>

        {/* Summary same as before */}
        <aside className="card">
          <h3 style={{ margin: 0, marginBottom: "0.8rem", fontSize: "1rem" }}>
            Order summary
          </h3>
          <div
            style={{
              maxHeight: 220,
              overflowY: "auto",
              marginBottom: "0.8rem",
            }}
          >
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
                  <div style={{ fontSize: "0.8rem" }}>Qty: 1</div>
                </div>
                <div>₹{item.product.price}</div>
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