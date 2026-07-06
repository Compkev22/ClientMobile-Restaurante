import { Feather } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Button from '../../../shared/components/common/Button.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';

export default function WriteReviewModal({ visible, onClose, orderRequest, review, onCreate, onEdit }) {
  const isEdit = !!review;
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (visible) {
      if (review) {
        setRating(review.rating || 5);
        setComment(review.comment || '');
      } else {
        setRating(5);
        setComment('');
      }
    }
  }, [visible, review]);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      if (isEdit) {
        await onEdit(review._id, rating, comment);
      } else {
        await onCreate(orderRequest._id, rating, comment);
      }
      onClose();
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || 'No se pudo guardar la reseña');
    }
    setSubmitting(false);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.modal}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.card}>
              <Text style={styles.title}>{isEdit ? 'Editar reseña' : 'Dejar reseña'}</Text>

              <Text style={styles.label}>Calificación</Text>
              <View style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <TouchableOpacity key={i} onPress={() => setRating(i)}>
                    <Feather name="star" size={28} color={i <= rating ? '#facc15' : COLORS.border} />
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>Comentario</Text>
              <TextInput
                style={styles.textArea}
                placeholder="Cuéntanos tu experiencia..."
                placeholderTextColor={COLORS.textLight}
                value={comment}
                onChangeText={setComment}
                multiline
                maxLength={500}
              />
              <Text style={styles.charCount}>{comment.length}/500</Text>

              <Button
                title={isEdit ? 'Guardar cambios' : 'Publicar'}
                onPress={handleSubmit}
                loading={submitting}
              />
              <Button title="Cancelar" variant="secondary" onPress={onClose} style={{ marginTop: SPACING.sm }} />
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
    ...SHADOWS.md,
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  starsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
    justifyContent: 'center',
  },
  textArea: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: SPACING.md,
    fontSize: FONT_SIZE.md,
    color: COLORS.text,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: SPACING.xs,
  },
  charCount: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    textAlign: 'right',
    marginBottom: SPACING.md,
  },
});
