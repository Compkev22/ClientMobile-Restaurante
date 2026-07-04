import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Button from '../../../shared/components/common/Button.jsx';
import Input from '../../../shared/components/common/Input.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import useProfile from '../hooks/useProfile.js';

export default function AddressesModal({ visible, onClose, profile, onSaved }) {
  const [view, setView] = useState('list');
  const [editIndex, setEditIndex] = useState(null);
  const [form, setForm] = useState({ label: '', address: '', isDefault: false });
  const { updateProfile, loading, error } = useProfile();

  const addresses = profile?.addresses || [];

  useEffect(() => {
    if (visible) {
      setView('list');
      setEditIndex(null);
      setForm({ label: '', address: '', isDefault: false });
    }
  }, [visible]);

  const update = (key) => (val) => setForm((prev) => ({ ...prev, [key]: val }));

  const startAdd = () => {
    if (addresses.length >= 2) {
      Alert.alert('Límite alcanzado', 'Solo puedes guardar hasta 2 direcciones favoritas');
      return;
    }
    setForm({ label: '', address: '', isDefault: addresses.length === 0 });
    setEditIndex(null);
    setView('form');
  };

  const startEdit = (index) => {
    const addr = addresses[index];
    setForm({ label: addr.label, address: addr.address, isDefault: addr.isDefault });
    setEditIndex(index);
    setView('form');
  };

  const onDelete = (index) => {
    Alert.alert('Eliminar dirección', '¿Estás seguro de que quieres eliminar esta dirección?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          const wasDefault = addresses[index].isDefault;
          const newAddresses = addresses.filter((_, i) => i !== index);
          if (wasDefault && newAddresses.length > 0) {
            newAddresses[0].isDefault = true;
          }
          try {
            await updateProfile(profile.uid, { addresses: newAddresses.length > 0 ? newAddresses : null }); onSaved?.();
          } catch { }
        },
      },
    ]);
  };

  const onSave = async () => {
    if (!form.label.trim() || !form.address.trim()) {
      Alert.alert('Campos requeridos', 'Completa nombre y dirección');
      return;
    }
    if (form.label.length > 30) {
      Alert.alert('Nombre muy largo', 'El nombre no puede tener más de 30 caracteres');
      return;
    }
    if (form.address.length > 200) {
      Alert.alert('Dirección muy larga', 'La dirección no puede tener más de 200 caracteres');
      return;
    }

    let newAddresses = [...addresses];
    const newAddr = { label: form.label.trim(), address: form.address.trim(), isDefault: form.isDefault };

    if (editIndex !== null) {
      newAddresses[editIndex] = newAddr;
    } else {
      newAddresses.push(newAddr);
    }

    if (newAddr.isDefault) {
      newAddresses = newAddresses.map((a, i) =>
        editIndex !== null ? (i === editIndex ? a : { ...a, isDefault: false }) : { ...a, isDefault: a === newAddr ? true : false }
      );
    }

    try {
      await updateProfile(profile.uid, { addresses: newAddresses }); Alert.alert('Direcciones actualizadas');
      onSaved?.();
      onClose();
    } catch { }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.modal}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.card}>
              <View style={styles.titleRow}>
                <Feather name="map-pin" size={24} color={COLORS.primary} />
                <Text style={styles.title}>Direcciones favoritas</Text>
              </View>

              {view === 'list' ? (
                <>
                  {addresses.length === 0 ? (
                    <Text style={styles.empty}>No tienes direcciones guardadas</Text>
                  ) : (
                    addresses.map((addr, i) => (
                      <View key={i} style={styles.addressItem}>
                        <View style={styles.addressInfo}>
                          <View style={styles.addressLabelRow}>
                            <Feather name="map-pin" size={14} color={COLORS.accent} />
                            <Text style={styles.addressLabel}>{addr.label}</Text>
                            {addr.isDefault && (
                              <View style={styles.badge}>
                                <Feather name="star" size={12} color={COLORS.primary} />
                                <Text style={styles.badgeText}>Principal</Text>
                              </View>
                            )}
                          </View>
                          <Text style={styles.addressText}>{addr.address}</Text>
                        </View>
                        <View style={styles.addressActions}>
                          <Button title="Editar" onPress={() => startEdit(i)} style={styles.smallButton} />
                          <Button title="Eliminar" variant="secondary" onPress={() => onDelete(i)} style={styles.smallButton} />
                        </View>
                      </View>
                    ))
                  )}

                  <Button
                    title={addresses.length >= 2 ? 'Límite alcanzado (2/2)' : 'Agregar dirección'}
                    onPress={startAdd}
                    disabled={addresses.length >= 2}
                    style={{ marginTop: SPACING.md }}
                  />
                </>
              ) : (
                <>
                  <Input label="Nombre" placeholder="Ej: Casa, Oficina" value={form.label} onChangeText={update('label')} maxLength={30} />
                  <Input label="Dirección" placeholder="Dirección completa" value={form.address} onChangeText={update('address')} maxLength={200} />

                  <View style={styles.switchRow}>
                    <View style={styles.switchLabelRow}>
                      <Feather name="star" size={16} color={COLORS.primary} />
                      <Text style={styles.switchLabel}>Dirección principal</Text>
                    </View>
                    <Switch
                      value={form.isDefault}
                      onValueChange={(val) => update('isDefault')(val)}
                      trackColor={{ false: COLORS.border, true: COLORS.primary }}
                    />
                  </View>

                  {error && <Text style={styles.error}>{error}</Text>}

                  <Button title="Guardar dirección" onPress={onSave} loading={loading} />
                  <Button title="Cancelar" variant="secondary" onPress={() => setView('list')} style={{ marginTop: SPACING.sm }} />
                </>
              )}

              <Button title="Cerrar" variant="secondary" onPress={onClose} style={{ marginTop: SPACING.md }} />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modal: {
    maxHeight: '80%',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.xl,
    ...SHADOWS.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  empty: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  addressItem: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  addressInfo: {
    marginBottom: SPACING.sm,
  },
  addressLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  addressLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginLeft: SPACING.sm,
  },
  badgeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  addressText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
    marginLeft: 20,
  },
  addressActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  smallButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  switchLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  switchLabel: {
    fontSize: FONT_SIZE.md,
    color: COLORS.text,
  },
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
});
