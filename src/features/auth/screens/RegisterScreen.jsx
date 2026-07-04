import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import Button from '../../../shared/components/common/Button.jsx';
import useAuth from '../hooks/useAuth.js';

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({
    name: '',
    surname: '',
    username: '',
    email: '',
    password: '',
    phone: '',
  });
  const { handleRegister, loading, error } = useAuth();

  const update = (key) => (val) => setForm((prev) => ({ ...prev, [key]: val }));

  const onSubmit = async () => {
    if (!form.name || !form.surname || !form.username || !form.email || !form.password || !form.phone) {
      Alert.alert('Campos requeridos', 'Completa todos los campos obligatorios');
      return;
    }
    if (form.phone.length !== 8) {
      Alert.alert('Teléfono inválido', 'El teléfono debe tener 8 dígitos');
      return;
    }
    if (form.password.length < 8) {
      Alert.alert('Contraseña débil', 'La contraseña debe tener al menos 8 caracteres');
      return;
    }
    try {
      await handleRegister(form);
      Alert.alert('Registro exitoso', 'Verifica tu correo electrónico para activar tu cuenta', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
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
            <Text style={styles.brandTitle}>Únete a la Familia</Text>
            <Text style={styles.brandName}>KINAL FRIED CHICKEN</Text>
          </View>

          <Input label="Nombre *" placeholder="Tu nombre" value={form.name} onChangeText={update('name')} />
          <Input label="Apellido *" placeholder="Tu apellido" value={form.surname} onChangeText={update('surname')} />
          <Input label="Usuario *" placeholder="nombre usuario" value={form.username} onChangeText={update('username')} autoCapitalize="none" />
          <Input label="Correo *" placeholder="correo@ejemplo.com" value={form.email} onChangeText={update('email')} autoCapitalize="none" keyboardType="email-address" />
          <Input label="Teléfono *" placeholder="12345678" value={form.phone} onChangeText={update('phone')} keyboardType="numeric" maxLength={8} />
          <Input label="Contraseña *" placeholder="Mínimo 8 caracteres" value={form.password} onChangeText={update('password')} secureTextEntry />

          {error && <Text style={styles.error}>{error}</Text>}

          <Button title="Crear cuenta" onPress={onSubmit} loading={loading} />

          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.link}>
            <Text style={styles.linkText}>¿Ya tienes cuenta? Inicia sesión</Text>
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
