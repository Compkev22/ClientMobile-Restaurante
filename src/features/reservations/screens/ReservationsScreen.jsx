import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import { formatDate } from '../../../shared/utils/formatters.js';
import useReservations from '../hooks/useReservations.js';
import CreateReservationModal from './CreateReservationModal.jsx';
import ReservationDetailModal from './ReservationDetailModal.jsx';

const STATUS_CONFIG = {
  Pendiente: { color: COLORS.warning, icon: 'clock' },
  Confirmada: { color: COLORS.success, icon: 'check-circle' },
  Cancelada: { color: COLORS.secondary, icon: 'slash' },
  Completada: { color: COLORS.textLight, icon: 'check' },
};

export default function ReservationsScreen() {
  const {
    branches,
    myReservations,
    loading,
    tables,
    loadingTables,
    submitting,
    fetchAvailability,
    clearTables,
    submitReservation,
    cancelReservation,
  } = useReservations();

  const [createVisible, setCreateVisible] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Feather name="bookmark" size={24} color={COLORS.primary} />
        <Text style={styles.headerTitle}>Mis reservas</Text>
      </View>

      <TouchableOpacity style={styles.createButton} onPress={() => setCreateVisible(true)}>
        <Feather name="plus" size={18} color="#fff" />
        <Text style={styles.createButtonText}>Nueva reservación</Text>
      </TouchableOpacity>

      {loading ? (
        <LoadingSpinner />
      ) : myReservations.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="calendar" size={48} color={COLORS.textLight} />
          <Text style={styles.emptyText}>Cuando reserves una mesa, aparecerá aquí.</Text>
        </View>
      ) : (
        myReservations.map((res) => {
          const status = STATUS_CONFIG[res.status] || STATUS_CONFIG.Pendiente;
          return (
            <TouchableOpacity key={res._id} style={styles.card} onPress={() => setSelectedReservation(res)}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{res.branchId?.name} — Mesa {res.tableId?.numberTable}</Text>
                <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
                  <Feather name={status.icon} size={12} color="#fff" />
                  <Text style={styles.statusText}>{res.status}</Text>
                </View>
              </View>
              <Text style={styles.cardInfo}>
                {formatDate(res.date)} · {res.time} · {res.numberOfPersons} personas
              </Text>
            </TouchableOpacity>
          );
        })
      )}

      <CreateReservationModal
        visible={createVisible}
        onClose={() => setCreateVisible(false)}
        branches={branches}
        tables={tables}
        loadingTables={loadingTables}
        submitting={submitting}
        fetchAvailability={fetchAvailability}
        clearTables={clearTables}
        submitReservation={submitReservation}
      />

      <ReservationDetailModal
        visible={!!selectedReservation}
        reservation={selectedReservation}
        onClose={() => setSelectedReservation(null)}
        onCancel={cancelReservation}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5efe4' },
  content: { padding: SPACING.lg },
  header: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.lg },
  headerTitle: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.text },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.lg,
  },
  createButtonText: { color: '#fff', fontWeight: 'bold', fontSize: FONT_SIZE.md },
  empty: { alignItems: 'center', marginTop: SPACING.lg },
  emptyText: { fontSize: FONT_SIZE.md, color: COLORS.textLight, marginTop: SPACING.md, textAlign: 'center' },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.xs },
  cardTitle: { fontSize: FONT_SIZE.md, fontWeight: 'bold', color: COLORS.text, flex: 1 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: FONT_SIZE.xs, fontWeight: '600', color: '#fff' },
  cardInfo: { fontSize: FONT_SIZE.sm, color: COLORS.textLight },
});
