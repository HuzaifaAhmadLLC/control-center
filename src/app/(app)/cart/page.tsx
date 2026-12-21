'use client';

import Link from 'next/link';
import { activeStore, addActivity, currentUser, formatPKR, storeCart, update } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function CartPage() {
  const data = useData();
  const store = activeStore(data);
  const items = storeCart(data).map(i => ({ ...i, product: data.products.find(p => p.id === i.id && p.storeId === store.id) })).filter(x => x.product);
  const subtotal = items.reduce((s, i) => s + (i.product?.price || 0) * i.qty, 0);
  const shipping = subtotal >= 10000 ? 0 : (subtotal > 0 ? 250 : 0);

  function qty(id: string, n: number) {
    update(d => {
      const item = d.cart.find(i => i.storeId === store.id && i.id === id);
      if (!item) return;
      if (n < 1) d.cart = d.cart.filter(i => !(i.storeId === store.id && i.id === id));
      else item.qty = n;
    });
  }
  function clear() {
    update(d => { d.cart = d.cart.filter(i => i.storeId !== store.id); });
    const u = currentUser();
    addActivity(u?.username || 'system', 'cart_cleared', 'cart', `${store.name}: cart cleared`);
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-bold uppercase tracking-wide text-orange-600">{store.name}</div>
        <h1 className="text-2xl font-bold">Cart</h1>
        <p className="text-slate-500 mt-1">Review products before checkout.</p>
      </div>
      <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Cart Items ({items.length})</h2>
            {items.length > 0 && <button onClick={clear} className="text-sm text-red-600 hover:underline">Clear cart</button>}
          </div>
          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">🛒</div>
              <div className="text-slate-500 mb-4">Your cart is empty.</div>
              <Link href="/storefront" className="btn btn-primary">Browse Storefront</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(i => (
                <div key={i.id} className="flex gap-4 items-center border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.product!.image} alt="" className="w-20 h-20 rounded-lg object-cover bg-slate-100" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm">{i.product!.name}</div>
                    <div className="text-xs text-slate-500">{i.product!.categoryLabel} · {formatPKR(i.product!.price)}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <button className="btn btn-outline btn-sm" onClick={() => qty(i.id, i.qty - 1)}>−</button>
                      <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                      <button className="btn btn-outline btn-sm" onClick={() => qty(i.id, i.qty + 1)}>+</button>
                      <button className="text-xs text-red-600 hover:underline ml-3" onClick={() => qty(i.id, 0)}>Remove</button>
                    </div>
                  </div>
                  <div className="font-bold text-right">{formatPKR(i.product!.price * i.qty)}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-5">
          <h2 className="font-semibold mb-4">Order Summary</h2>
          <div className="flex justify-between text-sm py-2"><span className="text-slate-500">Subtotal</span><span>{formatPKR(subtotal)}</span></div>
          <div className="flex justify-between text-sm py-2"><span className="text-slate-500">Shipping</span><span>{shipping === 0 ? 'FREE' : formatPKR(shipping)}</span></div>
          <div className="flex justify-between font-bold text-lg py-3 border-t border-slate-200 mt-2"><span>Total</span><span>{formatPKR(subtotal + shipping)}</span></div>
          <p className="text-xs text-slate-500 mb-4">Free shipping on orders over Rs. 10,000.</p>
          <Link href="/checkout" className={`btn btn-primary w-full ${items.length === 0 ? 'pointer-events-none opacity-50' : ''}`}>Proceed to Checkout</Link>
        </div>
      </div>
    </div>
  );
}
