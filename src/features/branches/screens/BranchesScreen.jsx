import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import { useBranchStore } from '../../../shared/store/branchStore.js';
import useBranches from '../hooks/useBranches.js';
import BranchCard from '../components/BranchCard.jsx';
import BranchDetailModal from './BranchDetailModal.jsx';

export default function BranchesScreen() {
  const { branches, loading, error, search, setSearch, category, setCategory, categories } = useBranches();
  const selectedBranch = useBranchStore((s) => s.selectedBranch);
  const [detailBranch, setDetailBranch] = useState(null);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {selectedBranch && (
          <View style={styles.activeBanner}>
            <Feather name="check-circle" size={16} color={COLORS.primary} />
            <Text style={styles.activeBannerText}>Sucursal activa: {selectedBranch.name} — Zona {selectedBranch.zone}</Text>
          </View>
        )}

        <Input
          placeholder="Buscar por nombre o dirección..."
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsContainer}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, category === cat && styles.chipActive]}
              onPress={() => setCategory(cat)}
            >
              <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : branches.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="search" size={48} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No hay sucursales que coincidan con tu búsqueda</Text>
          </View>
        ) : (
          branches.map((branch) => (
            <BranchCard
              key={branch._id}
              branch={branch}
              isSelected={selectedBranch?._id === branch._id}
              onPress={() => setDetailBranch(branch)}
            />
          ))
        )}
      </ScrollView>

      <BranchDetailModal visible={!!detailBranch} onClose={() => setDetailBranch(null)} branch={detailBranch} />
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
  activeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    ...SHADOWS.sm,
  },
  activeBannerText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.primary,
    flex: 1,
  },
  chipsContainer: {
    marginBottom: SPACING.md,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.text,
    fontWeight: '500',
  },
  chipTextActive: {
    color: '#fff',
  },
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
  empty: {
    alignItems: 'center',
    marginTop: SPACING.xxl,
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textLight,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
});
