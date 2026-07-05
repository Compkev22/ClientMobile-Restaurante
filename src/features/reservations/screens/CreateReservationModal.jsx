import { Feather } from '@expo/vector-icons';
import { useEffect, useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Button from '../../../shared/components/common/Button.jsx';
import Input from '../../../shared/components/common/Input.jsx';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import DateTimeField from '../../events/components/DateTimeField.jsx';
import { buildTimeSlots } from '../utils/buildTimeSlots.js';

export default function CreateReservationModal({
  visible,
  onClose,
  branches,
  tables,
  loadingTables,
  submitting,
  fetchAvailability,
  clearTables,
  submitReservation,
}) {
  const [branchId, setBranchId] = useState('');
  const [date, setDate] = useState(null);
  const [time, setTime] = useState('');
  const [numberOfPersons, setNumberOfPersons] = useState('2');
  const [notes, setNotes] = useState('');
  const [selectedTableId, setSelectedTableId] = useState('');

  const selectedBranch = useMemo(() => branches.find((b) => b._id === branchId), [branches, branchId]);
  const timeSlots = useMemo(() => buildTimeSlots(selectedBranch?.OpenedAt, selectedBranch?.ClosedAt), [selectedBranch]);

  const pad2 = (n) => String(n).padStart(2, '0');
  const dateStr = date ? `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}` : null;

  const resetForm = () => {
    setBranchId('');
    setDate(null);
    setTime('');
    setNumberOfPersons('2');
    setNotes('');
    setSelectedTableId('');
    clearTables();
  };

  useEffect(() => {
    if (!visible) resetForm();
  }, [visible]);

  useEffect(() => {
    setTime('');
    setSelectedTableId('');
    clearTables();
  }, [branchId]);

  useEffect(() => {
    setSelectedTableId('');
    fetchAvailability(branchId, dateStr, time);
  }, [branchId, dateStr, time]);

  const handleSelectTable = (table) => {
    if (table.isOccupied) return;
    if (table.capacity < Number(numberOfPersons)) {
      Alert.alert('Mesa muy pequeña', `Esa mesa solo tiene capacidad para ${table.capacity} personas.`);
      return;
    }
    setSelectedTableId(table._id);
  };

  const handleSubmit = async () => {
    if (!branchId || !dateStr || !time || !selectedTableId) {
      Alert.alert('Faltan datos', 'Completa sucursal, fecha, hora y selecciona una mesa.');
      return;
    }
    const result = await submitReservation({
      branchId,
      tableId: selectedTableId,
      date: dateStr,
      time,
      numberOfPersons: Number(numberOfPersons),
      notes: notes.trim() || undefined,
    });
    if (result.ok) {
      Alert.alert('Reservación creada', result.message || 'Tu reservación fue registrada.');
      onClose();
    } else {
      Alert.alert('No se pudo reservar', result.message);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.modal}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.card}>
              <Feather name="bookmark" size={24} color={COLORS.primary} style={styles.titleIcon} />
              <Text style={styles.title}>Nueva reservación</Text>

              <Text style={styles.label}>Sucursal</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsContainer}>
                {branches.map((b) => (
                  <TouchableOpacity
                    key={b._id}
                    style={[styles.chip, branchId === b._id && styles.chipActive]}
                    onPress={() => setBranchId(b._id)}
                  >
                    <Text style={[styles.chipText, branchId === b._id && styles.chipTextActive]}>
                      {b.name} (Zona {b.zone})
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <DateTimeField label="Fecha" mode="date" value={date} onChange={setDate} minimumDate={new Date()} />

              {branchId && !selectedBranch?.OpenedAt && (
                <Text style={styles.helper}>Esta sucursal no tiene horario configurado.</Text>
              )}

              {branchId && date && (
                <>
                  <Text style={styles.label}>Hora ({selectedBranch?.OpenedAt} - {selectedBranch?.ClosedAt})</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsContainer}>
                    {timeSlots.map((slot) => (
                      <TouchableOpacity
                        key={slot}
                        style={[styles.chip, time === slot && styles.chipActive]}
                        onPress={() => setTime(slot)}
                      >
                        <Text style={[styles.chipText, time === slot && styles.chipTextActive]}>{slot}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </>
              )}

              <Input label="Personas" placeholder="2" value={numberOfPersons} onChangeText={setNumberOfPersons} keyboardType="numeric" />

              {branchId && dateStr && time && (
                <View style={styles.tablesSection}>
                  <Text style={styles.label}>Selecciona una mesa</Text>
                  {loadingTables ? (
                    <LoadingSpinner />
                  ) : tables.length === 0 ? (
                    <Text style={styles.helper}>No hay mesas registradas en esta sucursal.</Text>
                  ) : (
                    <View style={styles.tablesGrid}>
                      {tables.map((table) => {
                        const isSelected = table._id === selectedTableId;
                        const isTooSmall = table.capacity < Number(numberOfPersons);
                        const isDisabled = table.isOccupied || isTooSmall;
                        return (
                          <TouchableOpacity
                            key={table._id}
                            style={[styles.tableItem, isSelected && styles.tableItemSelected, isDisabled && styles.tableItemDisabled]}
                            onPress={() => handleSelectTable(table)}
                            disabled={isDisabled}
                          >
                            <Text style={[styles.tableNumber, isSelected && styles.tableTextSelected]}>Mesa {table.numberTable}</Text>
                            <Text style={[styles.tableCapacity, isSelected && styles.tableTextSelected]}>{table.capacity} personas</Text>
                            <Text style={[styles.tableStatus, isSelected && styles.tableTextSelected]}>
                              {table.isOccupied ? 'Ocupada' : isTooSmall ? 'Muy pequeña' : 'Disponible'}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  )}
                </View>
              )}

              <Input label="Notas (opcional)" placeholder="Ej. Silla para bebé, celebración..." value={notes} onChangeText={setNotes} multiline maxLength={250} />

              <Button title="Confirmar reserva" onPress={handleSubmit} loading={submitting} disabled={!selectedTableId} />
              <Button title="Cancelar" variant="secondary" onPress={onClose} style={{ marginTop: SPACING.sm }} />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: SPACING.lg },
  modal: { maxHeight: '90%' },
  card: { backgroundColor: COLORS.surface, borderRadius: 24, padding: SPACING.xl, ...SHADOWS.md },
  titleIcon: { textAlign: 'center', marginBottom: SPACING.sm },
  title: { fontSize: FONT_SIZE.lg, fontWeight: 'bold', color: COLORS.text, textAlign: 'center', marginBottom: SPACING.md },
  label: { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.sm, marginTop: SPACING.sm },
  helper: { fontSize: FONT_SIZE.xs, color: COLORS.textLight, marginBottom: SPACING.sm },
  chipsContainer: { marginBottom: SPACING.sm },
  chip: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: 20, backgroundColor: '#f5efe4', marginRight: SPACING.sm, borderWidth: 1, borderColor: COLORS.border },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: FONT_SIZE.sm, color: COLORS.text },
  chipTextActive: { color: '#fff' },
  tablesSection: { marginTop: SPACING.sm, marginBottom: SPACING.sm },
  tablesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  tableItem: { width: '47%', borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 12, padding: SPACING.sm, alignItems: 'center', backgroundColor: '#fff' },
  tableItemSelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  tableItemDisabled: { opacity: 0.5 },
  tableNumber: { fontWeight: 'bold', fontSize: FONT_SIZE.sm, color: COLORS.text },
  tableCapacity: { fontSize: FONT_SIZE.xs, color: COLORS.textLight, marginTop: 2 },
  tableStatus: { fontSize: FONT_SIZE.xs, fontWeight: '600', color: COLORS.textLight, marginTop: 2, textTransform: 'uppercase' },
  tableTextSelected: { color: '#fff' },
});
