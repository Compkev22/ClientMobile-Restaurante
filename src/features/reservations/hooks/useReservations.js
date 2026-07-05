import { useState, useEffect, useCallback } from 'react';
import {
  getBranches,
  getReservations,
  getTableAvailability,
  createReservation,
  cancelReservation as cancelReservationApi,
} from '../../../shared/api/service.js';

export default function useReservations() {
  const [branches, setBranches] = useState([]);
  const [myReservations, setMyReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tables, setTables] = useState([]);
  const [loadingTables, setLoadingTables] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const fetchInitial = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [branchesRes, reservationsRes] = await Promise.all([
        getBranches(),
        getReservations(),
      ]);
      setBranches(branchesRes.data?.data || []);
      setMyReservations(reservationsRes.data?.reservations || []);
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo cargar la información de reservaciones.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchInitial(); }, [fetchInitial]);

  const refetchReservations = useCallback(async () => {
    const res = await getReservations();
    setMyReservations(res.data?.reservations || []);
  }, []);

  const fetchAvailability = useCallback(async (branchId, date, time) => {
    if (!branchId || !date || !time) {
      setTables([]);
      return;
    }
    setLoadingTables(true);
    try {
      const res = await getTableAvailability(branchId, date, time);
      setTables(res.data?.tables || []);
    } catch (err) {
      setTables([]);
    } finally {
      setLoadingTables(false);
    }
  }, []);

  const clearTables = useCallback(() => setTables([]), []);

  const submitReservation = async (payload) => {
    setSubmitting(true);
    try {
      const res = await createReservation(payload);
      await refetchReservations();
      return { ok: true, message: res.data?.message };
    } catch (err) {
      return { ok: false, message: err.response?.data?.message || 'No se pudo crear la reservación.' };
    } finally {
      setSubmitting(false);
    }
  };

  const cancelReservation = async (id) => {
    try {
      await cancelReservationApi(id);
      await refetchReservations();
      return { ok: true };
    } catch (err) {
      return { ok: false, message: err.response?.data?.message || 'No se pudo cancelar la reservación.' };
    }
  };

  return {
    branches,
    myReservations,
    loading,
    tables,
    loadingTables,
    submitting,
    error,
    fetchAvailability,
    clearTables,
    submitReservation,
    cancelReservation,
    refetchReservations,
  };
}
