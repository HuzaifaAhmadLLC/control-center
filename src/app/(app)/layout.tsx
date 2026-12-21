'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { doLogout } from '@/lib/store';
import { useData, useUser } from '@/lib/use-store';

type NavItem = { href: string; label: string; icon: string; group: string; roles?: string[] };

const nav: NavItem[] = [
  { href: '/dashboard', label: 'Overview', icon: '▦', group: 'Workspace' },
  { href: '/projects', label: 'Projects', icon: '▤', group: 'Workspace' },
  { href: '/users', label: 'Users & Roles', icon: '☺', group: 'Workspace', roles: ['Owner', 'Admin'] },
  { href: '/storefront', label: 'Storefront', icon: '▣', group: 'Commerce' },
  { href: '/products', label: 'Products', icon: '◈', group: 'Commerce' },
  { href: '/cart', label: 'Cart', icon: '▧', group: 'Commerce' },
  { href: '/checkout', label: 'Checkout', icon: '✓', group: 'Commerce' },
  { href: '/orders', label: 'Orders', icon: '☰', group: 'Commerce' },
  { href: '/track-order', label: 'Track Order', icon: '◎', group: 'Commerce' },
  { href: '/settings', label: 'Settings', icon: '⚙', group: 'System' },
  { href: '/activity', label: 'Activity Log', icon: '◷', group: 'System' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useUser();
  const data = useData();

  useEffect(() => {
    if (!user) router.replace('/login');
  }, [user, router]);

  if (!user) return <div className="min-h-screen flex items-center justify-center text-slate-500">Redirecting…</div>;

  const visible = nav.filter(n => !n.roles || n.roles.includes(user.role));
  const groups = Array.from(new Set(visible.map(n => n.group)));

  function logout() {
    doLogout();
    router.replace('/login');
  }

  const cartQty = data.cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="flex min-h-screen">
      <aside className="side sticky top-0 h-screen">
        <div className="px-5 py-5 border-b border-slate-800 flex items-center gap-3">
          <div className="brand-mark">CC</div>
          <div>
            <div className="font-bold text-white leading-tight">Control Center</div>
            <div className="text-[11px] text-slate-400">RC Rush Pakistan</div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto py-2">
          {groups.map(group => (
            <div key={group}>
              <div className="side-group">{group}</div>
              {visible.filter(n => n.group === group).map(item => {
                const active = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link key={item.href} href={item.href} className={`side-link flex items-center gap-3 ${active ? 'active' : ''}`}>
                    <span className="w-5 text-center text-base">{item.icon}</span>
                    <span>{item.label}</span>
                    {item.href === '/cart' && cartQty > 0 && <span className="ml-auto bg-orange-500 text-white text-[10px] font-bold rounded-full px-2 py-0.5">{cartQty}</span>}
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
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <div>
            <div className="font-semibold">AI Website Development &amp; Design Automation Platform</div>
            <div className="text-xs text-slate-500">Control Center · Team workspace and store management</div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200">Online</span>
            <Link href="/storefront" className="btn btn-primary btn-sm">View Store</Link>
          </div>
        </header>
        <main className="p-6 flex-1">{children}</main>
      </div>
    </div>
  );
}
