import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import Button from '../../../shared/components/common/Button.jsx';
import useProfile from '../hooks/useProfile.js';
import { useAuthStore } from '../../../shared/store/authStore.js';

export default function DeleteAccountModal({ visible, onClose }) {
  const [password, setPassword] = useState('');
  const { deleteAccount, loading, error } = useProfile();
  const logout = useAuthStore((s) => s.logout);

  const onSubmit = async () => {
    if (!password) {
      Alert.alert('Campo requerido', 'Ingresa tu contraseña para confirmar');
      return;
    }
    Alert.alert(
      'Eliminar cuenta',
      'Esta acción es irreversible. Se eliminarán todos tus datos. ¿Estás seguro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteAccount(password);
              Alert.alert('Cuenta eliminada', 'Tu cuenta ha sido desactivada');
              logout();
            } catch {
              // error handled in hook
            }
          },
        },
      ]
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.modal}>
          <View style={styles.card}>
            <Feather name="alert-triangle" size={32} color={COLORS.error} style={styles.titleIcon} />
            <Text style={styles.title}>Eliminar cuenta</Text>
            <Text style={styles.warning}>
              Esta acción es irreversible. Se eliminarán tus datos, direcciones y historial.
            </Text>

            <Input
              label="Confirma tu contraseña"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            {error && <Text style={styles.error}>{error}</Text>}

            <Button title="Eliminar cuenta" onPress={onSubmit} loading={loading} style={styles.dangerButton} />
            <Button title="Cancelar" variant="secondary" onPress={onClose} style={{ marginTop: SPACING.sm }} />
          </View>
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
    color: COLORS.error,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  warning: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  dangerButton: {
    backgroundColor: COLORS.error,
  },
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
});
