import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Button from '../../../shared/components/common/Button.jsx';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import Input from '../../../shared/components/common/Input.jsx';
import { COLORS, FONT_SIZE, SPACING } from '../../../shared/constants/theme.js';
import { useBranchStore } from '../../../shared/store/branchStore.js';
import AdditionalServicesList from '../components/AdditionalServicesList.jsx';
import DateTimeField from '../components/DateTimeField.jsx';
import EventRequestCard from '../components/EventRequestCard.jsx';
import useEvents from '../hooks/useEvents.js';


export default function EventsScreen() {
  const { eventRequests, additionalServices, branches, loading, submitting, error, submitEventRequest, cancelRequest } = useEvents();
  const selectedBranch = useBranchStore((s) => s.selectedBranch);

  const [name, setName] = useState('');
  const [branchId, setBranchId] = useState(selectedBranch?._id || '');
  const [eventDate, setEventDate] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [numberOfPersons, setNumberOfPersons] = useState('10');
  const [notes, setNotes] = useState('');
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [formError, setFormError] = useState(null);
  const minEventDate = new Date();
  minEventDate.setMonth(minEventDate.getMonth() + 1);

  const toggleService = (id) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };


  const onSubmit = async () => {
    setFormError(null);

    if (!name.trim()) return setFormError('El nombre del evento es requerido');
    if (!branchId) return setFormError('Selecciona una sucursal');
    if (!eventDate) return setFormError('Selecciona la fecha del evento');
    if (!startTime) return setFormError('Selecciona la hora de inicio');
    if (!endTime) return setFormError('Selecciona la hora de fin');
    const startMinutes = startTime.getHours() * 60 + startTime.getMinutes();
    const endMinutes = endTime.getHours() * 60 + endTime.getMinutes();
    if (startMinutes >= endMinutes) return setFormError('La hora de fin debe ser mayor a la hora de inicio');
    if (!numberOfPersons.trim() || parseInt(numberOfPersons, 10) < 1) {
      return setFormError('Ingresa una cantidad de personas válida (mínimo 1)');
    }

    const pad2 = (n) => String(n).padStart(2, '0');
    const formattedDate = `${eventDate.getFullYear()}-${pad2(eventDate.getMonth() + 1)}-${pad2(eventDate.getDate())}`;
    const formattedStart = `${pad2(startTime.getHours())}:${pad2(startTime.getMinutes())}`;
    const formattedEnd = `${pad2(endTime.getHours())}:${pad2(endTime.getMinutes())}`;

    const payload = {
      branchId,
      name: name.trim(),
      eventDate: formattedDate,
      startTime: formattedStart,
      endTime: formattedEnd,
      numberOfPersons: parseInt(numberOfPersons, 10),
      notes: notes.trim() || undefined,
      additionalServices: selectedServiceIds.map((id) => ({ additionalServiceId: id })),
    };

    const result = await submitEventRequest(payload);
    if (result.ok) {
      Alert.alert('Solicitud enviada', 'Tu solicitud de evento ha sido registrada.');
      setName('');
      setEventDate(null);
      setStartTime(null);
      setEndTime(null);
      setNumberOfPersons('10');
      setNotes('');
      setSelectedServiceIds([]);
    } else {
      setFormError(result.message);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Feather name="calendar" size={24} color={COLORS.primary} />
        <Text style={styles.headerTitle}>Solicita tu evento</Text>
      </View>

      <Input label="Nombre del evento" placeholder="Ej: Cumpleaños de María" value={name} onChangeText={setName} />

      <Text style={styles.label}>Sucursal</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsContainer}>
        {branches.map((b) => (
          <TouchableOpacity
            key={b._id}
            style={[styles.chip, branchId === b._id && styles.chipActive]}
            onPress={() => setBranchId(b._id)}
          >
            <Text style={[styles.chipText, branchId === b._id && styles.chipTextActive]}>{b.name} (Zona {b.zone})</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <DateTimeField
        label="Fecha del evento"
        mode="date"
        value={eventDate}
        onChange={setEventDate}
        minimumDate={minEventDate}
      />

      <View style={styles.row}>
        <View style={styles.halfInput}>
          <DateTimeField label="Hora inicio" mode="time" value={startTime} onChange={setStartTime} />
        </View>
        <View style={styles.halfInput}>
          <DateTimeField label="Hora fin" mode="time" value={endTime} onChange={setEndTime} />
        </View>
      </View>

      <Input label="Personas" placeholder="10" value={numberOfPersons} onChangeText={setNumberOfPersons} keyboardType="numeric" />
      <Text style={styles.helper}>Las mesas se asignan automáticamente según la cantidad de personas.</Text>

      <Text style={styles.label}>Servicios adicionales</Text>
      <AdditionalServicesList services={additionalServices} selectedIds={selectedServiceIds} onToggle={toggleService} />

      <Input label="Notas (opcional)" placeholder="Detalles adicionales..." value={notes} onChangeText={setNotes} multiline maxLength={500} />

      {formError && <Text style={styles.error}>{formError}</Text>}
      {error && <Text style={styles.error}>{error}</Text>}

      <Button title="Solicitar evento" onPress={onSubmit} loading={submitting} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mis eventos</Text>
        {loading ? (
          <LoadingSpinner />
        ) : eventRequests.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="gift" size={48} color={COLORS.textLight} />
            <Text style={styles.emptyText}>Cuando solicites un evento, aparecerá aquí.</Text>
          </View>
        ) : (
          eventRequests.map((req) => (
            <EventRequestCard key={req._id} request={req} onCancel={cancelRequest} />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5efe4',
  },
  content: {
    padding: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  headerTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  label: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  chipsContainer: {
    marginBottom: SPACING.md,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.text,
  },
  chipTextActive: {
    color: '#fff',
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  halfInput: {
    flex: 1,
  },
  helper: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    marginTop: -SPACING.sm,
    marginBottom: SPACING.md,
  },
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  section: {
    marginTop: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  empty: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textLight,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
});

