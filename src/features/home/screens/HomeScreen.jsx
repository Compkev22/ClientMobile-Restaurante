import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Button from '../../../shared/components/common/Button.jsx';
import { useAuthStore } from '../../../shared/store/authStore.js';

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image source={require('../../../../assets/images/KinalFriedChickenLogo.png')} style={styles.logo} resizeMode="contain" />

        <Text style={styles.greeting}>Hola, {user?.name || 'Cliente'}</Text>

        <TouchableOpacity style={styles.ordersCard} onPress={() => navigation.navigate('Orders')}>
          <Feather name="shopping-bag" size={24} color={COLORS.primary} />
          <View style={styles.ordersInfo}>
            <Text style={styles.ordersTitle}>Mis pedidos</Text>
            <Text style={styles.ordersText}>Consulta el estado de tus pedidos</Text>
          </View>
          <Feather name="chevron-right" size={18} color={COLORS.textLight} />
        </TouchableOpacity>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bienvenido a Kinal Fried Chicken</Text>
          <Text style={styles.cardText}>Explora nuestro menú, haz pedidos y reserva tu mesa.</Text>
        </View>
      </View>

      <Button title="Cerrar sesión" variant="secondary" onPress={logout} style={styles.logoutButton} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5efe4',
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
    color: COLORS.text,
    marginBottom: SPACING.xl,
  },
  ordersCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    width: '100%',
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  ordersInfo: {
    flex: 1,
  },
  ordersTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  ordersText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.border,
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
  },
});
