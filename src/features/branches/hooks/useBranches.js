import { useEffect, useRef, useState } from 'react';
import { getBranches } from '../../../shared/api/service.js';
import { useBranchStore } from '../../../shared/store/branchStore.js';

const CATEGORIES = ['TODAS', 'Gourmet', 'Buffet', 'Fast Food', 'Familiar'];

export default function useBranches() {
  const { branches, setBranches, loading, setLoading } = useBranchStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('TODAS');
  const [error, setError] = useState(null);
  const timerRef = useRef(null);

  const fetchBranches = async (searchVal, categoryVal) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getBranches({
        search: searchVal?.trim() || undefined,
        category: categoryVal && categoryVal !== 'TODAS' ? categoryVal : undefined,
      });
      setBranches(data.data || []);
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al cargar sucursales';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      fetchBranches(search, category);
    }, 400);
    return () => clearTimeout(timerRef.current);
  }, [search, category]);

  return { branches, loading, error, search, setSearch, category, setCategory, categories: CATEGORIES, fetchBranches };
}
