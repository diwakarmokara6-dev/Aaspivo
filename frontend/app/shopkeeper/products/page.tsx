
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Plus, Pencil, Trash2, ArrowLeft } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

const emptyForm = {
  name: "",
  price: "",
  category: "Groceries",
  stock: "",
};

export default function ProductManagementPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("aaspivo-shop-products") || "[]"
      );
      if (Array.isArray(saved)) setProducts(saved);
    } catch {
      localStorage.removeItem("aaspivo-shop-products");
    }
  }, []);

  function saveProducts(updated: Product[]) {
    setProducts(updated);
    localStorage.setItem(
      "aaspivo-shop-products",
      JSON.stringify(updated)
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const product: Product = {
      id: editingId ?? Date.now(),
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category,
      stock: Number(form.stock),
    };

    if (!product.name || product.price <= 0 || product.stock < 0) {
      alert("Enter valid product details.");
      return;
    }

    if (editingId !== null) {
      saveProducts(
        products.map((item) => item.id === editingId ? product : item)
      );
    } else {
      saveProducts([...products, product]);
    }

    setForm(emptyForm);
    setEditingId(null);
  }

  function editProduct(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      stock: String(product.stock),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteProduct(id: number) {
    if (!confirm("Are you sure you want to delete this product?")) return;
    saveProducts(products.filter((product) => product.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="max-w-6xl mx-auto px-5 py-10">
        <Link
          href="/shopkeeper/dashboard"
          className="flex items-center gap-2 text-orange-600 mb-6"
        >
          <ArrowLeft size={18} /> Dashboard
        </Link>

        <h1 className="text-3xl font-bold">Product Management</h1>
        <p className="text-gray-600 mt-2 mb-7">
          Add and manage your shop products.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white border rounded-xl p-6 mb-8 space-y-4"
        >
          <h2 className="text-xl font-bold">
            {editingId !== null ? "Edit Product" : "Add New Product"}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Product name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border rounded-lg p-3 text-gray-900"
            />

            <input
              required
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Price (₹)"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="border rounded-lg p-3 text-gray-900"
            />

            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="border rounded-lg p-3 text-gray-900"
            >
              <option>Groceries</option>
              <option>Fruits</option>
              <option>Vegetables</option>
              <option>Dairy</option>
              <option>Bakery</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home</option>
              <option>Other</option>
            </select>

            <input
              required
              type="number"
              min="0"
              step="1"
              placeholder="Available stock"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="border rounded-lg p-3 text-gray-900"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg"
            >
              <Plus size={18} />
              {editingId !== null ? "Update Product" : "Add Product"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="border px-6 py-3 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <h2 className="text-xl font-bold mb-4">
          Your Products ({products.length})
        </h2>

        {products.length === 0 ? (
          <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
            No products added yet.
          </div>
        ) : (
          <div className="bg-white border rounded-xl overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-t">
                    <td className="p-4 font-medium">{product.name}</td>
                    <td className="p-4">{product.category}</td>
                    <td className="p-4">₹{product.price}</td>
                    <td className="p-4">{product.stock}</td>
                    <td className="p-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => editProduct(product)}
                          aria-label="Edit product"
                          className="text-blue-600"
                        >
                          <Pencil size={19} />
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          aria-label="Delete product"
                          className="text-red-600"
                        >
                          <Trash2 size={19} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="text-sm text-gray-500 mt-5">
          Demo mode: product data is saved in this browser, not yet in MongoDB.
        </p>
      </section>

      <Footer />
    </main>
  );
}
