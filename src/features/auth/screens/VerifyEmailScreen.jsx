import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import Button from '../../../shared/components/common/Button.jsx';
import useAuth from '../hooks/useAuth.js';

export default function VerifyEmailScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const { handleVerifyEmail, loading, error } = useAuth();

  const onSubmit = async () => {
    if (!email.trim() || !token.trim()) {
      Alert.alert('Campos requeridos', 'Ingresa tu correo y el token de verificación');
      return;
    }
    try {
      await handleVerifyEmail(email.trim(), token.trim());
      Alert.alert('Correo verificado', 'Tu cuenta ha sido activada', [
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
            <Text style={styles.brandTitle}>Verificar Correo</Text>
            <Text style={styles.brandName}>KINAL FRIED CHICKEN</Text>
          </View>

          <Input
            label="Correo electrónico"
            placeholder="correo@ejemplo.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Input
            label="Token de verificación"
            placeholder="Pega el token aquí"
            value={token}
            onChangeText={setToken}
            autoCapitalize="none"
          />

          {error && <Text style={styles.error}>{error}</Text>}

          <Button title="Verificar" onPress={onSubmit} loading={loading} />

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
