import { useState, useEffect, useCallback } from 'react';
import {
  getEventRequests,
  createEventRequest,
  cancelEventRequest,
  getAdditionalServices,
  getBranches,
} from '../../../shared/api/service.js';

export default function useEvents() {
  const [eventRequests, setEventRequests] = useState([]);
  const [additionalServices, setAdditionalServices] = useState([]);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [reqRes, svcRes, branchRes] = await Promise.all([
        getEventRequests(),
        getAdditionalServices(),
        getBranches(),
      ]);
      setEventRequests(reqRes.data.data || []);
      setAdditionalServices(svcRes.data.data || []);
      setBranches(branchRes.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar la información de eventos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const submitEventRequest = async (payload) => {
    setSubmitting(true);
    try {
      await createEventRequest(payload);
      await fetchAll();
      return { ok: true };
    } catch (err) {
      const errors = err.response?.data?.error;
      const message = Array.isArray(errors)
        ? errors.map((e) => e.message).join(' | ')
        : err.response?.data?.message || 'No se pudo enviar la solicitud.';
      return { ok: false, message };
    } finally {
      setSubmitting(false);
    }
  };

  const cancelRequest = async (id) => {
    try {
      await cancelEventRequest(id);
      await fetchAll();
      return { ok: true };
    } catch (err) {
      return { ok: false, message: err.response?.data?.message || 'No se pudo cancelar la solicitud.' };
    }
  };

  return { eventRequests, additionalServices, branches, loading, submitting, error, submitEventRequest, cancelRequest };
}
