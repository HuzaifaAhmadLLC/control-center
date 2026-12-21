'use client';

import Link from 'next/link';
import { useData, useUser } from '@/lib/use-store';
import { formatPKR } from '@/lib/store';

export default function DashboardPage() {
  const data = useData();
  const user = useUser();

  const revenue = data.orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
  const pending = data.orders.filter(o => o.status === 'Pending (COD)' || o.status === 'Awaiting Payment').length;
  const cards = [
    { label: 'Projects', value: data.projects.length, note: 'Active workspaces', href: '/projects' },
    { label: 'Orders', value: data.orders.length, note: `${pending} need attention`, href: '/orders' },
    { label: 'Revenue', value: formatPKR(revenue), note: 'Excludes cancelled', href: '/orders' },
    { label: 'Products', value: data.products.length, note: 'RC cars in catalog', href: '/products' },
    { label: 'Team Users', value: data.users.length, note: 'Registered accounts', href: '/users' },
    { label: 'Cart Items', value: data.cart.reduce((s, i) => s + i.qty, 0), note: 'Ready for checkout', href: '/cart' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Overview</h1>
        <p className="text-slate-500 mt-1">Welcome back, {user?.name || user?.username}. Here is your workspace at a glance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {cards.map(c => (
          <Link key={c.label} href={c.href} className="card p-5 hover:shadow-md transition-shadow block">
            <div className="stat-label">{c.label}</div>
            <div className="stat-value">{c.value}</div>
            <div className="text-xs text-slate-500 mt-2">{c.note}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold">Recent Projects</h2>
            <Link href="/projects" className="text-sm text-orange-600 hover:underline font-medium">View all →</Link>
          </div>
          <div className="p-5 space-y-3">
            {data.projects.slice(0, 5).map(p => (
              <div key={p.id} className="flex items-center justify-between border border-slate-100 rounded-lg px-4 py-3">
                <div>
                  <div className="font-medium text-sm">{p.name}</div>
                  <div className="text-xs text-slate-500">{p.type} · {p.slug}</div>
                </div>
                <span className="badge bg-slate-100 text-slate-700">{p.status}</span>
              </div>
            ))}
            {data.projects.length === 0 && <div className="text-sm text-slate-500">No projects yet.</div>}
          </div>
        </div>

        <div className="card">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold">Recent Orders</h2>
            <Link href="/orders" className="text-sm text-orange-600 hover:underline font-medium">View all →</Link>
          </div>
          <div className="p-5 space-y-3">
            {data.orders.slice(0, 5).map(o => (
              <div key={o.id} className="flex items-center justify-between border border-slate-100 rounded-lg px-4 py-3">
                <div>
                  <div className="font-medium text-sm">{o.id} · {o.customer.name}</div>
                  <div className="text-xs text-slate-500">{o.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'} · {new Date(o.createdAt).toLocaleDateString('en-PK')}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-sm">{formatPKR(o.total)}</div>
                  <div className="text-xs text-slate-500">{o.status}</div>
                </div>
              </div>
            ))}
            {data.orders.length === 0 && <div className="text-sm text-slate-500">No orders yet. Open the Storefront to place a test order.</div>}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="font-semibold">Quick Actions</h2>
        </div>
        <div className="p-5 grid grid-cols-2 md:grid-cols-4 gap-3">
          <Link href="/storefront" className="btn btn-primary">Browse Store</Link>
          <Link href="/products" className="btn btn-outline">Manage Products</Link>
          <Link href="/users" className="btn btn-outline">Manage Team</Link>
          <Link href="/settings" className="btn btn-outline">Payment Settings</Link>
        </div>
      </div>
    </div>
  );
}
