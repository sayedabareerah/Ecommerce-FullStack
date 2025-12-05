"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../../context/AuthContext";
import {
  fetchOrders,
  updateOrderStatus,
} from "../../../../lib/api/orderApi";

const getOrderTotal = (order) => {
  if (order?.finalAmount != null) return order.finalAmount;
  if (!order?.items) return 0;
  return order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
};

const STATUS_OPTIONS = ["NEW", "PROCESSING", "COMPLETED", "CANCELLED"];

export default function MomOrdersAdminPage() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [updatingId, setUpdatingId] = useState(null);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const loadOrders = async () => {
    try {
      setLoadingOrders(true);
      const list = await fetchOrders();
      setOrders(list || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load orders");
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      router.push("/admin/login");
      return;
    }

    loadOrders();
  }, [loading, isAuthenticated, router]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      const updated = await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? updated : o))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading)
    return <p style={{ padding: 20 }}>Checking admin session...</p>;

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="admin-title-block">
          <div className="admin-title">Mom — Orders Admin</div>
          <div className="admin-subtitle">
            Track and update orders placed on The Nafees Clothing.
          </div>
          {user && (
            <div className="admin-tag">
              Logged in as <strong>{user.name}</strong> ({user.store})
            </div>
          )}
          <div className="admin-chip-row">
            <span className="admin-chip">Order tracking</span>
            <span className="admin-chip">COD + UPI (7% off)</span>
          </div>
          <div style={{ marginTop: "0.3rem" }}>
            <a href="/admin/mom/products" className="nav-link">
              Products
            </a>
            <a href="/admin/mom/orders" className="nav-link">
              Orders
            </a>
          </div>
        </div>
        <button className="btn btn-ghost" onClick={logout}>
          Logout
        </button>
      </header>

      <section className="admin-card">
        <h3 style={{ marginTop: 0, marginBottom: "0.8rem" }}>
          Orders overview
        </h3>

        {loadingOrders ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p style={{ fontSize: "0.9rem", color: "#6b7280" }}>
            No orders yet.
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>Date</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Payment</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const total = getOrderTotal(order);
                  const createdAt = order.createdAt
                    ? new Date(order.createdAt).toLocaleString()
                    : "";

                  return (
                    <tr key={order._id}>
                      <td>
                        <span
                          style={{
                            fontFamily: "monospace",
                            fontSize: "0.8rem",
                          }}
                        >
                          {order._id.slice(-6)}
                        </span>
                      </td>
                      <td style={{ fontSize: "0.8rem" }}>{createdAt}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <div>{order.customerName}</div>
                        <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                          {order.customerPhone}
                        </div>
                        <div style={{ fontSize: "0.78rem" }}>
                          {order.customerAddress}
                        </div>
                      </td>
                      <td>
                        <ul
                          style={{
                            margin: 0,
                            paddingLeft: "1rem",
                            fontSize: "0.8rem",
                          }}
                        >
                          {order.items?.map((item, idx) => (
                            <li key={idx}>
                              {item.name} × {item.quantity}
                              {item.size && (
                                <span> ({item.size})</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <div>{order.paymentMethod}</div>
                      </td>
                      <td style={{ fontSize: "0.9rem" }}>₹{total}</td>
                      <td>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                          <span
                            className={`status-badge status-${order.status}`}
                          >
                            {order.status}
                          </span>
                          <select
                            value={order.status}
                            onChange={(e) =>
                              handleStatusChange(order._id, e.target.value)
                            }
                            disabled={updatingId === order._id}
                            style={{ fontSize: "0.8rem", padding: "0.25rem" }}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          {updatingId === order._id && (
                            <span style={{ fontSize: "0.75rem" }}>
                              Updating...
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
