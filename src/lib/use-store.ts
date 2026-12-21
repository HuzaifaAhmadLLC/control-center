'use client';

import { useEffect, useState } from 'react';
import { currentUser, readData, type Data, type User } from './store';

export function useData(): Data {
  const [data, setData] = useState<Data>(readData());
  useEffect(() => {
    const sync = () => setData(readData());
    window.addEventListener('cc:change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('cc:change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  return data;
}

export function useUser(): User | null {
  const data = useData();
  return data.session ? data.users.find(u => u.id === data.session && u.active) || null : null;
}
