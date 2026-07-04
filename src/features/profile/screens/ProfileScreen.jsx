import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import { getInitials } from '../../../shared/utils/formatters.js';
import useProfile from '../hooks/useProfile.js';
import EditProfileModal from './EditProfileModal.jsx';
import ChangePasswordModal from './ChangePasswordModal.jsx';
import DeleteAccountModal from './DeleteAccountModal.jsx';
import AddressesModal from './AddressesModal.jsx';

export default function ProfileScreen() {
  const { loading, error, fetchProfile } = useProfile();
  const [profile, setProfile] = useState(null);
  const [editVisible, setEditVisible] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [addressesVisible, setAddressesVisible] = useState(false);

  const loadProfile = async () => {
    const data = await fetchProfile();
    setProfile(data);
  };

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading && !profile) return <LoadingSpinner />;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.brand}>
            <Image source={require('../../../../assets/images/KinalFriedChickenLogo.png')} style={styles.logo} resizeMode="contain" />
            <Text style={styles.brandName}>KINAL FRIED CHICKEN</Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(profile?.UserName, profile?.UserSurname)}</Text>
          </View>
          <Text style={styles.userName}>{profile?.UserName || '—'} {profile?.UserSurname || ''}</Text>

          {error && <Text style={styles.error}>{error}</Text>}

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Feather name="mail" size={14} color={COLORS.accent} />
              <Text style={styles.label}>Correo</Text>
            </View>
            <Text style={styles.value}>{profile?.UserEmail || '—'}</Text>
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Feather name="phone" size={14} color={COLORS.accent} />
              <Text style={styles.label}>Teléfono</Text>
            </View>
            <Text style={styles.value}>{profile?.phone || '—'}</Text>
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Feather name="user" size={14} color={COLORS.accent} />
              <Text style={styles.label}>Rol</Text>
            </View>
            <Text style={styles.value}>{profile?.role || '—'}</Text>
          </View>

          {profile?.addresses && profile.addresses.length > 0 && (
            <View style={styles.field}>
              <View style={styles.labelRow}>
                <Feather name="map-pin" size={14} color={COLORS.accent} />
                <Text style={styles.label}>Direcciones</Text>
              </View>
              {profile.addresses.map((addr, i) => (
                <Text key={i} style={styles.value}>
                  {addr.label}: {addr.address} {addr.isDefault ? '(Principal)' : ''}
                </Text>
              ))}
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.menuItem} onPress={() => setEditVisible(true)}>
          <View style={styles.menuLeft}>
            <Feather name="edit-2" size={18} color={COLORS.accent} />
            <Text style={styles.menuText}>Editar perfil</Text>
          </View>
          <Feather name="chevron-right" size={18} color={COLORS.textLight} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => setAddressesVisible(true)}>
          <View style={styles.menuLeft}>
            <Feather name="map-pin" size={18} color={COLORS.accent} />
            <Text style={styles.menuText}>Direcciones favoritas</Text>
          </View>
          <Feather name="chevron-right" size={18} color={COLORS.textLight} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => setPasswordVisible(true)}>
          <View style={styles.menuLeft}>
            <Feather name="lock" size={18} color={COLORS.accent} />
            <Text style={styles.menuText}>Cambiar contraseña</Text>
          </View>
          <Feather name="chevron-right" size={18} color={COLORS.textLight} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, styles.dangerItem]} onPress={() => setDeleteVisible(true)}>
          <View style={styles.menuLeft}>
            <Feather name="alert-triangle" size={18} color={COLORS.error} />
            <Text style={styles.dangerText}>Eliminar cuenta</Text>
          </View>
          <Feather name="chevron-right" size={18} color={COLORS.error} />
        </TouchableOpacity>
      </ScrollView>

      <EditProfileModal visible={editVisible} onClose={() => setEditVisible(false)} profile={profile} onSaved={loadProfile} />
      <AddressesModal visible={addressesVisible} onClose={() => setAddressesVisible(false)} profile={profile} onSaved={loadProfile} />
      <ChangePasswordModal visible={passwordVisible} onClose={() => setPasswordVisible(false)} />
      <DeleteAccountModal visible={deleteVisible} onClose={() => setDeleteVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5efe4',
  },
  content: {
    padding: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.xl,
    marginBottom: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.md,
  },
  brand: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  logo: {
    width: 120,
    height: 72,
    marginBottom: SPACING.sm,
  },
  brandName: {
    fontSize: FONT_SIZE.xs,
    fontWeight: 'bold',
    color: '#dc2626',
    letterSpacing: 2,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  avatarText: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: 'bold',
    color: '#fff',
  },
  userName: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  field: {
    width: '100%',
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
  menuItem: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  menuText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.text,
    fontWeight: '500',
  },
  dangerItem: {
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  dangerText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.error,
    fontWeight: '500',
  },
});
