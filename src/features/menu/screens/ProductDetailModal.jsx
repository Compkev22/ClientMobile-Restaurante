import React, { useState, useEffect } from 'react';
import { View, Text, Modal, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Image, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Button from '../../../shared/components/common/Button.jsx';
import QuantityStepper from '../../../shared/components/common/QuantityStepper.jsx';
import { useCartStore } from '../../../shared/store/cartStore.js';
import { useBranchStore } from '../../../shared/store/branchStore.js';

export default function ProductDetailModal({ visible, onClose, product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const selectedBranch = useBranchStore((s) => s.selectedBranch);

  useEffect(() => {
    if (product?._id) setQuantity(1);
  }, [product?._id]);

  if (!product) return null;

  const imageUrl = product.imagen_url?.startsWith('http') ? product.imagen_url : null;

  const handleAddToCart = () => {
    if (!selectedBranch) {
      Alert.alert('Selecciona una sucursal', 'Primero elige una sucursal en la pestaña Sucursales.');
      return;
    }
    addItem({
      _id: product._id,
      type: 'Individual',
      name: product.nombre,
      price: product.precio,
      quantity,
    }, selectedBranch._id);
    Alert.alert('Agregado', `${product.nombre} x${quantity} agregado al carrito`);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.modal}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.card}>
              {imageUrl ? (
                <Image source={{ uri: imageUrl }} style={styles.photo} resizeMode="cover" />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Feather name="coffee" size={36} color={COLORS.textLight} />
                </View>
              )}
              <Text style={styles.title}>{product.nombre}</Text>

              <View style={styles.field}>
                <View style={styles.labelRow}>
                  <Feather name="tag" size={14} color={COLORS.accent} />
                  <Text style={styles.label}>Categoría</Text>
                </View>
                <Text style={styles.value}>{product.categoria}</Text>
              </View>

              <View style={styles.field}>
                <View style={styles.labelRow}>
                  <Feather name="dollar-sign" size={14} color={COLORS.accent} />
                  <Text style={styles.label}>Precio</Text>
                </View>
                <Text style={styles.value}>Q{product.precio}</Text>
              </View>

              {product.descripcion && (
                <View style={styles.field}>
                  <View style={styles.labelRow}>
                    <Feather name="file-text" size={14} color={COLORS.accent} />
                    <Text style={styles.label}>Descripción</Text>
                  </View>
                  <Text style={styles.value}>{product.descripcion}</Text>
                </View>
              )}

              <View style={styles.field}>
                <View style={styles.labelRow}>
                  <Feather name={product.estado === 'Disponible' ? 'check-circle' : 'alert-circle'} size={14} color={product.estado === 'Disponible' ? COLORS.success : COLORS.warning} />
                  <Text style={styles.label}>Estado</Text>
                </View>
                <Text style={styles.value}>{product.estado}</Text>
              </View>

              <QuantityStepper value={quantity} onChange={setQuantity} min={1} max={20} />
              <Button
                title={`Agregar · Q${(product.precio * quantity).toFixed(2)}`}
                onPress={handleAddToCart}
                disabled={product.estado !== 'Disponible' || !selectedBranch}
                style={{ marginTop: SPACING.md, marginBottom: SPACING.sm }}
              />
              <Button title="Cerrar" variant="secondary" onPress={onClose} />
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
    maxHeight: '80%',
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
});
