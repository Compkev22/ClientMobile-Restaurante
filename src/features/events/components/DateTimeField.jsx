import { Feather } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Button from '../../../shared/components/common/Button.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';

export default function DateTimeField({ label, value, onChange, mode = 'date', minimumDate, placeholder = 'Seleccionar' }) {
  const [show, setShow] = useState(false);

  const displayText = () => {
    if (!value) return placeholder;
    if (mode === 'date') {
      return value.toLocaleDateString('es-GT', { year: 'numeric', month: 'short', day: 'numeric' });
    }
    return value.toLocaleTimeString('es-GT', { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const handleAndroidChange = (event, selected) => {
    setShow(false);
    if (event.type === 'set' && selected) onChange(selected);
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TouchableOpacity style={styles.field} onPress={() => setShow(true)}>
        <Text style={[styles.value, !value && styles.placeholder]}>{displayText()}</Text>
        <Feather name={mode === 'date' ? 'calendar' : 'clock'} size={18} color={COLORS.textLight} />
      </TouchableOpacity>

      {show && Platform.OS === 'android' && (
        <DateTimePicker
          value={value || minimumDate || new Date()}
          mode={mode}
          is24Hour
          display="default"
          minimumDate={minimumDate}
          onChange={handleAndroidChange}
        />
      )}

      {Platform.OS === 'ios' && (
        <Modal transparent animationType="slide" visible={show}>
          <View style={styles.overlay}>
            <View style={styles.card}>
              <DateTimePicker
                value={value || minimumDate || new Date()}
                mode={mode}
                is24Hour
                display="spinner"
                minimumDate={minimumDate}
                onChange={(event, selected) => selected && onChange(selected)}
              />
              <Button title="Listo" onPress={() => setShow(false)} />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  label: { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.xs },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
    backgroundColor: COLORS.surface,
  },
  value: { fontSize: FONT_SIZE.md, color: COLORS.text },
  placeholder: { color: COLORS.textLight },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  card: { backgroundColor: COLORS.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: SPACING.lg, ...SHADOWS.md },
});