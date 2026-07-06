import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getMenu } from '../../../shared/api/service.js';
import Button from '../../../shared/components/common/Button.jsx';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import { useAuthStore } from '../../../shared/store/authStore.js';
import { useBranchStore } from '../../../shared/store/branchStore.js';
import { useCartStore } from '../../../shared/store/cartStore.js';
import HomeFeaturedItem from '../components/HomeFeaturedItem.jsx';

const QUICK_ACCESS = [
  { label: 'Sucursales', icon: 'map', route: 'Branches' },
  { label: 'Menú', icon: 'coffee', route: 'Menu' },
  { label: 'Pedidos', icon: 'shopping-bag', route: 'Orders' },
  { label: 'Reservas', icon: 'bookmark', route: 'Reservations' },
  { label: 'Eventos', icon: 'calendar', route: 'Events' },
  { label: 'Reseñas', icon: 'star', route: 'Reviews' },
  { label: 'Cupones', icon: 'percent', route: 'Coupons' },
];

export default function HomeScreen() {
  const navigation = useNavigation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const selectedBranch = useBranchStore((s) => s.selectedBranch);
  const addItem = useCartStore((s) => s.addItem);

  const [featured, setFeatured] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(false);

  useEffect(() => {
    if (!selectedBranch?._id) return;
    setLoadingMenu(true);
    getMenu(selectedBranch._id)
      .then(({ data }) => setFeatured((data.menu || []).slice(0, 8)))
      .catch(() => {})
      .finally(() => setLoadingMenu(false));
  }, [selectedBranch?._id]);

  const handleAdd = (item) => {
    if (!selectedBranch) return;
    addItem({
      _id: item._id,
      type: item.type,
      name: item.name,
     price: item.price,
      quantity: 1,
    }, selectedBranch._id);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Hero */}
      <LinearGradient colors={['#7f1d1d', '#e11d48', '#fb923c']} style={styles.hero}>
        <Image source={require('../../../../assets/images/KinalFriedChickenLogo.png')} style={styles.logo} resizeMode="contain" />
        <Text style={styles.heroTitle}>Bienvenido a KINAL FRIED CHICKEN</Text>
        <Text style={styles.greeting}>Hola, {user?.name || 'Cliente'}</Text>

        {selectedBranch ? (
          <TouchableOpacity style={styles.branchPill} onPress={() => navigation.navigate('Branches')}>
            <Feather name="map-pin" size={14} color="#fff" />
            <Text style={styles.branchPillText}>Pidiendo desde: {selectedBranch.name} · cambiar</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.branchButton} onPress={() => navigation.navigate('Branches')}>
            <Feather name="map-pin" size={16} color={COLORS.primary} />
            <Text style={styles.branchButtonText}>Elegir sucursal y empezar</Text>
          </TouchableOpacity>
        )}
      </LinearGradient>

      {/* Accesos rápidos */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accesos rápidos</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickRow}>
          {QUICK_ACCESS.map((item) => (
            <TouchableOpacity key={item.route} style={styles.quickItem} onPress={() => navigation.navigate(item.route)}>
              <View style={styles.quickIcon}>
                <Feather name={item.icon} size={20} color={COLORS.primary} />
              </View>
              <Text style={styles.quickLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Menú destacado o aviso */}
      {!selectedBranch ? (
        <View style={styles.section}>
          <View style={styles.warningBanner}>
            <Feather name="alert-circle" size={18} color={COLORS.accent} />
            <Text style={styles.warningText}>Elige una sucursal para ver su menú y empezar a pedir</Text>
            <Button title="Ir a Sucursales" onPress={() => navigation.navigate('Branches')} style={styles.warningButton} />
          </View>
        </View>
      ) : (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Para disfrutar</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Menu')}>
              <Text style={styles.seeAll}>Ver todo →</Text>
            </TouchableOpacity>
          </View>
          {loadingMenu ? (
            <LoadingSpinner />
          ) : featured.length === 0 ? (
            <Text style={styles.emptyText}>No hay productos disponibles</Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {featured.map((item) => (
                <HomeFeaturedItem key={item._id} item={item} onAdd={handleAdd} />
              ))}
            </ScrollView>
          )}
        </View>
      )}

      {/* Logout */}
      <View style={styles.logoutSection}>
        <Button title="Cerrar sesión" variant="secondary" onPress={logout} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5efe4',
  },
  hero: {
    padding: SPACING.xl,
    paddingTop: SPACING.xxl,
    alignItems: 'center',
  },
  logo: {
    width: 140,
    height: 84,
    marginBottom: SPACING.md,
  },
  heroTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  greeting: {
    fontSize: FONT_SIZE.md,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: SPACING.lg,
  },
  branchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
  },
  branchPillText: {
    fontSize: FONT_SIZE.sm,
    color: '#fff',
    fontWeight: '600',
  },
  branchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: '#fff',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
  },
  branchButtonText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  section: {
    padding: SPACING.lg,
    paddingBottom: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  seeAll: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  quickRow: {
    marginBottom: SPACING.md,
  },
  quickItem: {
    alignItems: 'center',
    marginRight: SPACING.lg,
    width: 60,
  },
  quickIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  quickLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.text,
    textAlign: 'center',
  },
  warningBanner: {
    backgroundColor: '#fef3c7',
    borderRadius: 16,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
  warningText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.accent,
    textAlign: 'center',
    marginVertical: SPACING.sm,
  },
  warningButton: {
    marginTop: SPACING.xs,
  },
  emptyText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
    textAlign: 'center',
    padding: SPACING.lg,
  },
  logoutSection: {
    padding: SPACING.lg,
  },
});
