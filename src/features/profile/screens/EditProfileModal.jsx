import { Feather } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../../shared/components/common/Button.jsx';
import Input from '../../../shared/components/common/Input.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import { useAuthStore } from '../../../shared/store/authStore.js';
import useProfile from '../hooks/useProfile.js';

export default function EditProfileModal({ visible, onClose, profile, onSaved }) {
  const [form, setForm] = useState({ UserName: '', UserSurname: '', phone: '' });
  const { updateProfile, loading, error } = useProfile();
  const updateAuthUser = useAuthStore((s) => s.updateUser);

  useEffect(() => {
    if (profile) {
      setForm({
        UserName: profile.UserName || '',
        UserSurname: profile.UserSurname || '',
        phone: profile.phone || '',
      });
    }
  }, [profile]);

  const update = (key) => (val) => setForm((prev) => ({ ...prev, [key]: val }));

  const onSubmit = async () => {
    if (!form.UserName.trim() || !form.UserSurname.trim()) {
      Alert.alert('Campos requeridos', 'Nombre y apellido son obligatorios');
      return;
    }
    try {
           const { data: updatedProfile } = await updateProfile(profile.uid, form);
      updateAuthUser({
        name: updatedProfile.UserName,
        surname: updatedProfile.UserSurname,
        phone: updatedProfile.phone,
      });
      Alert.alert('Perfil actualizado', 'Tu perfil se ha actualizado correctamente');
      onSaved?.();
      onClose();
    } catch {
      // error handled in hook
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.modal}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.card}>
              <Feather name="edit-2" size={24} color={COLORS.primary} style={styles.titleIcon} />
              <Text style={styles.title}>Editar perfil</Text>

              <Input label="Nombre" placeholder="Tu nombre" value={form.UserName} onChangeText={update('UserName')} />
              <Input label="Apellido" placeholder="Tu apellido" value={form.UserSurname} onChangeText={update('UserSurname')} />
              <Input label="Teléfono" placeholder="12345678" value={form.phone} onChangeText={update('phone')} keyboardType="numeric" maxLength={8} />

              {error && <Text style={styles.error}>{error}</Text>}

              <Button title="Guardar cambios" onPress={onSubmit} loading={loading} />
              <Button title="Cancelar" variant="secondary" onPress={onClose} style={{ marginTop: SPACING.sm }} />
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
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
});
