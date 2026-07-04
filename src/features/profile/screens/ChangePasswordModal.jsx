import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import Button from '../../../shared/components/common/Button.jsx';
import useProfile from '../hooks/useProfile.js';

export default function ChangePasswordModal({ visible, onClose }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { changePassword, loading, error } = useProfile();

  const onSubmit = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Campos requeridos', 'Completa todos los campos');
      return;
    }
    if (newPassword.length < 8) {
      Alert.alert('Contraseña débil', 'La nueva contraseña debe tener al menos 8 caracteres');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Contraseñas no coinciden', 'La confirmación debe ser igual a la nueva contraseña');
      return;
    }
    try {
      await changePassword(currentPassword, newPassword);
      Alert.alert('Contraseña actualizada', 'Tu contraseña ha sido cambiada correctamente');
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
              <Feather name="lock" size={24} color={COLORS.primary} style={styles.titleIcon} />
              <Text style={styles.title}>Cambiar contraseña</Text>

              <Input
                label="Contraseña actual"
                placeholder="••••••••"
                value={currentPassword}
                onChangeText={setCurrentPassword}
                secureTextEntry
              />
              <Input
                label="Nueva contraseña"
                placeholder="Mínimo 8 caracteres"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry
              />
              <Input
                label="Confirmar contraseña"
                placeholder="Repite la nueva contraseña"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
              />

              {error && <Text style={styles.error}>{error}</Text>}

              <Button title="Cambiar contraseña" onPress={onSubmit} loading={loading} />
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
