'use client';

import { addActivity, currentUser, formatPKR, storeCart, update, type Product } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function ProductCard({ product, onDetails }: { product: Product; onDetails?: (p: Product) => void }) {
  const data = useData();
  const inCart = storeCart(data).find(i => i.id === product.id)?.qty || 0;

  function addCart() {
    update(d => {
      const item = d.cart.find(i => i.storeId === product.storeId && i.id === product.id);
      if (item) item.qty += 1;
      else d.cart.push({ storeId: product.storeId, id: product.id, qty: 1 });
    });
    const u = currentUser();
    addActivity(u?.username || 'guest', 'cart_add', 'product', `${product.name} added to cart`);
  }

  return (
    <div className="card overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <div className="relative bg-slate-100 aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
        {product.badge && <span className="absolute top-3 left-3 badge bg-orange-600 text-white">{product.badge}</span>}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="text-[11px] uppercase tracking-wide text-slate-500 font-semibold">{product.categoryLabel}</div>
        <h3 className="font-semibold text-sm mt-1 leading-snug">{product.name}</h3>
        <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
          <span className="text-amber-500">★ {product.rating}</span>
          <span>({product.reviews})</span>
          <span className="ml-auto">{product.stock}</span>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold">{formatPKR(product.price)}</span>
          {product.oldPrice && <span className="text-xs text-slate-400 line-through">{formatPKR(product.oldPrice)}</span>}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button onClick={addCart} className="btn btn-primary btn-sm">Add to Cart{inCart ? ` (${inCart})` : ''}</button>
          {onDetails && <button onClick={() => onDetails(product)} className="btn btn-outline btn-sm">Details</button>}
        </div>
      </div>
    </div>
  );
}
