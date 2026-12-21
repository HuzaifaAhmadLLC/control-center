'use client';

import { useState } from 'react';
import { activeStore, addActivity, currentUser, doChangePassword, update, type StoreSettings } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function SettingsPage() {
  const data = useData();
  const me = data.users.find(u => u.id === data.session);
  const store = activeStore(data);
  const [settings, setSettings] = useState<StoreSettings>(store.settings);
  const [saved, setSaved] = useState(false);
  const [pw, setPw] = useState({ old: '', next: '' });
  const [pwMsg, setPwMsg] = useState('');

  function saveSettings() {
    update(d => {
      const s = d.stores.find(x => x.id === store.id);
      if (s) s.settings = { ...settings };
    });
    const u = currentUser();
    addActivity(u?.username || 'system', 'settings_updated', 'store', `${store.name}: payment and contact settings updated`);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function changePw() {
    if (!me) return;
    const res = doChangePassword(me.id, pw.old, pw.next);
    setPwMsg(res.ok ? 'Password updated successfully.' : (res.error || 'Failed.'));
    if (res.ok) setPw({ old: '', next: '' });
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <div className="text-xs font-bold uppercase tracking-wide text-orange-600">{store.name}</div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-slate-500 mt-1">Store contact details, payment methods and account security.</p>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold mb-1">Store Details</h2>
        <p className="text-sm text-slate-500 mb-5">Used across the storefront, checkout and order confirmations for <strong>{store.name}</strong>.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="label">WhatsApp number</label><input className="input" value={settings.whatsapp} onChange={e => setSettings({ ...settings, whatsapp: e.target.value })} /></div>
          <div><label className="label">Support email</label><input className="input" value={settings.email} onChange={e => setSettings({ ...settings, email: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className="label">Address</label><input className="input" value={settings.address} onChange={e => setSettings({ ...settings, address: e.target.value })} /></div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold mb-1">Payment Methods</h2>
        <p className="text-sm text-slate-500 mb-5">Cash on Delivery and Bank Transfer.</p>
        <div className="flex gap-6 mb-5 flex-wrap">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-orange-600" checked={settings.codEnabled} onChange={e => setSettings({ ...settings, codEnabled: e.target.checked })} /> Enable Cash on Delivery</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-orange-600" checked={settings.bankEnabled} onChange={e => setSettings({ ...settings, bankEnabled: e.target.checked })} /> Enable Bank Transfer</label>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="label">Bank name</label><input className="input" value={settings.bankName} onChange={e => setSettings({ ...settings, bankName: e.target.value })} /></div>
          <div><label className="label">Account title</label><input className="input" value={settings.accountTitle} onChange={e => setSettings({ ...settings, accountTitle: e.target.value })} /></div>
          <div><label className="label">Account number</label><input className="input" value={settings.accountNumber} onChange={e => setSettings({ ...settings, accountNumber: e.target.value })} /></div>
          <div><label className="label">IBAN</label><input className="input" value={settings.iban} onChange={e => setSettings({ ...settings, iban: e.target.value })} /></div>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <button className="btn btn-primary" onClick={saveSettings}>Save Settings</button>
          {saved && <span className="text-sm text-emerald-600 font-medium">Saved</span>}
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold mb-1">Change My Password</h2>
        <p className="text-sm text-slate-500 mb-5">Signed in as {me?.username} ({me?.role})</p>
        <div className="grid sm:grid-cols-2 gap-4 max-w-xl">
          <div><label className="label">Current password</label><input className="input" type="password" value={pw.old} onChange={e => setPw({ ...pw, old: e.target.value })} /></div>
          <div><label className="label">New password (8+ characters)</label><input className="input" type="password" value={pw.next} onChange={e => setPw({ ...pw, next: e.target.value })} /></div>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <button className="btn btn-dark" onClick={changePw}>Update Password</button>
          {pwMsg && <span className={`text-sm ${pwMsg.includes('updated') ? 'text-emerald-600' : 'text-red-600'}`}>{pwMsg}</span>}
        </div>
      </div>
    </div>
  );
}
