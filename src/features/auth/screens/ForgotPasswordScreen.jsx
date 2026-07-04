import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import Button from '../../../shared/components/common/Button.jsx';
import useAuth from '../hooks/useAuth.js';

export default function ForgotPasswordScreen({ navigation }) {
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const { handleForgotPassword, handleResetPassword, loading, error } = useAuth();

  const onSendEmail = async () => {
    if (!email.trim()) {
      Alert.alert('Campo requerido', 'Ingresa tu correo electrónico');
      return;
    }
    try {
      await handleForgotPassword(email.trim());
      setStep('reset');
    } catch {
      // error handled in hook
    }
  };

  const onResetPassword = async () => {
    if (!token.trim() || !newPassword.trim()) {
      Alert.alert('Campos requeridos', 'Ingresa el token y tu nueva contraseña');
      return;
    }
    if (newPassword.length < 8) {
      Alert.alert('Contraseña débil', 'La contraseña debe tener al menos 8 caracteres');
      return;
    }
    try {
      await handleResetPassword(token.trim(), newPassword);
      Alert.alert('Contraseña actualizada', 'Ya puedes iniciar sesión con tu nueva contraseña', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch {
      // error handled in hook
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <View style={styles.brand}>
            <Image source={require('../../../../assets/images/KinalFriedChickenLogo.png')} style={styles.logo} resizeMode="contain" />
            <Text style={styles.brandTitle}>Recuperar Acceso</Text>
            <Text style={styles.brandName}>KINAL FRIED CHICKEN</Text>
          </View>

          {step === 'email' ? (
            <>
              <Input
                label="Correo electrónico"
                placeholder="correo@ejemplo.com"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />

              {error && <Text style={styles.error}>{error}</Text>}

              <Button title="Enviar código" onPress={onSendEmail} loading={loading} />
            </>
          ) : (
            <>
              <Input
                label="Token de verificación"
                placeholder="Pega el token aquí"
                value={token}
                onChangeText={setToken}
                autoCapitalize="none"
              />
              <Input
                label="Nueva contraseña"
                placeholder="Mínimo 8 caracteres"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry
              />

              {error && <Text style={styles.error}>{error}</Text>}

              <Button title="Restablecer contraseña" onPress={onResetPassword} loading={loading} />

              <TouchableOpacity
                onPress={async () => {
                  try {
                    await handleForgotPassword(email.trim());
                    Alert.alert('Código reenviado', 'Revisa tu correo electrónico');
                  } catch {}
                }}
                style={styles.link}
              >
                <Text style={styles.linkText}>Reenviar código</Text>
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.link}>
            <Text style={styles.linkText}>Volver al login</Text>
          </TouchableOpacity>

          <Text style={styles.footer}>Kinal Fried Chicken © {new Date().getFullYear()}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
    backgroundColor: COLORS.background,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.xl,
    width: '100%',
    maxWidth: 420,
    ...SHADOWS.md,
  },
  brand: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  logo: {
    width: 140,
    height: 84,
    marginBottom: SPACING.sm,
  },
  brandTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  brandName: {
    fontSize: FONT_SIZE.xs,
    fontWeight: 'bold',
    color: '#dc2626',
    letterSpacing: 2,
    marginTop: SPACING.xs,
  },
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  link: {
    marginTop: SPACING.md,
    alignItems: 'center',
  },
  linkText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primary,
  },
  footer: {
    marginTop: SPACING.lg,
    textAlign: 'center',
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
  },
});
