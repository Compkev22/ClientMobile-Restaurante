import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import Button from '../../../shared/components/common/Button.jsx';
import MapPicker from '../../../shared/components/common/MapPicker.jsx';
import { useBranchStore } from '../../../shared/store/branchStore.js';

export default function CheckoutTypeScreen({ navigation }) {
  const [orderType, setOrderType] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryLat, setDeliveryLat] = useState(null);
  const [deliveryLng, setDeliveryLng] = useState(null);
  const selectedBranch = useBranchStore((s) => s.selectedBranch);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Tipo de pedido</Text>
      {selectedBranch && (
        <Text style={styles.branchInfo}>Recoger en: {selectedBranch.name}</Text>
      )}

      <TouchableOpacity
        style={[styles.typeCard, orderType === 'TAKEAWAY' && styles.typeCardActive]}
        onPress={() => setOrderType('TAKEAWAY')}
      >
        <Feather name="package" size={24} color={orderType === 'TAKEAWAY' ? '#fff' : COLORS.primary} />
        <Text style={[styles.typeTitle, orderType === 'TAKEAWAY' && styles.typeTextActive]}>Para llevar</Text>
        <Text style={[styles.typeDesc, orderType === 'TAKEAWAY' && styles.typeTextActive]}>Recoge en sucursal</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.typeCard, orderType === 'DELIVERY' && styles.typeCardActive]}
        onPress={() => setOrderType('DELIVERY')}
      >
        <Feather name="truck" size={24} color={orderType === 'DELIVERY' ? '#fff' : COLORS.primary} />
        <Text style={[styles.typeTitle, orderType === 'DELIVERY' && styles.typeTextActive]}>Delivery</Text>
        <Text style={[styles.typeDesc, orderType === 'DELIVERY' && styles.typeTextActive]}>Te lo llevamos</Text>
      </TouchableOpacity>

      {orderType === 'DELIVERY' && (
        <>
          <Input
            label="Dirección de entrega"
            placeholder="Dirección completa"
            value={deliveryAddress}
            onChangeText={setDeliveryAddress}
          />
          <MapPicker
            onLocationChange={(lat, lng) => {
              setDeliveryLat(lat);
              setDeliveryLng(lng);
            }}
          />
        </>
      )}

      <Button
        title="Continuar"
        onPress={() => navigation.navigate('CheckoutCoupon', { orderType, deliveryAddress })}
        disabled={!orderType || (orderType === 'DELIVERY' && !deliveryAddress.trim())}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5efe4' },
  content: { padding: SPACING.lg },
  title: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.sm },
  branchInfo: { fontSize: FONT_SIZE.sm, color: COLORS.primary, marginBottom: SPACING.lg },
  typeCard: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg,
    marginBottom: SPACING.md, borderWidth: 2, borderColor: COLORS.border, ...SHADOWS.sm,
  },
  typeCardActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  typeTitle: { fontSize: FONT_SIZE.lg, fontWeight: 'bold', color: COLORS.text },
  typeDesc: { fontSize: FONT_SIZE.sm, color: COLORS.textLight },
  typeTextActive: { color: '#fff' },
});
