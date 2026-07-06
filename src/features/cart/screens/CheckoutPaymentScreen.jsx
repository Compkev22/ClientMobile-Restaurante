import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../../shared/components/common/Button.jsx';
import Input from '../../../shared/components/common/Input.jsx';
import { COLORS, FONT_SIZE, SPACING } from '../../../shared/constants/theme.js';
import CreditCard from '../components/CreditCard.jsx';

const formatCardNumber = (value) => {
  const clean = value.replace(/\D/g, '').slice(0, 16);
  return clean.replace(/(.{4})/g, '$1 ').trim();
};

export default function CheckoutPaymentScreen({ navigation, route }) {
  const { orderType, deliveryAddress, couponCode, discountPercentage } = route.params;
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const cleanNumber = cardNumber.replace(/\s/g, '');
  const isValid = cleanNumber.length === 16 && cardHolder.trim() && cardExpiry.length === 5 && cardCvv.length === 3;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Datos de pago</Text>
      <Text style={styles.subtitle}>Simulado — no se envían al backend</Text>

      <CreditCard cardNumber={cardNumber} cardHolder={cardHolder} expiry={cardExpiry} />

      <Input
        label="Número de tarjeta"
        placeholder="0000 0000 0000 0000"
        value={cardNumber}
        onChangeText={(v) => setCardNumber(formatCardNumber(v))}
        keyboardType="numeric"
        maxLength={19}
      />
      <Input
        label="Nombre del titular"
        placeholder="NOMBRE APELLIDO"
        value={cardHolder}
        onChangeText={(v) => setCardHolder(v.replace(/[0-9]/g, '').toUpperCase())}
      />
      <View style={styles.row}>
        <View style={styles.half}>
          <Input
            label="Vencimiento"
            placeholder="MM/AA"
            value={cardExpiry}
            onChangeText={(v) => {
              let cleaned = v.replace(/[^0-9]/g, '').slice(0, 4);
              if (cleaned.length > 2) cleaned = cleaned.slice(0, 2) + '/' + cleaned.slice(2);
              setCardExpiry(cleaned);
            }}
            keyboardType="numeric"
            maxLength={5}
          />
        </View>
        <View style={styles.half}>
          <Input
            label="CVV"
            placeholder="123"
            value={cardCvv}
            onChangeText={(v) => setCardCvv(v.replace(/[^0-9]/g, '').slice(0, 3))}
            keyboardType="numeric"
            maxLength={3}
            secureTextEntry
          />
        </View>
      </View>

      <Button
        title="Continuar"
        onPress={() => navigation.navigate('CheckoutBilling', { orderType, deliveryAddress, couponCode, discountPercentage })}
        disabled={!isValid}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5efe4' },
  content: { padding: SPACING.lg },
  title: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.xs },
  subtitle: { fontSize: FONT_SIZE.sm, color: COLORS.textLight, marginBottom: SPACING.lg },
  row: { flexDirection: 'row', gap: SPACING.sm },
  half: { flex: 1 },
});
