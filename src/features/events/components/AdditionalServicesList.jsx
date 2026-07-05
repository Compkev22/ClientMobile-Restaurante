import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE } from '../../../shared/constants/theme.js';
import { formatCurrency } from '../../../shared/utils/formatters.js';

export default function AdditionalServicesList({ services, selectedIds, onToggle }) {
  if (services.length === 0) {
    return <Text style={styles.empty}>No hay servicios adicionales disponibles</Text>;
  }

  return (
    <View style={styles.container}>
      {services.map((service) => {
        const isSelected = selectedIds.includes(service._id);
        return (
          <TouchableOpacity key={service._id} style={[styles.item, isSelected && styles.itemSelected]} onPress={() => onToggle(service._id)}>
            <Feather name={isSelected ? 'check-square' : 'square'} size={18} color={isSelected ? COLORS.primary : COLORS.textLight} />
            <View style={styles.info}>
              <Text style={styles.name}>{service.Name}</Text>
              {service.Description && <Text style={styles.description} numberOfLines={1}>{service.Description}</Text>}
              <Text style={styles.price}>{formatCurrency(service.AdditionalPrice)}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SPACING.sm,
  },
  empty: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
    textAlign: 'center',
    padding: SPACING.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  itemSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#fdecef',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  description: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    marginTop: 2,
  },
  price: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 2,
  },
});
