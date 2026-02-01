"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiDelete, apiGet, apiPost, apiPut } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import type { Product } from "@/types/product";

type FormState = {
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
};

const emptyForm: FormState = {
  name: "",
  price: 0,
  description: "",
  image: "",
  category: "",
  stock: 0,
};

export default function AdminProductsPage() {
  const router = useRouter();
  const { user, token } = useAuth();

  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // basic guard
  useEffect(() => {
    if (!token) router.push("/login");
  }, [token, router]);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiGet<Product[]>("/api/products");
      setProducts(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setError(null);
    try {
      if (!editingId) {
        await apiPost<Product>("/api/products", form, token);
      } else {
        await apiPut<Product>(`/api/products/${editingId}`, form, token);
      }
      setForm(emptyForm);
      setEditingId(null);
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Save failed");
    }
  };

  const startEdit = (p: Product) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      price: p.price,
      description: p.description,
      image: p.image,
      category: p.category,
      stock: p.stock,
    });
  };

  const remove = async (id: string) => {
    if (!token) return;
    setError(null);
    try {
      await apiDelete<{ message: string }>(`/api/products/${id}`, token);
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  };

  return (
    <main className="p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Admin – Products</h1>

        {error && (
          <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={onSubmit}
          className="mt-6 grid gap-3 rounded-xl border border-white/20 bg-white/5 p-4 sm:grid-cols-2"
        >
          <input
            className="rounded-xl border border-white/20 bg-transparent px-3 py-2 outline-none"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
            required
          />

          <input
            className="rounded-xl border border-white/20 bg-transparent px-3 py-2 outline-none"
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm((s) => ({ ...s, category: e.target.value }))}
            required
          />

          <input
            className="rounded-xl border border-white/20 bg-transparent px-3 py-2 outline-none sm:col-span-2"
            placeholder="Image URL"
            value={form.image}
            onChange={(e) => setForm((s) => ({ ...s, image: e.target.value }))}
            required
          />

          <input
            className="rounded-xl border border-white/20 bg-transparent px-3 py-2 outline-none"
            placeholder="Price"
            type="number"
            value={form.price}
            onChange={(e) => setForm((s) => ({ ...s, price: Number(e.target.value) }))}
            required
          />

          <input
            className="rounded-xl border border-white/20 bg-transparent px-3 py-2 outline-none"
            placeholder="Stock"
            type="number"
            value={form.stock}
            onChange={(e) => setForm((s) => ({ ...s, stock: Number(e.target.value) }))}
            required
          />

          <textarea
            className="rounded-xl border border-white/20 bg-transparent px-3 py-2 outline-none sm:col-span-2"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))}
            required
          />

          <div className="flex gap-2 sm:col-span-2">
            <button className="rounded-xl bg-white px-4 py-2 font-semibold text-black hover:opacity-90">
              {editingId ? "Update Product" : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="rounded-xl border border-white/20 px-4 py-2 hover:bg-white/10"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* List */}
        <div className="mt-6 rounded-xl border border-white/20 overflow-hidden">
          <div className="grid grid-cols-12 bg-white/5 px-4 py-3 text-sm text-white/70">
            <div className="col-span-5">Name</div>
            <div className="col-span-2">Price</div>
            <div className="col-span-2">Stock</div>
            <div className="col-span-3 text-right">Actions</div>
          </div>

          {loading ? (
            <div className="p-4 text-white/60">Loading...</div>
          ) : (
            products.map((p) => (
              <div
                key={p._id}
                className="grid grid-cols-12 items-center px-4 py-3 text-sm border-t border-white/10"
              >
                <div className="col-span-5">{p.name}</div>
                <div className="col-span-2">${p.price.toFixed(2)}</div>
                <div className="col-span-2">{p.stock}</div>
                <div className="col-span-3 flex justify-end gap-2">
                  <button
                    onClick={() => startEdit(p)}
                    className="rounded-lg border border-white/20 px-3 py-1 hover:bg-white/10"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => remove(p._id)}
                    className="rounded-lg border border-red-500/30 px-3 py-1 text-red-200 hover:bg-red-500/10"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <p className="mt-3 text-xs text-white/50">
          Admin routes require a token + admin permissions in backend.
        </p>
      </div>
    </main>
  );
}
