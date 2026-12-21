'use client';

import { useState } from 'react';
import { activeStore, addActivity, currentUser, formatPKR, storeProducts, uid, update, type Product } from '@/lib/store';
import { useData } from '@/lib/use-store';

const blank = (storeId: string): Product => ({
  id: '', storeId, name: '', category: 'off-road', categoryLabel: 'Off-Road Crawler', price: 0,
  rating: 4.5, reviews: 0, image: '', images: [], stock: 'In Stock', scale: '1:18', drive: '4WD',
  speed: '20 km/h', battery: 'Rechargeable', runtime: '25 min', age: '6+ years',
  description: '', features: [],
});

export default function ProductsPage() {
  const data = useData();
  const store = activeStore(data);
  const [form, setForm] = useState<Product | null>(null);
  const [q, setQ] = useState('');

  const list = storeProducts(data).filter(p => (p.name + p.categoryLabel).toLowerCase().includes(q.toLowerCase()));

  function save() {
    if (!form) return;
    if (!form.name.trim() || form.price <= 0) { alert('Name and price are required.'); return; }
    const isNew = !form.id;
    const copy: Product = {
      ...form,
      id: form.id || uid('prod'),
      storeId: store.id,
      image: form.image || 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?q=80&w=900&auto=format&fit=crop',
    };
    if (!copy.images.length) copy.images = [copy.image];
    update(d => {
      if (isNew) d.products.unshift(copy);
      else d.products = d.products.map(p => p.id === copy.id ? copy : p);
    });
    const u = currentUser();
    addActivity(u?.username || 'system', isNew ? 'product_created' : 'product_updated', 'product', `${store.name}: ${copy.name}`);
    setForm(null);
  }

  function remove(p: Product) {
    if (!confirm(`Delete "${p.name}"?`)) return;
    update(d => { d.products = d.products.filter(x => x.id !== p.id); });
    const u = currentUser();
    addActivity(u?.username || 'system', 'product_deleted', 'product', `${store.name}: ${p.name}`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-orange-600">{store.name}</div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-slate-500 mt-1">Manage the catalog for this store.</p>
        </div>
        <div className="flex gap-2">
          <input className="input max-w-[220px]" placeholder="Search products…" value={q} onChange={e => setQ(e.target.value)} />
          <button className="btn btn-primary" onClick={() => setForm(blank(store.id))}>+ Add Product</button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="table">
          <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Actions</th></tr></thead>
          <tbody>
            {list.map(p => (
              <tr key={p.id}>
                <td>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt="" className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                    <div><div className="font-semibold">{p.name}</div><div className="text-xs text-slate-500">{p.id}</div></div>
                  </div>
                </td>
                <td>{p.categoryLabel}</td>
                <td className="font-semibold">{formatPKR(p.price)}</td>
                <td>{p.stock}</td>
                <td>★ {p.rating}</td>
                <td>
                  <div className="flex gap-2">
                    <button className="btn btn-outline btn-sm" onClick={() => setForm({ ...p })}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => remove(p)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {list.length === 0 && <tr><td colSpan={6} className="text-center text-slate-500 py-8">No products for this store yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setForm(null)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-auto p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold">{form.id ? 'Edit Product' : 'Add Product'} · {store.name}</h2>
              <button className="btn btn-outline btn-sm" onClick={() => setForm(null)}>✕ Close</button>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><label className="label">Product name</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Category label</label><input className="input" value={form.categoryLabel} onChange={e => setForm({ ...form, categoryLabel: e.target.value })} /></div>
              <div><label className="label">Category key</label><input className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} /></div>
              <div><label className="label">Price (PKR)</label><input className="input" type="number" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} /></div>
              <div><label className="label">Old price (optional)</label><input className="input" type="number" value={form.oldPrice || 0} onChange={e => setForm({ ...form, oldPrice: Number(e.target.value) || undefined })} /></div>
              <div><label className="label">Stock status</label><input className="input" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} /></div>
              <div><label className="label">Badge</label><input className="input" value={form.badge || ''} onChange={e => setForm({ ...form, badge: e.target.value })} placeholder="Best Seller" /></div>
              <div><label className="label">Speed</label><input className="input" value={form.speed} onChange={e => setForm({ ...form, speed: e.target.value })} /></div>
              <div><label className="label">Scale</label><input className="input" value={form.scale} onChange={e => setForm({ ...form, scale: e.target.value })} /></div>
              <div className="sm:col-span-2"><label className="label">Image URL</label><input className="input" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="https://…" /></div>
              <div className="sm:col-span-2"><label className="label">Description</label><textarea className="input" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
              <div className="sm:col-span-2"><label className="label">Features (one per line)</label><textarea className="input" rows={3} value={form.features.join('\n')} onChange={e => setForm({ ...form, features: e.target.value.split('\n').filter(Boolean) })} /></div>
            </div>
            <div className="mt-6 flex gap-2 justify-end">
              <button className="btn btn-outline" onClick={() => setForm(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={save}>Save Product</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
