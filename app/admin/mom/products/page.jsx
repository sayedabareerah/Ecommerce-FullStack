"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../../context/AuthContext";
import {
  createProduct,
  fetchProducts,
  updateProduct,
  deleteProduct,
} from "../../../../lib/api/productApi";

export default function MomProductsAdminPage() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    sizes: "",
    imageUrls: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const loadProducts = async () => {
    try {
      const list = await fetchProducts("MOM");
      setProducts(list);
    } catch (err) {
      console.error(err);
      alert("Failed to load products");
    }
  };

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      router.push("/admin/login");
      return;
    }

    loadProducts();
  }, [loading, isAuthenticated, router]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      category: "",
      sizes: "",
      imageUrls: "",
    });
    setIsEditing(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      stock: Number(form.stock),
      category: form.category,
      images: form.imageUrls ? form.imageUrls
      .split(",")
      .map((u) => u.trim())
      .filter(Boolean)
    : [],
      sizes: form.sizes
        ? form.sizes.split(",").map((s) => s.trim())
        : [],
    };

    try {
      if (isEditing && editingId) {
        await updateProduct(editingId, payload);
        alert("Product updated");
      } else {
        await createProduct(payload);
        alert("Product created");
      }
      await loadProducts();
      resetForm();
    } catch (err) {
      console.error(err);
      alert(isEditing ? "Error updating product" : "Error creating product");
    }
  };

  const handleEditClick = (product) => {
    setIsEditing(true);
    setEditingId(product._id);
    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price?.toString() || "",
      stock: product.stock?.toString() || "",
      category: product.category || "",
      sizes: product.sizes?.join(",") || "",
      imageUrls: product.images?.join(",") || ""
    });
  };

  const handleDeleteClick = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      await deleteProduct(id);
      await loadProducts();
      alert("Product deleted");
    } catch (err) {
      console.error(err);
      alert("Error deleting product");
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
          <div className="admin-title">Mom — Products Admin</div>
          <div className="admin-subtitle">
            Manage pieces listed on The Nafees Clothing.
          </div>
          {user && (
            <div className="admin-tag">
              Logged in as <strong>{user.name}</strong> ({user.store})
            </div>
          )}
          <div className="admin-chip-row">
            <span className="admin-chip">MOM store</span>
            <span className="admin-chip">Dresses & outfits</span>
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

      <div className="admin-main-grid">
        {/* Left: form */}
        <section className="admin-card">
          <h3 style={{ marginTop: 0, marginBottom: "0.8rem" }}>
            {isEditing ? "Edit product" : "Add new product"}
          </h3>
          {isEditing && (
            <button
              type="button"
              className="btn btn-ghost"
              style={{ fontSize: "0.8rem", paddingInline: "0.7rem" }}
              onClick={resetForm}
            >
              Cancel edit
            </button>
          )}
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.7rem",
              marginTop: "0.8rem",
            }}
          >
            <input
              name="name"
              className="form-field"
              placeholder="Product name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Short description"
              value={form.description}
              onChange={handleChange}
            />
            <div style={{ display: "flex", gap: "0.7rem" }}>
              <input
                type="number"
                name="price"
                className="form-field"
                placeholder="Price"
                value={form.price}
                onChange={handleChange}
                required
              />
              <input
                type="number"
                name="stock"
                className="form-field"
                placeholder="Stock"
                value={form.stock}
                onChange={handleChange}
              />
            </div>
            <input
              name="category"
              className="form-field"
              placeholder="Category (e.g. Kurti, Abaya)"
              value={form.category}
              onChange={handleChange}
            />
            <input
              name="sizes"
              className="form-field"
              placeholder="Sizes (comma separated e.g. S,M,L)"
              value={form.sizes}
              onChange={handleChange}
            />
            <input
              name="imageUrls"
              className="form-field"
              placeholder="Image URLs (comma separated, e.g. /dress3.jpg, /dress3-close1.jpg)"
              value={form.imageUrls}
              onChange={handleChange}
            />
            <button
              type="submit"
              className="btn btn-primary"
              style={{ marginTop: "0.4rem", alignSelf: "flex-start" }}
            >
              {isEditing ? "Update product" : "Create product"}
            </button>
          </form>
        </section>

        {/* Right: table */}
        <section className="admin-card">
          <h3 style={{ marginTop: 0, marginBottom: "0.8rem" }}>
            Existing products
          </h3>
          {products.length === 0 ? (
            <p style={{ fontSize: "0.9rem", color: "#6b7280" }}>
              No products yet.
            </p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Price (₹)</th>
                    <th>Stock</th>
                    <th>Category</th>
                    <th>Sizes</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id}>
                      <td>{p.name}</td>
                      <td>{p.price}</td>
                      <td>{p.stock}</td>
                      <td>{p.category}</td>
                      <td>{p.sizes?.join(", ")}</td>
                      <td>
                        <button
                          className="btn btn-ghost"
                          style={{
                            fontSize: "0.8rem",
                            paddingInline: "0.6rem",
                          }}
                          onClick={() => handleEditClick(p)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-ghost"
                          style={{
                            fontSize: "0.8rem",
                            paddingInline: "0.6rem",
                            color: "#b91c1c",
                          }}
                          onClick={() => handleDeleteClick(p._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
