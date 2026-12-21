'use client';

import { useState } from 'react';
import { formatPKR } from '@/lib/store';
import { useData, useUser } from '@/lib/use-store';

export default function TrackOrderPage() {
  const data = useData();
  const user = useUser();
  const [id, setId] = useState('');
  const [searched, setSearched] = useState(false);
  const allowed = user?.role === 'Agent'
    ? data.agents.find(a => a.userId === user.id)?.storeIds || []
    : data.stores.map(s => s.id);
  const order = data.orders.find(o => o.id.toLowerCase() === id.trim().toLowerCase() && allowed.includes(o.storeId));

  return (
    <div className="max-w-3xl space-y-6">
      <div><h1 className="text-2xl font-bold">Track Order</h1><p className="text-slate-500 mt-1">Enter an order ID to see its status and details.</p></div>
      <div className="card p-6">
        <form onSubmit={e => { e.preventDefault(); setSearched(true); }} className="flex gap-3 flex-wrap">
          <input className="input flex-1 min-w-[220px]" placeholder="e.g. RCPK-12345678" value={id} onChange={e => { setId(e.target.value); setSearched(false); }} />
          <button className="btn btn-primary" type="submit">Track</button>
        </form>
        {searched && (
          <div className="mt-6 border-t border-slate-200 pt-6">
            {!order ? (
              <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm p-4">Order not found. Check the ID (example: RCPK-12345678).</div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-lg font-bold">{order.id}</div>
                    <div className="text-xs text-slate-500">{data.stores.find(s => s.id === order.storeId)?.name} · {new Date(order.createdAt).toLocaleString('en-PK')}</div>
                  </div>
                  <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200">{order.status}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-lg p-4 text-sm space-y-1">
                    <div><strong>Name:</strong> {order.customer.name}</div>
                    <div><strong>City:</strong> {order.customer.city}</div>
                    <div><strong>Payment:</strong> {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}</div>
                    <div><strong>Total:</strong> {formatPKR(order.total)}</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4 text-sm">
                    <div className="font-semibold mb-2">Items</div>
                    {order.items.map((i, idx) => <div key={i.id + idx}>{i.name} × {i.qty}</div>)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
