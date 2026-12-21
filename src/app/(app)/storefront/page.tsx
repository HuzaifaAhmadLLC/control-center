'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { activeStore, formatPKR, storeProducts, type Product } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function StorefrontPage() {
  const data = useData();
  const store = activeStore(data);
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('featured');
  const [detail, setDetail] = useState<Product | null>(null);

  const products = storeProducts(data);
  const cats = Array.from(new Set(products.map(p => p.category)));
  let list = products.filter(p =>
    (cat === 'all' || p.category === cat) &&
    (p.name + ' ' + p.categoryLabel + ' ' + p.description).toLowerCase().includes(q.toLowerCase())
  );
  if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
  if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-orange-600">{store.name}</div>
          <h1 className="text-2xl font-bold">Storefront</h1>
          <p className="text-slate-500 mt-1">{products.length} products · {store.currency} · {store.country}</p>
        </div>
        <div className="flex items-center gap-3">
          {store.settings.codEnabled && <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200">COD Available</span>}
          {store.settings.bankEnabled && <span className="badge bg-blue-50 text-blue-700 border border-blue-200">Bank Transfer</span>}
        </div>
      </div>

      <div className="card p-4 flex flex-wrap gap-4 items-center">
        <input className="input max-w-sm" placeholder="Search products…" value={q} onChange={e => setQ(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setCat('all')} className={`btn btn-sm ${cat === 'all' ? 'btn-dark' : 'btn-outline'}`}>All</button>
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`btn btn-sm ${cat === c ? 'btn-dark' : 'btn-outline'}`}>
              {products.find(p => p.category === c)?.categoryLabel || c}
            </button>
          ))}
        </div>
        <select className="input max-w-[180px] ml-auto" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {list.map(p => <ProductCard key={p.id} product={p} onDetails={setDetail} />)}
      </div>
      {list.length === 0 && <div className="card p-10 text-center text-slate-500">No products match your search. Add products from the Products page.</div>}

      {detail && (
        <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setDetail(null)}>
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-auto p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between gap-4 items-start">
              <div>
                <div className="text-xs uppercase tracking-wide text-slate-500 font-semibold">{detail.categoryLabel}</div>
                <h2 className="text-2xl font-bold mt-1">{detail.name}</h2>
              </div>
              <button onClick={() => setDetail(null)} className="btn btn-outline btn-sm">✕ Close</button>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mt-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={detail.image} alt={detail.name} className="w-full aspect-square object-cover rounded-xl bg-slate-100" />
              <div>
                <div className="text-2xl font-bold text-orange-600">{formatPKR(detail.price)}</div>
                <div className="text-sm text-slate-500 mt-1">★ {detail.rating} · {detail.reviews} reviews · {detail.stock}</div>
                <p className="text-sm text-slate-600 mt-4">{detail.description}</p>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  {[['Scale', detail.scale], ['Drive', detail.drive], ['Speed', detail.speed], ['Battery', detail.battery], ['Runtime', detail.runtime], ['Age', detail.age]].map(([k, v]) => (
                    <div key={k} className="bg-slate-50 rounded-lg p-3">
                      <div className="text-[10px] uppercase text-slate-500 font-semibold">{k}</div>
                      <div className="text-sm font-semibold">{v}</div>
                    </div>
                  ))}
                </div>
                <ul className="mt-5 space-y-1 text-sm text-slate-600 list-disc pl-5">
                  {detail.features.map(f => <li key={f}>{f}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
