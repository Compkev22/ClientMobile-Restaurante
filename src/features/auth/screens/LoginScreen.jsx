import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import Button from '../../../shared/components/common/Button.jsx';
import useAuth from '../hooks/useAuth.js';

export default function LoginScreen({ navigation }) {
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const { handleLogin, loading, error } = useAuth();

  const onSubmit = async () => {
    if (!emailOrUsername.trim() || !password.trim()) {
      Alert.alert('Campos requeridos', 'Ingresa tu correo y contraseña');
      return;
    }
    try {
      await handleLogin({ emailOrUsername: emailOrUsername.trim(), password });
    } catch {
      // error is already set in the hook
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <View style={styles.brand}>
            <Image source={require('../../../../assets/images/KinalFriedChickenLogo.png')} style={styles.logo} resizeMode="contain" />
            <Text style={styles.brandTitle}>¡Bienvenido de Nuevo!</Text>
            <Text style={styles.brandName}>KINAL FRIED CHICKEN</Text>
          </View>

          <Input
            label="Correo o usuario"
            placeholder="correo@ejemplo.com"
            value={emailOrUsername}
            onChangeText={setEmailOrUsername}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Input
            label="Contraseña"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {error && <Text style={styles.error}>{error}</Text>}

          <Button title="Iniciar sesión" onPress={onSubmit} loading={loading} />

          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')} style={styles.link}>
            <Text style={styles.linkText}>¿Olvidaste tu contraseña?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.link}>
            <Text style={styles.linkText}>¿No tienes cuenta? Regístrate</Text>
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
    width: 160,
    height: 96,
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
