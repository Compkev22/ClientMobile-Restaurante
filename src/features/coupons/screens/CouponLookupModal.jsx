import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import Button from '../../../shared/components/common/Button.jsx';
import { getCouponByCode } from '../../../shared/api/service.js';
import { formatDate } from '../../../shared/utils/formatters.js';

export default function CouponLookupModal({ visible, onClose }) {
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSearch = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await getCouponByCode(code.trim());
      setResult(data.data || data);
    } catch (err) {
      setError(err.response?.data?.message || 'Cupón no encontrado');
    } finally {
      setLoading(false);
    }
  };

  const onCloseModal = () => {
    setCode('');
    setResult(null);
    setError(null);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.modal}>
          <View style={styles.card}>
            <Feather name="search" size={24} color={COLORS.primary} style={styles.titleIcon} />
            <Text style={styles.title}>Verificar código</Text>

            <Input
              placeholder="Ej: DESCUENTO20"
              value={code}
              onChangeText={(v) => setCode(v.toUpperCase())}
              autoCapitalize="characters"
              maxLength={15}
            />

            {error && (
              <View style={styles.errorBox}>
                <Feather name="alert-circle" size={16} color={COLORS.error} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            {result && (
              <View style={styles.resultBox}>
                <Text style={styles.resultCode}>{result.code}</Text>
                <Text style={styles.resultDiscount}>{result.discountPercentage}% de descuento</Text>
                <Text style={styles.resultExpiry}>Válido hasta {formatDate(result.expirationDate)}</Text>
                <Text style={styles.resultRemaining}>{result.usageLimit - result.usedCount} usos restantes</Text>
              </View>
            )}

            <Button title="Buscar" onPress={onSearch} loading={loading} />
            <Button title="Cerrar" variant="secondary" onPress={onCloseModal} style={{ marginTop: SPACING.sm }} />
          </View>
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
  titleIcon: {
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: '#fef2f2',
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
  },
  errorText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    flex: 1,
  },
  resultBox: {
    backgroundColor: '#f0fdf4',
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
    alignItems: 'center',
  },
  resultCode: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    letterSpacing: 2,
    marginBottom: SPACING.xs,
  },
  resultDiscount: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  resultExpiry: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  resultRemaining: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.success,
  },
});
