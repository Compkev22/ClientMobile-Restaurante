# 📱 Kinal Fried Chicken — App Móvil (Cliente)

Aplicación móvil multiplataforma para que los clientes del restaurante Kinal Fried Chicken puedan explorar el menú, realizar pedidos, reservar mesas, gestionar eventos, canjear cupones y dejar reseñas.

---

## 📝 Descripción

App móvil desarrollada con Expo y React Native dirigida exclusivamente al rol **CLIENTE**. Permite:

- **Menú**: explorar productos y combos de la sucursal activa, búsqueda y filtrado por categoría, agregar directo al carrito.
- **Carrito y Checkout**: flujo completo de carrito → tipo de pedido (TAKEAWAY/DELIVERY) → cupón → pago simulado → facturación → confirmación.
- **Mis Pedidos**: historial de pedidos con estados, detalle con desglose de productos, y cancelación cuando aplica.
- **Sucursales**: listado con búsqueda y filtro por categoría, selección de sucursal activa persistida.
- **Reservaciones**: selección de mesa por disponibilidad, horarios reales de la sucursal, cancelación.
- **Eventos**: solicitud de eventos con servicios adicionales, estados y motivo de rechazo.
- **Cupones**: listado de cupones disponibles con progreso de uso, verificación por código.
- **Reseñas**: reseñas de pedidos entregados, con calificación 1-5 estrellas y edición.
- **Perfil**: visualización y edición de datos, cambio de contraseña, direcciones favoritas, eliminación de cuenta.
- **Inicio**: hero con accesos rápidos, menú destacado de la sucursal activa.

---

## 🛠️ Tech Stack

- **Runtime:** Expo SDK 54
- **Framework:** React Native 0.81.5, React 19.1.0
- **Navegación:** React Navigation 7 (Native Stack + Bottom Tabs)
- **Estado:** Zustand 5.x (con persist para auth y sucursal)
- **HTTP:** Axios 1.7.x (con interceptores de JWT y auto-logout en 401)
- **Formularios:** Inputs controlados nativos
- **Iconos:** @expo/vector-icons (Feather)
- **Gradientes:** expo-linear-gradient
- **Mapa:** react-native-webview + Leaflet (sin API key)
- **Almacenamiento:** AsyncStorage (persist), expo-secure-store (refresh token — deshabilitado, JWT de 30min)

---

## 🚀 Instalación

```bash
cd ClientMobile-Restaurante
npm install
npx expo start
```

---

## ⚙️ Variables de Entorno

Archivo `.env` en la raíz del proyecto:

```env
EXPO_PUBLIC_AUTH_URL=https://restaurant-auth-node.vercel.app
EXPO_PUBLIC_CLIENT_URL=https://retaurant-system-user.vercel.app/restaurantSystem/v1
```

---

## 📂 Estructura del Proyecto

```
src/
├── features/
│   ├── auth/            # Login, Register, VerifyEmail, ForgotPassword
│   ├── home/            # Inicio con hero, accesos rápidos, menú destacado
│   ├── menu/            # Menú con búsqueda, categorías, detalle productos/combos
│   ├── branches/        # Sucursales con búsqueda, selección activa
│   ├── cart/            # Carrito, checkout (tipo, cupón, pago, facturación)
│   ├── orders/          # Mis pedidos, detalle de pedido
│   ├── reservations/    # Reservaciones con selección de mesa
│   ├── events/          # Solicitudes de eventos
│   ├── coupons/         # Cupones y verificación por código
│   ├── reviews/         # Reseñas de pedidos entregados
│   ├── profile/         # Perfil, direcciones, cambio contraseña
│   └── more/            # Menú "Más" (accesos a Cupones, Eventos, Reservas, Reseñas)
├── navigation/
│   ├── AppNavigator.jsx   # Stack principal (auth gate)
│   ├── AuthStack.jsx      # Pilas de autenticación
│   └── MainTabs.jsx       # 5 tabs: Home, Menú, Sucursales, Más, Perfil
└── shared/
    ├── api/             # authClient.js (AuthService .NET), client.js (Backend Node), service.js
    ├── components/      # Button, Input, LoadingSpinner, QuantityStepper, MapPicker
    ├── constants/       # theme.js, endpoints.js
    ├── store/           # authStore, branchStore, cartStore (Zustand)
    └── utils/           # formatters.js, authUser.js, session.js
```

---

## 🎯 Pantallas / Rutas principales

### Tabs (Bottom Navigation)
| Tab | Icono | Pantalla | Descripción |
|-----|-------|----------|-------------|
| Inicio | home | HomeScreen | Hero + accesos rápidos + menú destacado |
| Menú | coffee | MenuScreen | Productos y combos, búsqueda, categorías |
| Sucursales | map | BranchesScreen | Listado, búsqueda, selección de sucursal |
| Más | grid | MoreScreen | Accesos a Cupones, Eventos, Reservas, Reseñas |
| Perfil | user | ProfileScreen | Datos, direcciones, contraseña, eliminar cuenta |

### Pantallas de Stack
| Pantalla | Descripción |
|----------|-------------|
| Cart | Carrito de compras con cantidad por ítem |
| CheckoutType | Tipo de pedido: TAKEAWAY / DELIVERY |
| CheckoutCoupon | Aplicar código de cupón |
| CheckoutPayment | Datos de tarjeta (simulado) |
| CheckoutBilling | NIT, factura, confirmar pedido |
| Orders | Historial de pedidos del usuario |
| OrderDetail | Detalle de un pedido específico |
| Coupons | Listado de cupones y verificación |
| Events | Solicitudes de eventos |
| Reservations | Reservaciones de mesas |
| Reviews | Reseñas de pedidos |

---

## 🎨 Identidad Visual

| Constante | Valor | Uso |
|-----------|-------|-----|
| primary | `#e11d48` | Botones, headers, acentos |
| primaryDark | `#b91c1c` | Hover/pressed |
| background | `#7f1d1d` | Fondos de auth (oscuro) |
| surface | `#fffaf2` | Tarjetas, formularios (crema) |
| accent | `#a16207` | Labels, textos secundarios |

**Patrón de tarjetas:** `backgroundColor: COLORS.surface`, `borderRadius: 24`, `borderWidth: 1`, `borderColor: COLORS.border`, sombra `SHADOWS.md`.

**Fondo general de listas:** `#f5efe4` (crema claro).

---

## 🛠️ Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia Expo Dev Server |
| `npm run android` | Ejecuta en Android |
| `npm run ios` | Ejecuta en iOS |
| `npm run web` | Ejecuta en web |
| `npm run lint` | Verifica código con ESLint |

---

## 👨‍💻 Proyecto Académico

Proyecto desarrollado como parte del Sexto Semestre de la carrera de Ingeniería en Sistemas en el Instituto Nacional de Educación Básica y Diversificada "Kinal". Sistema de gestión integral de restaurante con arquitectura de microservicios.
