import { useState, useEffect, useCallback } from 'react';
import { getMyReviews, getMyOrderRequests, createReview, updateReview, toggleReviewStatus } from '../../../shared/api/service.js';

const getOrderId = (value) => String(value?._id || value || '');

export function useReviews() {
  const [reviews, setReviews] = useState([]);
  const [orderRequests, setOrderRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [reviewsRes, ordersRes] = await Promise.all([getMyReviews(), getMyOrderRequests()]);
      setReviews(reviewsRes.data.data || []);
      setOrderRequests(ordersRes.data.data || []);
    } catch {}
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const reviewedOrderIds = new Set(
    reviews.filter((r) => !r.isDeleted).map((r) => getOrderId(r.order))
  );

  const pendingOrders = orderRequests.filter(
    (o) => o.orderStatus === 'Entregado' && !reviewedOrderIds.has(getOrderId(o.order))
  );

  const submitCreate = async (orderRequestId, rating, comment) => {
    await createReview({ orderRequestId, rating, comment });
    await loadData();
  };

  const submitEdit = async (id, rating, comment) => {
    await updateReview(id, { rating, comment });
    await loadData();
  };

  const toggle = async (id) => {
    await toggleReviewStatus(id);
    await loadData();
  };

  return { reviews, pendingOrders, loading, submitCreate, submitEdit, toggle, refetch: loadData };
}
