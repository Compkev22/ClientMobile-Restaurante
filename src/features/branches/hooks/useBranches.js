import { useEffect, useRef, useState } from 'react';
import client from '../../../shared/api/client.js';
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
      const params = new URLSearchParams();
      if (searchVal?.trim()) params.append('search', searchVal.trim());
      if (categoryVal && categoryVal !== 'TODAS') params.append('category', categoryVal);

      const query = params.toString();
      const { data } = await client.get(`/branches${query ? `?${query}` : ''}`);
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
