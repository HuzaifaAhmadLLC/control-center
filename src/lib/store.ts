'use client';

/* Client-side data layer (localStorage). Vercel-compatible, no server DB. */

export type Role = 'Owner' | 'Admin' | 'Manager' | 'Developer' | 'Designer' | 'QA' | 'Viewer';
export const ROLES: Role[] = ['Owner', 'Admin', 'Manager', 'Developer', 'Designer', 'QA', 'Viewer'];

export type User = {
  id: string;
  username: string;
  password: string;
  role: Role;
  name: string;
  email: string;
  active: boolean;
  createdAt: string;
};

export type Project = {
  id: string;
  name: string;
  slug: string;
  type: string;
  status: string;
  phase: string;
  description: string;
  members: string[];
  createdAt: string;
  updatedAt: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  stock: string;
  scale: string;
  drive: string;
  speed: string;
  battery: string;
  runtime: string;
  age: string;
  description: string;
  features: string[];
};

export type OrderStatus = 'Pending (COD)' | 'Awaiting Payment' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
export type Order = {
  id: string;
  createdAt: string;
  customer: { name: string; phone: string; email: string; city: string; address: string; note: string };
  items: { id: string; name: string; price: number; qty: number; image: string }[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: 'cod' | 'bank';
  status: OrderStatus;
};

export type Activity = { id: string; at: string; actor: string; action: string; entity: string; detail: string };
export type Settings = {
  storeName: string;
  whatsapp: string;
  email: string;
  address: string;
  bankName: string;
  accountTitle: string;
  accountNumber: string;
  iban: string;
  codEnabled: boolean;
  bankEnabled: boolean;
};

export type Data = {
  users: User[];
  projects: Project[];
  products: Product[];
  orders: Order[];
  cart: { id: string; qty: number }[];
  activity: Activity[];
  settings: Settings;
  session: string | null;
};

const KEY = 'cc_data_v1';

const IMG = {
  crawler: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?q=80&w=900&auto=format&fit=crop',
  drift: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=900&auto=format&fit=crop',
  monster: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=900&auto=format&fit=crop',
  stunt: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=900&auto=format&fit=crop',
  buggy: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=900&auto=format&fit=crop',
  gt: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=900&auto=format&fit=crop',
  pro: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=900&auto=format&fit=crop',
  flip: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=900&auto=format&fit=crop',
};

export function uid(prefix = 'id') {
  return prefix + '_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
}

function seedProducts(): Product[] {
  return [
    { id: 'rc-001', name: 'Thunder Rock Crawler 4x4', category: 'off-road', categoryLabel: 'Off-Road Crawler', price: 8500, oldPrice: 9990, badge: 'Best Seller', rating: 4.8, reviews: 124, image: IMG.crawler, images: [IMG.crawler, IMG.pro, IMG.buggy], stock: 'In Stock', scale: '1:18', drive: '4WD', speed: '20 km/h', battery: 'Rechargeable (USB)', runtime: '25-30 min', age: '6+ years', description: 'A rugged 4x4 rock crawler built for rough surfaces, carpets, garden tracks, and uneven streets. Strong suspension, grippy tires, and responsive 2.4GHz control.', features: ['4-wheel drive for better grip', 'Shock-absorbing suspension', '2.4GHz interference-free control', 'Rechargeable battery included', 'Durable off-road tires'] },
    { id: 'rc-002', name: 'Drift King Racer', category: 'drift', categoryLabel: 'Drift & Racing', price: 6500, oldPrice: 7500, badge: 'Hot', rating: 4.6, reviews: 89, image: IMG.drift, images: [IMG.drift, IMG.gt, IMG.stunt], stock: 'In Stock', scale: '1:24', drive: 'RWD', speed: '25 km/h', battery: 'Rechargeable (USB)', runtime: '20-25 min', age: '8+ years', description: 'Built for smooth floors and street-style drifting. Quick acceleration, sharp steering, and a sporty body that looks as good as it drives.', features: ['Drift-ready tires', 'Sporty racing body', 'Fast steering response', 'Rechargeable battery', 'Great for indoor/outdoor smooth surfaces'] },
    { id: 'rc-003', name: 'Monster Torque Truck', category: 'monster', categoryLabel: 'Monster Truck', price: 9200, oldPrice: 10500, badge: 'New', rating: 4.7, reviews: 56, image: IMG.monster, images: [IMG.monster, IMG.crawler, IMG.flip], stock: 'In Stock', scale: '1:16', drive: '2WD High Torque', speed: '18 km/h', battery: 'Rechargeable', runtime: '25 min', age: '6+ years', description: 'Big wheels, aggressive stance, and monster-truck attitude. Tough-looking RC car with strong road presence and easy controls.', features: ['Oversized monster tires', 'High-torque motor', 'Impact-resistant body', 'Easy-to-use remote', 'Great gift choice'] },
    { id: 'rc-004', name: 'Stunt Spinner 360', category: 'stunt', categoryLabel: 'Stunt Car', price: 5800, oldPrice: 6900, badge: 'Popular', rating: 4.5, reviews: 73, image: IMG.stunt, images: [IMG.stunt, IMG.flip, IMG.drift], stock: 'In Stock', scale: '1:20', drive: 'Dual-side', speed: '15 km/h', battery: 'Rechargeable (USB)', runtime: '20-25 min', age: '5+ years', description: 'A fun stunt RC car that flips, spins, and keeps going. Double-sided driving means the fun does not stop when it rolls over.', features: ['360° spins and flips', 'Double-sided driving', 'LED lights', 'Rechargeable battery', 'Kid-friendly controls'] },
    { id: 'rc-005', name: 'Desert Buggy X-Pro', category: 'off-road', categoryLabel: 'Off-Road Buggy', price: 7800, oldPrice: 8900, badge: 'Value Pick', rating: 4.6, reviews: 41, image: IMG.buggy, images: [IMG.buggy, IMG.crawler, IMG.pro], stock: 'In Stock', scale: '1:18', drive: '4WD', speed: '22 km/h', battery: 'Rechargeable', runtime: '25 min', age: '8+ years', description: 'A fast off-road buggy with a sleek shell and stable handling. Great for open spaces, driveways, and park runs.', features: ['Aerodynamic buggy design', 'Stable handling', '4WD traction', 'Responsive remote', 'Rechargeable battery'] },
    { id: 'rc-006', name: 'Street Racer GT', category: 'drift', categoryLabel: 'Drift & Racing', price: 7200, oldPrice: 8200, badge: 'Fast', rating: 4.7, reviews: 62, image: IMG.gt, images: [IMG.gt, IMG.drift, IMG.stunt], stock: 'In Stock', scale: '1:20', drive: 'RWD', speed: '28 km/h', battery: 'Rechargeable (USB)', runtime: '20 min', age: '8+ years', description: 'A sleek street racer for speed lovers. The GT body, low profile, and quick response make it perfect for racing.', features: ['High-speed racing performance', 'Low-profile GT body', 'Precise steering', 'USB rechargeable', '2.4GHz racing'] },
    { id: 'rc-007', name: 'Mega Climb Crawler Pro', category: 'off-road', categoryLabel: 'Off-Road Crawler', price: 11500, oldPrice: 13500, badge: 'Premium', rating: 4.9, reviews: 38, image: IMG.pro, images: [IMG.pro, IMG.crawler, IMG.monster], stock: 'Low Stock', scale: '1:16', drive: '4WD', speed: '18 km/h', battery: 'Rechargeable (Upgraded)', runtime: '30-35 min', age: '8+ years', description: 'Our premium crawler for serious RC fans. Stronger build, better torque, and improved suspension for climbing obstacles.', features: ['Upgraded motor & torque', 'Metal-look rugged body', 'Longer runtime battery', 'Superior suspension travel', 'Best for outdoor terrain'] },
    { id: 'rc-008', name: 'Flip Master Storm', category: 'stunt', categoryLabel: 'Stunt Car', price: 6200, oldPrice: 7200, badge: 'Kids Favorite', rating: 4.6, reviews: 95, image: IMG.flip, images: [IMG.flip, IMG.stunt, IMG.monster], stock: 'In Stock', scale: '1:22', drive: 'Dual-side', speed: '16 km/h', battery: 'Rechargeable (USB)', runtime: '25 min', age: '5+ years', description: 'A colorful stunt machine with bright LEDs and wild flips. Built to survive tumbles and keep kids entertained.', features: ['LED stunt lights', '360 rotation', 'Double-sided action', 'Durable shell', 'Easy controls for kids'] },
  ];
}

function seed(): Data {
  const now = new Date().toISOString();
  return {
    users: [
      { id: 'u1', username: 'owner', password: 'ChangeMeNow!123', role: 'Owner', name: 'Huzaifa Ahmad', email: 'huzaifaahmad6099@gmail.com', active: true, createdAt: now },
      { id: 'u2', username: 'admin', password: 'Admin@123', role: 'Admin', name: 'Store Admin', email: 'admin@rcrush.pk', active: true, createdAt: now },
    ],
    projects: [
      { id: 'p1', name: 'RC Rush Pakistan Store', slug: 'rc-rush-pakistan', type: 'Ecommerce', status: 'Active', phase: 'Launch', description: 'Pakistan-focused RC car store with COD and bank transfer.', members: ['u1', 'u2'], createdAt: now, updatedAt: now },
    ],
    products: seedProducts(),
    orders: [],
    cart: [],
    activity: [
      { id: uid('act'), at: now, actor: 'system', action: 'workspace_initialized', entity: 'system', detail: 'Workspace ready with owner and admin accounts.' },
    ],
    settings: {
      storeName: 'RC Rush Pakistan',
      whatsapp: '+92 300 1234567',
      email: 'support@rcrush.pk',
      address: 'Lahore, Pakistan',
      bankName: 'HBL (Habib Bank Limited)',
      accountTitle: 'RC Rush Pakistan',
      accountNumber: '1234-56789012-03',
      iban: 'PK00HABB0001234567890123',
      codEnabled: true,
      bankEnabled: true,
    },
    session: null,
  };
}

export function readData(): Data {
  if (typeof window === 'undefined') return seed();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      const fresh = seed();
      window.localStorage.setItem(KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw) as Data;
    // merge missing keys for safety
    const base = seed();
    return { ...base, ...parsed };
  } catch {
    return seed();
  }
}

