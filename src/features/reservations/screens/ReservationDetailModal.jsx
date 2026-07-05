import { Feather } from '@expo/vector-icons';
import { Alert, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import { formatDate } from '../../../shared/utils/formatters.js';

export default function ReservationDetailModal({ visible, reservation, onClose, onCancel }) {
  if (!reservation) return null;

  const onConfirmCancel = () => {
    Alert.alert('Cancelar reservación', '¿Estás seguro de que quieres cancelar esta reservación?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Sí, cancelar',
        style: 'destructive',
        onPress: async () => {
          const result = await onCancel(reservation._id);
          if (result.ok) {
            onClose();
          } else {
            Alert.alert('No se pudo cancelar', result.message);
          }
        },
      },
    ]);
  };

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Feather name="x" size={20} color={COLORS.textLight} />
          </TouchableOpacity>

          <Feather name="bookmark" size={24} color={COLORS.primary} style={styles.titleIcon} />
          <Text style={styles.title}>{reservation.branchId?.name}</Text>
          <Text style={styles.subtitle}>Mesa {reservation.tableId?.numberTable} · Zona {reservation.branchId?.zone}</Text>

          <View style={styles.row}>
            <Feather name="calendar" size={14} color={COLORS.accent} />
            <Text style={styles.info}>{formatDate(reservation.date)}</Text>
          </View>
          <View style={styles.row}>
            <Feather name="clock" size={14} color={COLORS.accent} />
            <Text style={styles.info}>{reservation.time}</Text>
          </View>
          <View style={styles.row}>
            <Feather name="users" size={14} color={COLORS.accent} />
            <Text style={styles.info}>{reservation.numberOfPersons} personas</Text>
          </View>
          {reservation.notes && <Text style={styles.notes}>"{reservation.notes}"</Text>}

          <Text style={styles.status}>Estado: {reservation.status}</Text>

          {reservation.status === 'Pendiente' && (
            <TouchableOpacity style={styles.cancelButton} onPress={onConfirmCancel}>
              <Feather name="x-circle" size={16} color={COLORS.error} />
              <Text style={styles.cancelText}>Cancelar reservación</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: SPACING.lg },
  card: { backgroundColor: COLORS.surface, borderRadius: 24, padding: SPACING.xl, ...SHADOWS.md },
  closeButton: { position: 'absolute', top: SPACING.md, right: SPACING.md, zIndex: 1 },
  titleIcon: { textAlign: 'center', marginBottom: SPACING.sm },
  title: { fontSize: FONT_SIZE.lg, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  subtitle: { fontSize: FONT_SIZE.sm, color: COLORS.textLight, textAlign: 'center', marginBottom: SPACING.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs, marginBottom: SPACING.xs },
  info: { fontSize: FONT_SIZE.sm, color: COLORS.text },
  notes: { fontSize: FONT_SIZE.sm, color: COLORS.textLight, fontStyle: 'italic', marginTop: SPACING.xs },
  status: { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.text, marginTop: SPACING.md },
  cancelButton: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: SPACING.md, alignSelf: 'center' },
  cancelText: { fontSize: FONT_SIZE.sm, color: COLORS.error, fontWeight: '500' },
});
