import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import { formatDate } from '../../../shared/utils/formatters.js';
import { useReviews } from '../hooks/useReviews.js';
import ReviewCard from '../components/ReviewCard.jsx';
import WriteReviewModal from '../components/WriteReviewModal.jsx';

export default function ReviewsScreen({ navigation }) {
  const { reviews, pendingOrders, loading, submitCreate, submitEdit, toggle } = useReviews();
  const [tab, setTab] = useState('reviews');
  const [writeVisible, setWriteVisible] = useState(false);
  const [writeMode, setWriteMode] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedReview, setSelectedReview] = useState(null);

  const openCreate = (order) => {
    setSelectedOrder(order);
    setSelectedReview(null);
    setWriteMode('create');
    setWriteVisible(true);
  };

  const openEdit = (review) => {
    setSelectedOrder(null);
    setSelectedReview(review);
    setWriteMode('edit');
    setWriteVisible(true);
  };

  const onToggle = (id) => {
    Alert.alert('Confirmar', '¿Estás seguro?', [
      { text: 'No', style: 'cancel' },
      { text: 'Sí', onPress: () => toggle(id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tab === 'reviews' && styles.tabActive]}
          onPress={() => setTab('reviews')}
        >
          <Text style={[styles.tabText, tab === 'reviews' && styles.tabTextActive]}>Mis Reseñas</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, tab === 'pending' && styles.tabActive]}
          onPress={() => setTab('pending')}
        >
          <Text style={[styles.tabText, tab === 'pending' && styles.tabTextActive]}>
            Pendientes ({pendingOrders.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {loading ? (
          <LoadingSpinner />
        ) : tab === 'reviews' ? (
          reviews.length === 0 ? (
            <View style={styles.empty}>
              <Feather name="star" size={48} color={COLORS.textLight} />
              <Text style={styles.emptyText}>Aún no tienes reseñas</Text>
            </View>
          ) : (
            reviews.map((r) => (
              <ReviewCard key={r._id} review={r} onEdit={openEdit} onToggle={onToggle} />
            ))
          )
        ) : pendingOrders.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="package" size={48} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No tienes pedidos pendientes de reseñar</Text>
          </View>
        ) : (
          pendingOrders.map((order) => (
            <View key={order._id} style={styles.pendingCard}>
              <TouchableOpacity
                style={styles.pendingInfo}
                onPress={() => navigation.navigate('OrderDetail', { orderRequest: order })}
                activeOpacity={0.7}
              >
                <Text style={styles.pendingBranch}>{order.branch?.name || 'Sucursal'}</Text>
                <Text style={styles.pendingDate}>{formatDate(order.createdAt)} · {order.orderType}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.reviewButton} onPress={() => openCreate(order)}>
                <Feather name="star" size={14} color="#fff" />
                <Text style={styles.reviewButtonText}>Dejar reseña</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>

      <WriteReviewModal
        visible={writeVisible}
        onClose={() => setWriteVisible(false)}
        orderRequest={selectedOrder}
        review={selectedReview}
        onCreate={submitCreate}
        onEdit={submitEdit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5efe4',
  },
  tabs: {
    flexDirection: 'row',
    padding: SPACING.lg,
    paddingBottom: 0,
    gap: SPACING.sm,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tabActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  tabTextActive: {
    color: '#fff',
  },
  content: {
    padding: SPACING.lg,
  },
  empty: {
    alignItems: 'center',
    marginTop: SPACING.xxl,
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textLight,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
  pendingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  pendingInfo: {
    flex: 1,
  },
  pendingBranch: {
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  pendingDate: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
  },
  reviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 12,
  },
  reviewButtonText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: '#fff',
  },
});
