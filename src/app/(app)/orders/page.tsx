'use client';

import { useState } from 'react';
import { addActivity, currentUser, formatPKR, update, type Order, type OrderStatus } from '@/lib/store';
import { useData } from '@/lib/use-store';

const STATUSES: OrderStatus[] = ['Pending (COD)', 'Awaiting Payment', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export default function OrdersPage() {
  const data = useData();
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState<Order | null>(null);
  const list = filter === 'all' ? data.orders : data.orders.filter(o => o.status === filter);

  function setStatus(o: Order, status: OrderStatus) {
    update(d => { const target = d.orders.find(x => x.id === o.id); if (target) target.status = status; });
    const u = currentUser();
    addActivity(u?.username || 'system', 'order_status_changed', 'order', `${o.id} → ${status}`);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data.orders, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rc-rush-orders.json';
    a.click();
  }

  function clearAll() {
    if (!confirm('Clear all orders? This cannot be undone.')) return;
    update(d => { d.orders = []; });
    const u = currentUser();
    addActivity(u?.username || 'system', 'orders_cleared', 'order', 'All orders cleared');
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-bold">Orders</h1><p className="text-slate-500 mt-1">All customer orders — COD and Bank Transfer.</p></div>
        <div className="flex gap-2 flex-wrap">
          <select className="input max-w-[190px]" value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All statuses</option>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-outline" onClick={exportJson}>Export JSON</button>
          <button className="btn btn-danger" onClick={clearAll}>Clear Orders</button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="card p-4"><div className="stat-label">Total Orders</div><div className="stat-value">{data.orders.length}</div></div>
        <div className="card p-4"><div className="stat-label">Awaiting / Pending</div><div className="stat-value">{data.orders.filter(o => o.status === 'Pending (COD)' || o.status === 'Awaiting Payment').length}</div></div>
        <div className="card p-4"><div className="stat-label">Delivered</div><div className="stat-value">{data.orders.filter(o => o.status === 'Delivered').length}</div></div>
        <div className="card p-4"><div className="stat-label">Revenue</div><div className="stat-value text-xl">{formatPKR(data.orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0))}</div></div>
      </div>

      <div className="card overflow-hidden">
        <table className="table">
          <thead><tr><th>Order ID</th><th>Customer</th><th>Payment</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {list.map(o => (
              <tr key={o.id}>
                <td><div className="font-semibold">{o.id}</div><div className="text-xs text-slate-500">{new Date(o.createdAt).toLocaleString('en-PK')}</div></td>
                <td>{o.customer.name}<div className="text-xs text-slate-500">{o.customer.city} · {o.customer.phone}</div></td>
                <td>{o.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}</td>
                <td className="font-semibold">{formatPKR(o.total)}</td>
                <td>
                  <select className="input max-w-[175px] py-1.5 text-xs" value={o.status} onChange={e => setStatus(o, e.target.value as OrderStatus)}>
                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td><button className="btn btn-outline btn-sm" onClick={() => setView(o)}>View</button></td>
              </tr>
            ))}
            {list.length === 0 && <tr><td colSpan={6} className="text-center text-slate-500 py-8">No orders found. Place one from the Storefront → Cart → Checkout flow.</td></tr>}
          </tbody>
        </table>
      </div>

      {view && (
        <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setView(null)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start">
              <div><h2 className="text-xl font-bold">{view.id}</h2><div className="text-sm text-slate-500">{new Date(view.createdAt).toLocaleString('en-PK')}</div></div>
              <button className="btn btn-outline btn-sm" onClick={() => setView(null)}>✕ Close</button>
            </div>
            <div className="grid sm:grid-cols-2 gap-5 mt-6">
              <div className="bg-slate-50 rounded-xl p-4">
                <div className="text-xs font-bold uppercase text-slate-500 mb-2">Customer</div>
                <div className="text-sm space-y-1">
                  <div><strong>Name:</strong> {view.customer.name}</div>
                  <div><strong>Phone:</strong> {view.customer.phone}</div>
                  <div><strong>Email:</strong> {view.customer.email || '—'}</div>
                  <div><strong>City:</strong> {view.customer.city}</div>
                  <div><strong>Address:</strong> {view.customer.address}</div>
                  {view.customer.note && <div><strong>Note:</strong> {view.customer.note}</div>}
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <div className="text-xs font-bold uppercase text-slate-500 mb-2">Payment</div>
                <div className="text-sm space-y-1">
                  <div><strong>Method:</strong> {view.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}</div>
                  <div><strong>Status:</strong> {view.status}</div>
                  <div><strong>Subtotal:</strong> {formatPKR(view.subtotal)}</div>
                  <div><strong>Shipping:</strong> {formatPKR(view.shipping)}</div>
                  <div className="text-lg font-bold pt-2"><strong>Total:</strong> {formatPKR(view.total)}</div>
                </div>
              </div>
            </div>
            <div className="mt-5">
              <div className="text-xs font-bold uppercase text-slate-500 mb-2">Items</div>
              <div className="space-y-2">
                {view.items.map(i => (
                  <div key={i.id} className="flex justify-between border-b border-slate-100 pb-2 text-sm">
                    <span>{i.name} × {i.qty}</span><span>{formatPKR(i.price * i.qty)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
