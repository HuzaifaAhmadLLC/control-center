'use client';

import { useState } from 'react';
import Link from 'next/link';
import { activeStore, addActivity, cartTotals, currentUser, formatPKR, storeCart, update } from '@/lib/store';
import { useData } from '@/lib/use-store';

const cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Hyderabad', 'Other'];

export default function CheckoutPage() {
  const data = useData();
  const store = activeStore(data);
  const [method, setMethod] = useState<'cod' | 'bank'>('cod');
  const [form, setForm] = useState({ name: '', phone: '', email: '', city: '', address: '', note: '' });
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState<{ id: string; total: number } | null>(null);

  const cart = storeCart(data);
  const totals = cartTotals();

  function placeOrder() {
    setError('');
    if (cart.length === 0) { setError('Your cart is empty.'); return; }
    if (!form.name.trim() || !form.phone.trim() || !form.city || !form.address.trim()) {
      setError('Please fill all required delivery fields.'); return;
    }
    const id = 'RCPK-' + Date.now().toString().slice(-8);
    const items = cart.map(i => {
      const p = data.products.find(x => x.id === i.id && x.storeId === store.id)!;
      return { id: p.id, name: p.name, price: p.price, qty: i.qty, image: p.image };
    });
    update(d => {
      d.orders.unshift({
        id, storeId: store.id, createdAt: new Date().toISOString(), customer: { ...form }, items,
        subtotal: totals.subtotal, shipping: totals.shipping, total: totals.total,
        paymentMethod: method, status: method === 'bank' ? 'Awaiting Payment' : 'Pending (COD)',
      });
      d.cart = d.cart.filter(i => i.storeId !== store.id);
    });
    const u = currentUser();
    addActivity(u?.username || 'system', 'order_placed', 'order', `${store.name}: ${id} · ${formatPKR(totals.total)} · ${method === 'cod' ? 'COD' : 'Bank Transfer'}`);
    setPlaced({ id, total: totals.total });
  }

  if (placed) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto mb-5">✓</div>
          <h1 className="text-3xl font-bold mb-2">Order Placed</h1>
          <p className="text-slate-500">Thank you, {form.name}. Your order has been received.</p>
          <div className="inline-block bg-slate-100 rounded-lg px-4 py-2 font-bold mt-4">Order ID: {placed.id}</div>
          <div className="mt-6 text-left bg-slate-50 rounded-xl p-5 text-sm space-y-2">
            <div><strong>Store:</strong> {store.name}</div>
            <div><strong>Payment:</strong> {method === 'cod' ? 'Cash on Delivery — pay when delivered' : 'Bank Transfer — send screenshot on WhatsApp with Order ID'}</div>
            <div><strong>Total:</strong> {formatPKR(placed.total)}</div>
            <div><strong>Delivery:</strong> {form.city}, {form.address}</div>
          </div>
          <div className="flex gap-3 justify-center mt-6 flex-wrap">
            {store.settings.whatsapp && <a className="btn btn-primary" target="_blank" href={`https://wa.me/${store.settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi, I placed order ${placed.id} (${formatPKR(placed.total)}, ${method === 'cod' ? 'COD' : 'Bank Transfer'}).`)}`}>Send on WhatsApp</a>}
            <Link href="/track-order" className="btn btn-outline">Track Order</Link>
            <Link href="/orders" className="btn btn-outline">View Orders</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-bold uppercase tracking-wide text-orange-600">{store.name}</div>
        <h1 className="text-2xl font-bold">Checkout</h1>
        <p className="text-slate-500 mt-1">Enter delivery details and choose a payment method.</p>
      </div>
      <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold mb-4">Delivery Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="label">Full name *</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Phone / WhatsApp *</label><input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="03001234567" /></div>
              <div><label className="label">Email (optional)</label><input className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
              <div><label className="label">City *</label><select className="input" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}><option value="">Select city</option>{cities.map(c => <option key={c}>{c}</option>)}</select></div>
              <div className="sm:col-span-2"><label className="label">Full address *</label><textarea className="input" rows={3} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
              <div className="sm:col-span-2"><label className="label">Note (optional)</label><input className="input" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} /></div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-semibold mb-4">Payment Method</h2>
            {store.settings.codEnabled && (
              <label className={`block border rounded-xl p-4 mb-3 cursor-pointer ${method === 'cod' ? 'border-orange-500 bg-orange-50' : 'border-slate-200'}`}>
                <div className="flex gap-3 items-start">
                  <input type="radio" name="pay" checked={method === 'cod'} onChange={() => setMethod('cod')} className="mt-1 accent-orange-600" />
                  <div><div className="font-semibold">Cash on Delivery (COD)</div><div className="text-sm text-slate-500">Pay in cash when your order is delivered. Nationwide across Pakistan.</div></div>
                </div>
              </label>
            )}
            {store.settings.bankEnabled && (
              <label className={`block border rounded-xl p-4 cursor-pointer ${method === 'bank' ? 'border-orange-500 bg-orange-50' : 'border-slate-200'}`}>
                <div className="flex gap-3 items-start">
                  <input type="radio" name="pay" checked={method === 'bank'} onChange={() => setMethod('bank')} className="mt-1 accent-orange-600" />
                  <div className="flex-1">
                    <div className="font-semibold">Bank Transfer</div>
                    <div className="text-sm text-slate-500">Transfer the amount and share your payment screenshot on WhatsApp for confirmation.</div>
                    {method === 'bank' && (
                      <div className="mt-4 rounded-lg bg-white border border-slate-200 p-4 text-sm space-y-1">
                        <div><span className="text-slate-500 w-32 inline-block">Bank</span><strong>{store.settings.bankName}</strong></div>
                        <div><span className="text-slate-500 w-32 inline-block">Account Title</span><strong>{store.settings.accountTitle}</strong></div>
                        <div><span className="text-slate-500 w-32 inline-block">Account Number</span><strong>{store.settings.accountNumber}</strong></div>
                        <div><span className="text-slate-500 w-32 inline-block">IBAN</span><strong>{store.settings.iban}</strong></div>
                        <div><span className="text-slate-500 w-32 inline-block">WhatsApp</span><strong>{store.settings.whatsapp}</strong></div>
                      </div>
                    )}
                  </div>
                </div>
              </label>
            )}
            {!store.settings.codEnabled && !store.settings.bankEnabled && (
              <div className="rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm p-4">No payment method is enabled for this store. Enable one in Settings.</div>
            )}
          </div>
        </div>

        <div className="card p-5 sticky top-20">
          <h2 className="font-semibold mb-4">Order Summary</h2>
          {cart.map(i => {
            const p = data.products.find(x => x.id === i.id && x.storeId === store.id);
            if (!p) return null;
            return <div key={i.id} className="flex justify-between text-sm py-2 border-b border-slate-100"><span className="text-slate-600">{p.name} × {i.qty}</span><span>{formatPKR(p.price * i.qty)}</span></div>;
          })}
          {cart.length === 0 && <div className="text-sm text-slate-500 py-3">Cart is empty.</div>}
          <div className="flex justify-between text-sm py-2 mt-2"><span className="text-slate-500">Subtotal</span><span>{formatPKR(totals.subtotal)}</span></div>
          <div className="flex justify-between text-sm py-2"><span className="text-slate-500">Shipping</span><span>{totals.shipping === 0 ? 'FREE' : formatPKR(totals.shipping)}</span></div>
          <div className="flex justify-between font-bold text-lg py-3 border-t border-slate-200"><span>Total</span><span>{formatPKR(totals.total)}</span></div>
          {error && <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 mb-3">{error}</div>}
          <button className="btn btn-primary w-full" onClick={placeOrder}>Place Order</button>
          <Link href="/cart" className="btn btn-outline w-full mt-2">Back to Cart</Link>
        </div>
      </div>
    </div>
  );
}
