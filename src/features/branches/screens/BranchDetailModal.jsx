import { Feather } from '@expo/vector-icons';
import { Image, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../../shared/components/common/Button.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import { useBranchStore } from '../../../shared/store/branchStore.js';

export default function BranchDetailModal({ visible, onClose, branch }) {
  const setSelectedBranch = useBranchStore((s) => s.setSelectedBranch);

  if (!branch) return null;

  const rawUrl = branch.Photos?.[0]?.ImageURL || branch.Photos?.[0]?.ImgaeURL;
  const imageUrl = rawUrl?.startsWith('http') ? rawUrl : null;

  const onSelect = () => {
    setSelectedBranch(branch);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.modal}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.card}>
              {imageUrl ? (
                <Image source={{ uri: imageUrl }} style={styles.photo} resizeMode="cover" />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Feather name="image" size={36} color={COLORS.textLight} />
                </View>
              )}              
              <Text style={styles.title}>{branch.name}</Text>

              <View style={styles.field}>
                <View style={styles.labelRow}>
                  <Feather name="map-pin" size={14} color={COLORS.accent} />
                  <Text style={styles.label}>Dirección</Text>
                </View>
                <Text style={styles.value}>{branch.address}</Text>
                <Text style={styles.subvalue}>Zona {branch.zone} — {branch.city}</Text>
              </View>

              <View style={styles.field}>
                <View style={styles.labelRow}>
                  <Feather name="phone" size={14} color={COLORS.accent} />
                  <Text style={styles.label}>Teléfono</Text>
                </View>
                <Text style={styles.value}>{branch.phone}</Text>
              </View>

              <View style={styles.field}>
                <View style={styles.labelRow}>
                  <Feather name="clock" size={14} color={COLORS.accent} />
                  <Text style={styles.label}>Horario</Text>
                </View>
                <Text style={styles.value}>{branch.OpenedAt} — {branch.ClosedAt}</Text>
              </View>

              <View style={styles.field}>
                <View style={styles.labelRow}>
                  <Feather name="tag" size={14} color={COLORS.accent} />
                  <Text style={styles.label}>Categoría</Text>
                </View>
                <Text style={styles.value}>{branch.Category}</Text>
              </View>

              {branch.hasDriveThru && (
                <View style={styles.badge}>
                  <Feather name="truck" size={16} color={COLORS.primary} />
                  <Text style={styles.badgeText}>Drive-Thru disponible</Text>
                </View>
              )}

              <Button title="Seleccionar esta sucursal" onPress={onSelect} />
              <Button title="Cerrar" variant="secondary" onPress={onClose} style={{ marginTop: SPACING.sm }} />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  photo: {
    width: '100%',
    height: 160,
    borderRadius: 16,
    marginBottom: SPACING.md,
  },
  photoPlaceholder: {
    width: '100%',
    height: 160,
   borderRadius: 16,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.background,
   alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modal: {
    maxHeight: '85%',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.xl,
    ...SHADOWS.md,
  },
  titleIcon: {
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  field: {
    marginBottom: SPACING.md,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  label: {
    fontSize: FONT_SIZE.xs,
    fontWeight: 'bold',
    color: COLORS.accent,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  value: {
    fontSize: FONT_SIZE.md,
    color: COLORS.text,
  },
  subvalue: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
    marginTop: 2,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: '#fdecef',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 12,
    marginBottom: SPACING.lg,
  },
  badgeText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.primary,
  },
});
