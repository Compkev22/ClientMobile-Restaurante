import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import { formatDate } from '../../../shared/utils/formatters.js';

const STATUS_CONFIG = {
  Pendiente: { color: COLORS.warning, icon: 'clock' },
  Aceptada: { color: COLORS.success, icon: 'check-circle' },
  Rechazada: { color: COLORS.error, icon: 'x-circle' },
  Cancelada: { color: COLORS.secondary, icon: 'slash' },
};

export default function EventRequestCard({ request, onCancel }) {
  const status = STATUS_CONFIG[request.status] || STATUS_CONFIG.Pendiente;

  const onConfirmCancel = () => {
    Alert.alert('Cancelar solicitud', '¿Estás seguro de que quieres cancelar esta solicitud?', [
      { text: 'No', style: 'cancel' },
      { text: 'Sí, cancelar', style: 'destructive', onPress: () => onCancel(request._id) },
    ]);
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={1}>{request.name}</Text>
        <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
          <Feather name={status.icon} size={12} color="#fff" />
          <Text style={styles.statusText}>{request.status}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <Feather name="calendar" size={14} color={COLORS.accent} />
        <Text style={styles.info}>{formatDate(request.eventDate)}</Text>
      </View>

      <View style={styles.row}>
        <Feather name="clock" size={14} color={COLORS.accent} />
        <Text style={styles.info}>{request.startTime} — {request.endTime}</Text>
      </View>

      <View style={styles.row}>
        <Feather name="users" size={14} color={COLORS.accent} />
        <Text style={styles.info}>{request.numberOfPersons} personas</Text>
      </View>

      {request.branchId && (
        <View style={styles.row}>
          <Feather name="map-pin" size={14} color={COLORS.accent} />
          <Text style={styles.info}>{request.branchId.name} — Zona {request.branchId.zone}</Text>
        </View>
      )}

      {request.additionalServices && request.additionalServices.length > 0 && (
        <View style={styles.row}>
          <Feather name="plus-circle" size={14} color={COLORS.accent} />
          <Text style={styles.info}>{request.additionalServices.length} servicio(s) adicional(es)</Text>
        </View>
      )}

      {request.status === 'Rechazada' && request.rejectionReason && (
        <View style={styles.reasonBox}>
          <Feather name="message-square" size={14} color={COLORS.error} />
          <Text style={styles.reasonText}>{request.rejectionReason}</Text>
        </View>
      )}

      {request.status === 'Pendiente' && (
        <TouchableOpacity style={styles.cancelButton} onPress={onConfirmCancel}>
          <Feather name="x" size={14} color={COLORS.error} />
          <Text style={styles.cancelText}>Cancelar solicitud</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  name: {
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: '#fff',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  info: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
  },
  reasonBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.xs,
    backgroundColor: '#fef2f2',
    borderRadius: 10,
    padding: SPACING.sm,
    marginTop: SPACING.xs,
  },
  reasonText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.error,
    flex: 1,
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: SPACING.sm,
    alignSelf: 'flex-start',
  },
  cancelText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    fontWeight: '500',
  },
});
