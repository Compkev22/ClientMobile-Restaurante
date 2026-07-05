import { useState, useEffect, useMemo } from 'react';
import { getCoupons } from '../../../shared/api/service.js';

export default function useCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const fetchCoupons = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getCoupons();
      setCoupons(data.data || []);
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al cargar cupones';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return coupons;
    const q = search.trim().toUpperCase();
    return coupons.filter((c) => (c.code || '').toUpperCase().includes(q));
  }, [coupons, search]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const aUsed = a.usedCount >= a.usageLimit;
      const bUsed = b.usedCount >= b.usageLimit;
      if (aUsed && !bUsed) return 1;
      if (!aUsed && bUsed) return -1;
      return 0;
    });
  }, [filtered]);

  return { coupons: sorted, loading, error, search, setSearch, refetch: fetchCoupons };
}
