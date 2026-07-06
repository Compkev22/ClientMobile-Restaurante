import React, { useState, useEffect } from 'react';
import { View, Text, Modal, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Image, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import Button from '../../../shared/components/common/Button.jsx';
import QuantityStepper from '../../../shared/components/common/QuantityStepper.jsx';
import { getComboById } from '../../../shared/api/service.js';
import { useCartStore } from '../../../shared/store/cartStore.js';
import { useBranchStore } from '../../../shared/store/branchStore.js';

export default function ComboDetailModal({ visible, onClose, comboId }) {
  const [combo, setCombo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const selectedBranch = useBranchStore((s) => s.selectedBranch);

  useEffect(() => {
    if (visible && comboId) {
      setLoading(true);
      setError(null);
      setQuantity(1);
      getComboById(comboId)
        .then(({ data }) => setCombo(data.data))
        .catch(() => setError('Error al cargar el combo'))
        .finally(() => setLoading(false));
    } else {
      setCombo(null);
    }
  }, [visible, comboId]);

  const hasDiscount = combo && combo.ComboDiscount > 0;
  const imageUrl = combo?.image?.url?.startsWith('http') ? combo.image.url : null;

  const handleAddToCart = () => {
    if (!selectedBranch) {
      Alert.alert('Selecciona una sucursal', 'Primero elige una sucursal en la pestaña Sucursales.');
      return;
    }
    addItem({
      _id: combo._id,
      type: 'Combo',
      name: combo.ComboName,
      price: combo.ComboPrice,
      quantity,
    }, selectedBranch._id);
    Alert.alert('Agregado', `${combo.ComboName} x${quantity} agregado al carrito`);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.modal}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.card}>
              {loading ? (
                <LoadingSpinner />
              ) : error ? (
                <Text style={styles.error}>{error}</Text>
              ) : combo ? (
                <>
                  {imageUrl ? (
                    <Image source={{ uri: imageUrl }} style={styles.photo} resizeMode="cover" />
                  ) : (
                    <View style={styles.photoPlaceholder}>
                      <Feather name="package" size={36} color={COLORS.textLight} />
                    </View>
                  )}
                  <Text style={styles.title}>{combo.ComboName}</Text>

                  {combo.ComboDescription && (
                    <View style={styles.field}>
                      <View style={styles.labelRow}>
                        <Feather name="file-text" size={14} color={COLORS.accent} />
                        <Text style={styles.label}>Descripción</Text>
                      </View>
                      <Text style={styles.value}>{combo.ComboDescription}</Text>
                    </View>
                  )}

                  <View style={styles.field}>
                    <View style={styles.labelRow}>
                      <Feather name="dollar-sign" size={14} color={COLORS.accent} />
                      <Text style={styles.label}>Precio</Text>
                    </View>
                    <Text style={styles.price}>Q{combo.ComboPrice}</Text>
                    {hasDiscount && (
                      <View style={styles.discountBadge}>
                        <Feather name="percent" size={12} color="#fff" />
                        <Text style={styles.discountText}>{combo.ComboDiscount}% de descuento</Text>
                      </View>
                    )}
                  </View>

                  {combo.ComboList && combo.ComboList.length > 0 && (
                    <View style={styles.field}>
                      <View style={styles.labelRow}>
                        <Feather name="list" size={14} color={COLORS.accent} />
                        <Text style={styles.label}>Contenido</Text>
                      </View>
                      {combo.ComboList.map((item, i) => (
                        <View key={i} style={styles.comboItem}>
                          <Text style={styles.comboItemText}>
                            {item.cantidad}x {item.productId?.nombre || 'Producto'}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}

                  <QuantityStepper value={quantity} onChange={setQuantity} min={1} max={20} />
                  <Button
                    title={`Agregar · Q${(combo.ComboPrice * quantity).toFixed(2)}`}
                    onPress={handleAddToCart}
                    disabled={combo.status !== 'Disponible' || !selectedBranch}
                    style={{ marginTop: SPACING.md, marginBottom: SPACING.sm }}
                  />
                  <Button title="Cerrar" variant="secondary" onPress={onClose} />
                </>
              ) : null}
            </View>
          </ScrollView>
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
    maxHeight: '85%',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.md,
  },
  photo: {
    width: '100%',
    height: 160,
    borderRadius: 16,
    marginBottom: SPACING.md,
  },
  photoPlaceholder: {
    width: '100%',
    height: 160,
    borderRadius: 16,
    marginBottom: SPACING.md,
    backgroundColor: '#f5efe4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  field: {
    marginBottom: SPACING.md,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  label: {
    fontSize: FONT_SIZE.xs,
    fontWeight: 'bold',
    color: COLORS.accent,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  value: {
    fontSize: FONT_SIZE.md,
    color: COLORS.text,
  },
  price: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '600',
    color: COLORS.primary,
  },
  discountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.success,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: SPACING.xs,
    alignSelf: 'flex-start',
  },
  discountText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: '#fff',
  },
  comboItem: {
    backgroundColor: '#fdecef',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    marginBottom: SPACING.xs,
  },
  comboItemText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.text,
  },
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    textAlign: 'center',
    padding: SPACING.xl,
  },
});
