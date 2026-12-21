'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addActivity, currentUser, formatPKR, setActiveStore, uid, update, visibleStores, type Store } from '@/lib/store';
import { useData, useUser } from '@/lib/use-store';

export default function StoresPage() {
  const router = useRouter();
  const data = useData();
  const user = useUser();
  const stores = visibleStores(data, user);
  const [form, setForm] = useState<{ name: string; category: string; country: string; description: string } | null>(null);

  function create() {
    if (!form) return;
    if (!form.name.trim()) { alert('Store name is required.'); return; }
    const id = uid('s');
    const now = new Date().toISOString();
    const slug = form.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);
    update(d => {
      d.stores.unshift({
        id,
        name: form.name.trim(),
        slug,
        category: form.category.trim() || 'Ecommerce',
        country: form.country.trim() || 'Pakistan',
        currency: 'PKR',
        status: 'Setup',
        description: form.description.trim(),
        agentIds: [],
        createdAt: now,
        settings: {
          whatsapp: '', email: '', address: 'Pakistan',
          bankName: 'HBL (Habib Bank Limited)', accountTitle: 'Store Account',
          accountNumber: '', iban: '', codEnabled: true, bankEnabled: false,
        },
      });
    });
    const actor = currentUser();
    addActivity(actor?.username || 'system', 'store_created', 'store', form.name);
    setForm(null);
  }

  function manage(s: Store) {
    setActiveStore(s.id);
    router.push('/storefront');
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Stores</h1>
          <p className="text-slate-500 mt-1">All storefronts managed by your team. Select a store to work on it.</p>
        </div>
        {user && ['Owner', 'Admin'].includes(user.role) && (
          <button className="btn btn-primary" onClick={() => setForm({ name: '', category: 'Ecommerce', country: 'Pakistan', description: '' })}>+ New Store</button>
        )}
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {stores.map(s => {
          const products = data.products.filter(p => p.storeId === s.id).length;
          const orders = data.orders.filter(o => o.storeId === s.id);
          const revenue = orders.filter(o => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0);
          return (
            <div key={s.id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-bold text-lg">{s.name}</h2>
                  <div className="text-xs text-slate-500 mt-1">{s.category} · {s.country} · {s.currency}</div>
                </div>
                <span className={`badge ${s.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : s.status === 'Setup' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{s.status}</span>
              </div>
              <p className="text-sm text-slate-600 mt-3 line-clamp-2">{s.description || 'No description.'}</p>
              <div className="grid grid-cols-3 gap-2 mt-4">
                <div className="bg-slate-50 rounded-lg p-2 text-center">
                  <div className="text-sm font-bold">{products}</div><div className="text-[10px] text-slate-500 uppercase">Products</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-2 text-center">
                  <div className="text-sm font-bold">{orders.length}</div><div className="text-[10px] text-slate-500 uppercase">Orders</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-2 text-center">
                  <div className="text-sm font-bold">{s.agentIds.length}</div><div className="text-[10px] text-slate-500 uppercase">Agents</div>
                </div>
              </div>
              <div className="text-xs text-slate-500 mt-3">Revenue: <span className="font-semibold text-slate-700">{formatPKR(revenue)}</span></div>
              <div className="flex gap-2 mt-4">
                <button onClick={() => manage(s)} className="btn btn-primary btn-sm">Manage Store</button>
                {data.activeStoreId === s.id && <span className="badge bg-orange-50 text-orange-700 self-center">Selected</span>}
              </div>
            </div>
          );
        })}
        {stores.length === 0 && <div className="card p-10 text-center text-slate-500 md:col-span-2 xl:col-span-3">No stores assigned to you.</div>}
      </div>

      {form && (
        <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setForm(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-5">New Store</h2>
            <div className="space-y-4">
              <div><label className="label">Store name</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Category</label><input className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} /></div>
              <div><label className="label">Country</label><input className="input" value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} /></div>
              <div><label className="label">Description</label><textarea className="input" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
            </div>
            <div className="flex gap-2 justify-end mt-6">
              <button className="btn btn-outline" onClick={() => setForm(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={create}>Create Store</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
