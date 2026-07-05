import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../../shared/components/common/Button.jsx';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import Input from '../../../shared/components/common/Input.jsx';
import { COLORS, FONT_SIZE, SPACING } from '../../../shared/constants/theme.js';
import CouponCard from '../components/CouponCard.jsx';
import useCoupons from '../hooks/useCoupons.js';
import CouponLookupModal from './CouponLookupModal.jsx';

export default function CouponsScreen() {
  const { coupons, loading, error, search, setSearch } = useCoupons();
  const [lookupVisible, setLookupVisible] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Feather name="percent" size={24} color={COLORS.primary} />
          <Text style={styles.headerTitle}>Cupones de descuento</Text>
        </View>

        <Button
          title="Verificar código"
          variant="secondary"
          onPress={() => setLookupVisible(true)}
          style={{ marginBottom: SPACING.md }}
        />
        <Input
          placeholder="Buscar por código..."
          value={search}
          onChangeText={setSearch}
          autoCapitalize="characters"
        />

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : coupons.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="tag" size={48} color={COLORS.textLight} />
            <Text style={styles.emptyText}>
              {search ? 'No hay cupones que coincidan' : 'No hay cupones disponibles'}
            </Text>
          </View>
        ) : (
          coupons.map((coupon) => (
            <CouponCard key={coupon._id} coupon={coupon} />
          ))
        )}
      </ScrollView>

      <CouponLookupModal visible={lookupVisible} onClose={() => setLookupVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5efe4',
  },
  content: {
    padding: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  headerTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
  empty: {
    alignItems: 'center',
    marginTop: SPACING.xxl,
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textLight,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
});
