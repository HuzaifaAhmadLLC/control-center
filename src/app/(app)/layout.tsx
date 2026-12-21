'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { doLogout, setActiveStore, visibleStores, type User } from '@/lib/store';
import { useData, useUser } from '@/lib/use-store';

type NavItem = { href: string; label: string; icon: string; group: string; roles?: string[] };

const nav: NavItem[] = [
  { href: '/dashboard', label: 'Agency Overview', icon: '▦', group: 'Agency' },
  { href: '/projects', label: 'All Projects', icon: '▤', group: 'Agency' },
  { href: '/agents', label: 'Agent Office', icon: '♟', group: 'Agency', roles: ['Owner', 'Admin'] },
  { href: '/reports', label: 'Reports & History', icon: '▥', group: 'Agency' },
  { href: '/chat', label: 'Project ChatGPT', icon: '✦', group: 'Agency' },
  { href: '/approvals', label: 'Approvals', icon: '✓', group: 'Agency', roles: ['Owner', 'Admin', 'Manager'] },
  { href: '/users', label: 'Members & Access', icon: '☺', group: 'Team', roles: ['Owner'] },
  { href: '/stores', label: 'Store Workspaces', icon: '▣', group: 'Project Tools' },
  { href: '/storefront', label: 'Storefront', icon: '◈', group: 'Project Tools' },
  { href: '/products', label: 'Products', icon: '⬡', group: 'Project Tools' },
  { href: '/cart', label: 'Cart', icon: '▧', group: 'Project Tools' },
  { href: '/checkout', label: 'Checkout', icon: '✓', group: 'Project Tools' },
  { href: '/orders', label: 'Orders', icon: '☰', group: 'Project Tools' },
  { href: '/track-order', label: 'Track Order', icon: '◎', group: 'Project Tools' },
  { href: '/settings', label: 'Settings', icon: '⚙', group: 'System' },
  { href: '/activity', label: 'Activity Log', icon: '◷', group: 'System' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useUser();
  const data = useData();
  const [mounted, setMounted] = useState(false);

  const canManage = user?.role === 'Owner' || user?.role === 'Admin';
  const visible = nav.filter(n => !n.roles || (user && n.roles.includes(user.role)));
  const groups = Array.from(new Set(visible.map(n => n.group)));
  const stores = visibleStores(data, user);
  const allowedStoreIds = stores.map(s => s.id);
  const activeStoreId = user?.role === 'Agent' && !allowedStoreIds.includes(data.activeStoreId)
    ? (allowedStoreIds[0] || data.activeStoreId)
    : data.activeStoreId;
  const active = data.stores.find(s => s.id === activeStoreId) || stores[0] || data.stores[0];
  const cartQty = data.cart.filter(i => i.storeId === activeStoreId).reduce((s, i) => s + i.qty, 0);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (mounted && !user) router.replace('/login');
  }, [mounted, user, router]);
  useEffect(() => {
    if (mounted && user?.role === 'Agent' && activeStoreId !== data.activeStoreId && activeStoreId) {
      setActiveStore(activeStoreId);
    }
  }, [mounted, user, activeStoreId, data.activeStoreId]);

  if (!mounted) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading…</div>;
  if (!user) return <div className="min-h-screen flex items-center justify-center text-slate-500">Redirecting…</div>;

  function logout() {
    doLogout();
    router.replace('/login');
  }

  return (
    <div className="flex min-h-screen">
      <aside className="side sticky top-0 h-screen">
        <div className="px-5 py-5 border-b border-slate-800 flex items-center gap-3">
          <div className="brand-mark">CC</div>
          <div>
            <div className="font-bold text-white leading-tight">Control Center</div>
            <div className="text-[11px] text-slate-400">AI Agents · Projects · Delivery</div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto py-2">
          {groups.map(group => (
            <div key={group}>
              <div className="side-group">{group === 'Stores' && active ? `${group} · ${active.name}` : group}</div>
              {visible.filter(n => n.group === group).map(item => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link key={item.href} href={item.href} className={`side-link flex items-center gap-3 ${isActive ? 'active' : ''}`}>
                    <span className="w-5 text-center text-base">{item.icon}</span>
                    <span>{item.label}</span>
                    {item.href === '/cart' && cartQty > 0 && (
                      <span className="ml-auto bg-orange-500 text-white text-[10px] font-bold rounded-full px-2 py-0.5">{cartQty}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold text-white">{user.name.slice(0, 2).toUpperCase()}</div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white truncate">{user.name}</div>
              <div className="text-[11px] text-slate-400">{user.role}</div>
            </div>
          </div>
          <button onClick={logout} className="w-full rounded-lg bg-slate-800 hover:bg-slate-700 text-white py-2 text-xs font-semibold">Sign out</button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between gap-4 px-6 sticky top-0 z-10">
          <div className="min-w-0">
            <div className="font-semibold truncate">AI Website Development &amp; Design Automation Platform</div>
            <div className="text-xs text-slate-500 truncate">Control Center · {canManage ? 'Owner workspace' : 'Agent workspace'}</div>
          </div>
          <div className="flex items-center gap-3 text-sm shrink-0">
            <label className="text-xs text-slate-500 hidden sm:block">Active store</label>
            <select
              className="input max-w-[220px] py-2 text-xs font-semibold"
              value={activeStoreId}
              onChange={e => setActiveStore(e.target.value)}
            >
              {stores.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              {!stores.some(s => s.id === activeStoreId) && active && <option value={active.id}>{active.name}</option>}
            </select>
            <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200 hidden md:inline-flex">Online</span>
          </div>
        </header>
        <main className="p-6 flex-1">{children}</main>
      </div>
    </div>
  );
}
