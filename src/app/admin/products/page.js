"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AdminGuard from "@/components/AdminGuard";
import { listProducts, createProduct, updateProduct, deleteProduct } from "@/lib/products";
import { CATEGORIES, SIZES, CURRENCY_SYMBOL } from "@/lib/constants";

const emptyForm = {
  name: "",
  price: "",
  mrp: "",
  category: CATEGORIES[0],
  sizes: [],
  stock: "",
  description: "",
};

const inputClass =
  "mt-2 w-full border border-gold/25 bg-ivory/[0.03] px-3.5 py-2.5 text-sm text-ivory placeholder:text-champagne/30 focus:outline-none focus:border-gold";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [imageUrls, setImageUrls] = useState([""]);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const refresh = () => listProducts().then(setProducts).finally(() => setLoading(false));

  useEffect(() => {
    refresh();
  }, []);

  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const toggleSize = (s) => {
    setForm((f) => ({
      ...f,
      sizes: f.sizes.includes(s) ? f.sizes.filter((x) => x !== s) : [...f.sizes, s],
    }));
  };

  const setImageUrlAt = (i, value) => {
    setImageUrls((prev) => prev.map((u, idx) => (idx === i ? value : u)));
  };
  const addImageUrlField = () => setImageUrls((prev) => [...prev, ""]);
  const removeImageUrlField = (i) => setImageUrls((prev) => prev.filter((_, idx) => idx !== i));

  const resetForm = () => {
    setForm(emptyForm);
    setImageUrls([""]);
    setEditingId(null);
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name || "",
      price: p.price || "",
      mrp: p.mrp || "",
      category: p.category || CATEGORIES[0],
      sizes: p.sizes || [],
      stock: p.stock ?? "",
      description: p.description || "",
    });
    setImageUrls(p.images && p.images.length > 0 ? p.images : [""]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSave = async () => {
    const cleanUrls = imageUrls.map((u) => u.trim()).filter(Boolean);

    if (!form.name || !form.price) {
      toast.error("Name and price are required");
      return;
    }
    if (cleanUrls.length === 0) {
      toast.error("Please add at least one image URL");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name,
        price: Number(form.price),
        mrp: form.mrp ? Number(form.mrp) : null,
        category: form.category,
        sizes: form.sizes,
        stock: form.stock === "" ? null : Number(form.stock),
        description: form.description,
      };
      if (editingId) {
        await updateProduct(editingId, payload, cleanUrls);
        toast.success("Product updated");
      } else {
        await createProduct(payload, cleanUrls);
        toast.success("Product added");
      }
      resetForm();
      refresh();
    } catch (e) {
      toast.error(e.message || "Could not save product");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Remove this product from the store?")) return;
    await deleteProduct(id);
    toast.success("Product removed");
    refresh();
  };

  return (
    <AdminGuard>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-xs tracking-[0.28em] uppercase text-gold">Owner Panel</p>
        <h1 className="font-display text-4xl mt-3 mb-10">{editingId ? "Edit Product" : "Add Product"}</h1>

        <div className="border border-gold/20 p-7 grid gap-5 bg-ivory/[0.02]">
          <div>
            <label className="text-[11px] uppercase tracking-widest text-gold">Photo URLs</label>
            <p className="text-xs text-champagne/50 mt-1.5 mb-2.5">
              Upload your photo to a free image host like{" "}
              <a href="https://imgbb.com" target="_blank" rel="noopener" className="underline text-gold-bright">
                imgbb.com
              </a>, then paste the direct image link here.
            </p>
            <div className="flex flex-col gap-2">
              {imageUrls.map((url, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    type="text"
                    placeholder="https://i.ibb.co/xxxxxxx/photo.jpg"
                    className="flex-1 border border-gold/25 bg-ivory/[0.03] px-3.5 py-2.5 text-sm text-ivory placeholder:text-champagne/30 focus:outline-none focus:border-gold"
                    value={url}
                    onChange={(e) => setImageUrlAt(i, e.target.value)}
                  />
                  {url && /^https?:\/\//.test(url) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={url} alt="" className="w-10 h-10 object-cover border border-gold/20" />
                  )}
                  {imageUrls.length > 1 && (
                    <button type="button" onClick={() => removeImageUrlField(i)} className="text-xs text-champagne/40 hover:text-red-400 px-2">
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button type="button" onClick={addImageUrlField} className="mt-2.5 text-xs text-gold hover:text-gold-bright underline">
              + Add another photo
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-[11px] uppercase tracking-widest text-gold">Name</label>
              <input className={inputClass} value={form.name} onChange={setField("name")} />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-gold">Category</label>
              <select className={inputClass} value={form.category} onChange={setField("category")}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            <div>
              <label className="text-[11px] uppercase tracking-widest text-gold">Price ({CURRENCY_SYMBOL})</label>
              <input type="number" className={inputClass} value={form.price} onChange={setField("price")} />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-gold">MRP (optional)</label>
              <input type="number" className={inputClass} value={form.mrp} onChange={setField("mrp")} />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-gold">Stock</label>
              <input type="number" className={inputClass} value={form.stock} onChange={setField("stock")} />
            </div>
          </div>

          <div>
            <label className="text-[11px] uppercase tracking-widest text-gold">Sizes (leave empty if not applicable)</label>
            <div className="flex gap-2 mt-2.5 flex-wrap">
              {SIZES.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggleSize(s)}
                  className={`w-10 h-10 border text-xs transition-colors ${form.sizes.includes(s) ? "border-gold bg-gold/10 text-gold-bright" : "border-gold/25 text-champagne/60"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] uppercase tracking-widest text-gold">Description</label>
            <textarea rows={4} className={inputClass} value={form.description} onChange={setField("description")} />
          </div>

          <div className="flex gap-3">
            <button
              disabled={saving}
              onClick={handleSave}
              className="bg-gradient-to-br from-gold-bright to-gold text-ink px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-medium hover:shadow-[0_6px_24px_rgba(198,161,91,0.3)] transition-all disabled:opacity-60"
            >
              {saving ? "Saving…" : editingId ? "Save Changes" : "Add Product"}
            </button>
            {editingId && (
              <button onClick={resetForm} className="border border-gold/25 px-7 py-3.5 text-xs uppercase tracking-[0.14em] hover:border-gold/50">
                Cancel
              </button>
            )}
          </div>
        </div>

        <h2 className="font-display text-2xl mt-14 mb-5">Existing Products ({products.length})</h2>
        {loading ? (
          <p className="text-champagne/50 text-sm">Loading…</p>
        ) : products.length === 0 ? (
          <p className="text-champagne/50 text-sm">No products yet — add your first one above.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {products.map((p) => (
              <div key={p.id} className="border border-gold/15 p-4 flex items-center gap-4">
                <div className="w-14 h-14 bg-ink-deep overflow-hidden flex-shrink-0 border border-gold/10">
                  {p.images?.[0] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm">{p.name}</p>
                  <p className="text-xs text-champagne/50 mt-1">{CURRENCY_SYMBOL}{p.price} · {p.category}</p>
                </div>
                <button onClick={() => startEdit(p)} className="text-xs border border-gold/25 px-3.5 py-2 hover:border-gold">Edit</button>
                <button onClick={() => handleDelete(p.id)} className="text-xs border border-gold/25 px-3.5 py-2 hover:border-red-400 hover:text-red-400">Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminGuard>
  );
}
