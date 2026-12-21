'use client';

import Link from 'next/link';
import { allRevenue, formatPKR } from '@/lib/store';
import { useData, useUser } from '@/lib/use-store';

export default function DashboardPage() {
  const data = useData();
  const user = useUser();
  const isOwner = user?.role === 'Owner';
  const isAdmin = user?.role === 'Admin';
  const revenue = allRevenue(data);
  const pending = data.orders.filter(o => o.status === 'Pending (COD)' || o.status === 'Awaiting Payment').length;
  const activeAgents = data.agents.filter(a => a.status === 'Active').length;

  const cards = [
    { label: 'Stores', value: data.stores.length, note: `${data.stores.filter(s => s.status === 'Active').length} active`, href: '/stores' },
    { label: 'Agents', value: data.agents.length, note: `${activeAgents} active`, href: '/agents' },
    { label: 'Websites / Projects', value: data.projects.length, note: `${data.projects.filter(p => p.status === 'Active').length} live`, href: '/projects' },
    { label: 'Orders', value: data.orders.length, note: `${pending} need attention`, href: '/orders' },
    { label: 'Revenue', value: formatPKR(revenue), note: 'All stores, excl. cancelled', href: '/orders' },
    { label: 'Products', value: data.products.length, note: 'Across all stores', href: '/products' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-bold uppercase tracking-wide text-orange-600">{isOwner ? 'Owner Command Center' : 'Admin Operations'}</div>
        <h1 className="text-2xl font-bold">{isOwner ? 'Owner Dashboard' : 'Admin Dashboard'}</h1>
        <p className="text-slate-500 mt-1">
          Welcome back, {user?.name || user?.username}. {isOwner
            ? 'You have full control over the team, stores, projects and settings.'
            : 'Manage the day-to-day store, agent, project and order operations.'}
        </p>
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
            <h2 className="font-semibold">Stores</h2>
            <Link href="/stores" className="text-sm text-orange-600 hover:underline font-medium">Manage all →</Link>
          </div>
          <div className="p-5 space-y-3">
            {data.stores.map(s => (
              <div key={s.id} className="flex items-center justify-between border border-slate-100 rounded-lg px-4 py-3">
                <div>
                  <div className="font-medium text-sm">{s.name}</div>
                  <div className="text-xs text-slate-500">{s.category} · {s.country} · {s.agentIds.length} agent{s.agentIds.length === 1 ? '' : 's'}</div>
                </div>
                <span className={`badge ${s.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{s.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold">Agents</h2>
            <Link href="/agents" className="text-sm text-orange-600 hover:underline font-medium">View team →</Link>
          </div>
          <div className="p-5 space-y-3">
            {data.agents.map(a => (
              <div key={a.id} className="flex items-center justify-between border border-slate-100 rounded-lg px-4 py-3">
                <div>
                  <div className="font-medium text-sm">{a.name} <span className="text-xs text-slate-400 font-normal">@{a.username}</span></div>
                  <div className="text-xs text-slate-500">{a.specialty} · {a.storeIds.length} stores · {a.projectIds.length} projects</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">★ {a.rating}</div>
                  <div className="text-[11px] text-slate-500">{a.tasks} tasks</div>
                </div>
              </div>
            ))}
          </div>
        </div>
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
                  <div className="text-xs text-slate-500">{p.type} · {p.phase} · {p.agentIds.length} agent{p.agentIds.length === 1 ? '' : 's'}</div>
                </div>
                <span className="badge bg-slate-100 text-slate-700">{p.status}</span>
              </div>
            ))}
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
                  <div className="text-xs text-slate-500">{data.stores.find(s => s.id === o.storeId)?.name} · {o.paymentMethod === 'cod' ? 'COD' : 'Bank Transfer'}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-sm">{formatPKR(o.total)}</div>
                  <div className="text-xs text-slate-500">{o.status}</div>
                </div>
              </div>
            ))}
            {data.orders.length === 0 && <div className="text-sm text-slate-500">No orders yet. Open a store&apos;s Storefront to place an order.</div>}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="px-5 py-4 border-b border-slate-200"><h2 className="font-semibold">Quick Actions</h2></div>
        <div className="p-5 grid grid-cols-2 md:grid-cols-4 gap-3">
          <Link href="/stores" className="btn btn-primary">Manage Stores</Link>
          <Link href="/agents" className="btn btn-outline">Manage Agents</Link>
          <Link href="/projects" className="btn btn-outline">New Project</Link>
          <Link href={isOwner ? '/users' : '/orders'} className="btn btn-outline">{isOwner ? 'Manage Members' : 'Manage Orders'}</Link>
        </div>
      </div>

      <div className={`rounded-xl border p-5 ${isOwner ? 'border-orange-200 bg-orange-50' : 'border-blue-200 bg-blue-50'}`}>
        <div className="flex items-start gap-3">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold ${isOwner ? 'bg-orange-600 text-white' : 'bg-blue-600 text-white'}`}>
            {isOwner ? 'O' : 'A'}
          </div>
          <div>
            <h2 className="font-semibold">{isOwner ? 'Owner access is active' : 'Admin access is active'}</h2>
            <p className="text-sm text-slate-600 mt-1">
              {isOwner
                ? 'You can manage members, agent assignments, stores, websites, payments and all order operations.'
                : 'You can manage assigned operational work including agents, stores, websites, products and orders.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
