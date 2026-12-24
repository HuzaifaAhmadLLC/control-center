'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { doLogout } from '@/lib/store';
import { useUser } from '@/lib/use-store';

type NavItem = { href: string; label: string; icon: string; group: string; roles?: string[] };

const nav: NavItem[] = [
  { href: '/dashboard', label: 'Agency Overview', icon: '▦', group: 'Agency' },
  { href: '/projects', label: 'All Projects', icon: '▤', group: 'Agency' },
  { href: '/agents', label: 'Agent Office', icon: '♟', group: 'Agency', roles: ['Owner', 'Admin'] },
  { href: '/reports', label: 'Reports & History', icon: '▥', group: 'Agency' },
  { href: '/chat', label: 'Project Chat & Tasks', icon: '✦', group: 'Agency' },
  { href: '/work', label: 'Live Work Queue', icon: '▶', group: 'Agency' },
  { href: '/approvals', label: 'Approvals', icon: '✓', group: 'Agency', roles: ['Owner', 'Admin', 'Manager'] },
  { href: '/users', label: 'Members & Access', icon: '☺', group: 'Team', roles: ['Owner'] },
  { href: '/settings', label: 'Settings', icon: '⚙', group: 'System' },
  { href: '/activity', label: 'Activity Log', icon: '◷', group: 'System' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useUser();
  const [mounted, setMounted] = useState(false);

  const canManage = user?.role === 'Owner' || user?.role === 'Admin';
  const visible = nav.filter(n => !n.roles || (user && n.roles.includes(user.role)));
  const groups = Array.from(new Set(visible.map(n => n.group)));
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (mounted && !user) router.replace('/login');
  }, [mounted, user, router]);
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
              <div className="side-group">{group}</div>
              {visible.filter(n => n.group === group).map(item => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link key={item.href} href={item.href} className={`side-link flex items-center gap-3 ${isActive ? 'active' : ''}`}>
                    <span className="w-5 text-center text-base">{item.icon}</span>
                    <span>{item.label}</span>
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
            <span className="badge bg-amber-50 text-amber-700 border border-amber-200 hidden sm:inline-flex">Local-only projects</span>
            <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200">Online</span>
          </div>
        </header>
        <main className="p-6 flex-1">{children}</main>
      </div>
    </div>
  );
}
