import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Button from '../../../shared/components/common/Button.jsx';
import { useAuthStore } from '../../../shared/store/authStore.js';

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image source={require('../../../../assets/images/KinalFriedChickenLogo.png')} style={styles.logo} resizeMode="contain" />

        <Text style={styles.greeting}>Hola, {user?.name || 'Cliente'}</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bienvenido a Kinal Fried Chicken</Text>
          <Text style={styles.cardText}>Próximamente podrás explorar nuestro menú, hacer pedidos y más.</Text>
        </View>
      </View>

      <Button title="Cerrar sesión" variant="secondary" onPress={logout} style={styles.logoutButton} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  logo: {
    width: 180,
    height: 110,
    marginBottom: SPACING.lg,
  },
  greeting: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: 'bold',
    color: COLORS.surface,
    marginBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
    width: '100%',
    ...SHADOWS.md,
  },
  cardTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  cardText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textLight,
  },
  logoutButton: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
    borderColor: COLORS.surface,
  },
});