export function writeData(data: Data) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(KEY, JSON.stringify(data));
  window.dispatchEvent(new Event('cc:change'));
}

export function update(fn: (d: Data) => void) {
  const d = readData();
  fn(d);
  writeData(d);
  return d;
}

export function addActivity(actor: string, action: string, entity: string, detail: string) {
  update(d => {
    d.activity.unshift({ id: uid('act'), at: new Date().toISOString(), actor, action, entity, detail });
    if (d.activity.length > 300) d.activity.length = 300;
  });
}

export function currentUser(): User | null {
  const d = readData();
  if (!d.session) return null;
  return d.users.find(u => u.id === d.session && u.active) || null;
}

export function doLogin(username: string, password: string): { ok: boolean; error?: string; user?: User } {
  const d = readData();
  const user = d.users.find(u => u.username.toLowerCase() === username.trim().toLowerCase());
  if (!user) return { ok: false, error: 'Invalid username or password.' };
  if (!user.active) return { ok: false, error: 'This account is disabled.' };
  if (user.password !== password) return { ok: false, error: 'Invalid username or password.' };
  d.session = user.id;
  writeData(d);
  addActivity(user.username, 'login_success', 'user', `${user.role} signed in`);
  return { ok: true, user };
}

export function doLogout() {
  const u = currentUser();
  update(d => { d.session = null; });
  if (u) addActivity(u.username, 'logout', 'user', 'Signed out');
}

export function doChangePassword(userId: string, oldPass: string, newPass: string): { ok: boolean; error?: string } {
  const d = readData();
  const user = d.users.find(u => u.id === userId);
  if (!user) return { ok: false, error: 'User not found.' };
  if (user.password !== oldPass) return { ok: false, error: 'Current password is incorrect.' };
  if (newPass.length < 8) return { ok: false, error: 'New password must be at least 8 characters.' };
  user.password = newPass;
  writeData(d);
  addActivity(user.username, 'password_changed', 'user', 'Password updated');
  return { ok: true };
}

export function formatPKR(amount: number) {
  return 'Rs. ' + Number(amount || 0).toLocaleString('en-PK');
}

export function cartCount() {
  return readData().cart.reduce((s, i) => s + i.qty, 0);
}

export function cartTotals() {
  const d = readData();
  const subtotal = d.cart.reduce((s, i) => {
    const p = d.products.find(x => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  const shipping = subtotal >= 10000 ? 0 : (subtotal > 0 ? 250 : 0);
  return { subtotal, shipping, total: subtotal + shipping };
}
