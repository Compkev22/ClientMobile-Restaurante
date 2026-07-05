import { useEffect, useMemo, useState } from 'react';
import { getCombos, getProducts } from '../../../shared/api/menuApi.js';
import { useBranchStore } from '../../../shared/store/branchStore.js';

export default function useMenu() {
  const [products, setProducts] = useState([]);
  const [combos, setCombos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('TODAS');
  const [search, setSearch] = useState('');
  const selectedBranch = useBranchStore((s) => s.selectedBranch);

  const categories = useMemo(() => {
    const cats = [...new Set(products.map((p) => p.categoria))];
    return ['TODAS', ...cats];
  }, [products]);

  const items = useMemo(() => {
    const combined = [
      ...products.map((p) => ({ ...p, type: 'Individual' })),
      ...combos.map((c) => ({ ...c, type: 'Combo' })),
    ];
    if (!search.trim()) return combined;
    const q = search.toLowerCase();
    return combined.filter(
      (item) =>
        (item.nombre || '').toLowerCase().includes(q) ||
        (item.ComboName || '').toLowerCase().includes(q)
    );
  }, [products, combos, search]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [prodRes, comboRes] = await Promise.all([
        selectedBranch
          ? getProducts({ categoria: category !== 'TODAS' ? category : undefined, branchId: selectedBranch._id })
          : Promise.resolve({ data: { data: [] } }),
        selectedBranch ? getCombos({ branchId: selectedBranch._id }) : Promise.resolve({ data: { data: [] } }),
      ]);
      setProducts(prodRes.data.data || []);
      setCombos(comboRes.data.data || []);
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al cargar el menú';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [category, selectedBranch]);

  return { items, loading, error, category, setCategory, categories, search, setSearch, selectedBranch, refetch: fetchData };
}
