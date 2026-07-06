import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../shared/store/authStore.js';
import { LoadingSpinner } from '../shared/components/common/Common.jsx';
import AuthStack from './AuthStack.jsx';
import MainTabs from './MainTabs.jsx';
import CartScreen from '../features/cart/screens/CartScreen.jsx';
import CheckoutTypeScreen from '../features/cart/screens/CheckoutTypeScreen.jsx';
import CheckoutCouponScreen from '../features/cart/screens/CheckoutCouponScreen.jsx';
import CheckoutPaymentScreen from '../features/cart/screens/CheckoutPaymentScreen.jsx';
import CheckoutBillingScreen from '../features/cart/screens/CheckoutBillingScreen.jsx';
import OrdersScreen from '../features/orders/screens/OrdersScreen.jsx';
import OrderDetailScreen from '../features/orders/screens/OrderDetailScreen.jsx';
import CouponsScreen from '../features/coupons/screens/CouponsScreen.jsx';
import EventsScreen from '../features/events/screens/EventsScreen.jsx';
import ReservationsScreen from '../features/reservations/screens/ReservationsScreen.jsx';
import ReviewsScreen from '../features/reviews/screens/ReviewsScreen.jsx';
import { COLORS } from '../shared/constants/theme.js';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hasHydrated = useAuthStore((s) => s._hasHydrated);

  if (!hasHydrated) return <LoadingSpinner />;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.primary }, headerTintColor: '#fff' }}>
        {isAuthenticated ? (
          <Stack.Group>
            <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Carrito' }} />
            <Stack.Screen name="CheckoutType" component={CheckoutTypeScreen} options={{ title: 'Tipo de pedido' }} />
            <Stack.Screen name="CheckoutCoupon" component={CheckoutCouponScreen} options={{ title: 'Cupón' }} />
            <Stack.Screen name="CheckoutPayment" component={CheckoutPaymentScreen} options={{ title: 'Pago' }} />
            <Stack.Screen name="CheckoutBilling" component={CheckoutBillingScreen} options={{ title: 'Facturación' }} />
            <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: 'Mis pedidos' }} />
            <Stack.Screen name="OrderDetail" component={OrderDetailScreen} options={{ title: 'Detalle del pedido' }} />
            <Stack.Screen name="Coupons" component={CouponsScreen} options={{ title: 'Cupones' }} />
            <Stack.Screen name="Events" component={EventsScreen} options={{ title: 'Eventos' }} />
            <Stack.Screen name="Reservations" component={ReservationsScreen} options={{ title: 'Reservas' }} />
            <Stack.Screen name="Reviews" component={ReviewsScreen} options={{ title: 'Reseñas' }} />
          </Stack.Group>
        ) : (
          <Stack.Group>
            <Stack.Screen name="Auth" component={AuthStack} options={{ headerShown: false }} />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
