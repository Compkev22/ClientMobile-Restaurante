import { Feather } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';

export default function HomeFeaturedItem({ item, onAdd }) {
  const isProduct = item.type === 'Individual';
  const imageUrl = isProduct
    ? (item.imagen_url?.startsWith('http') ? item.imagen_url : null)
    : (item.image?.url?.startsWith('http') ? item.image.url : null);

  return (
    <View style={styles.card}>
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={styles.placeholder}>
          <Feather name="image" size={24} color={COLORS.textLight} />
        </View>
      )}
      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.price}>Q{item.price}</Text>
      <TouchableOpacity style={styles.addButton} onPress={() => onAdd(item)}>
        <Feather name="plus" size={16} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.sm,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    marginBottom: SPACING.sm,
  },
  placeholder: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    marginBottom: SPACING.sm,
    backgroundColor: '#f5efe4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  price: {
    fontSize: FONT_SIZE.sm,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
});
