import client from './client.js';

// ===== USERS / PROFILE =====
export const getMyProfile = () => client.get('/users/profile');
export const updateMyProfile = (id, updates) => client.put(`/users/${id}`, updates);
export const deleteMyProfile = () => client.delete('/users/me');

// ===== BRANCHES =====
export const getBranches = (params) => client.get('/branches', { params });

// ===== MENU (PRODUCTS) =====
export const getProducts = ({ categoria, branchId } = {}) =>
  client.get('/products', {
    params: {
      page: 1,
      limit: 50,
      categoria: categoria && categoria !== 'TODAS' ? categoria : undefined,
      branchId,
    },
  });

// ===== COMBOS =====
export const getCombos = ({ branchId } = {}) =>
  client.get('/combos', { params: { page: 1, limit: 50, branchId } });

export const getComboById = (id) => client.get(`/combos/${id}`);

// ===== COUPONS =====
export const getCoupons = () => client.get('/coupons');
export const getCouponByCode = (code) => client.get(`/coupons/code/${code}`);

// ===== ADDITIONAL SERVICES =====
export const getAdditionalServices = () => client.get('/AS', { params: { limit: 50 } });

// ===== EVENTS (solicitudes) =====
export const getEventRequests = () => client.get('/event-requests');
export const createEventRequest = (data) => client.post('/event-requests', data);
export const cancelEventRequest = (id) => client.delete(`/event-requests/${id}`);

// ===== RESERVATIONS =====
export const getReservations = () => client.get('/reservations');
export const getTableAvailability = (branchId, date, time) =>
  client.get('/reservations/availability', { params: { branchId, date, time } });
export const createReservation = (data) => client.post('/reservations', data);
export const cancelReservation = (id) => client.delete(`/reservations/${id}`);

// ===== ORDERS (pedidos) =====
export const createOrderRequest = (data) => client.post('/orderRequests', data);
export const getMyOrderRequests = () => client.get('/orderRequests/mine');
export const cancelOrderRequest = (id) => client.put(`/orderRequests/cancel/${id}`);
export const getOrderById = (id) => client.get(`/orders/${id}`);
export const sendInvoice = (orderId, email) => client.post(`/billings/send-invoice/${orderId}`, { email });

// ===== REVIEWS =====
export const createReview = (data) => client.post('/reviews', data);
export const getMyReviews = () => client.get('/reviews/mine');
export const updateReview = (id, data) => client.put(`/reviews/${id}`, data);
export const toggleReviewStatus = (id) => client.patch(`/reviews/${id}/status`);

// ===== HOME (menú destacado) =====
export const getMenu = (branchId) => client.get(`/menu${branchId ? `?branchId=${branchId}` : ''}`);
