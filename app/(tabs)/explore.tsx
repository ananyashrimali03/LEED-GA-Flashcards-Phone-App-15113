import { useCallback } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { questions, Flashcard } from '@/data/questions';
import { useCardStatus } from '@/hooks/use-card-status';
import { AppColors } from '@/constants/theme';

export default function ManageScreen() {
  const { getStatus, resetAll, loading, knownCount, totalCards } =
    useCardStatus(questions.length);

  const handleReset = useCallback(() => {
    Alert.alert(
      'Reset All Progress',
      `This will mark all ${totalCards} cards as "Still Learning". Are you sure?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => resetAll(),
        },
      ]
    );
  }, [resetAll, totalCards]);

  const renderItem = useCallback(
    ({ item }: { item: Flashcard }) => {
      const status = getStatus(item.id);
      const isKnown = status === 'known';
      return (
        <View style={styles.row}>
          <Text style={styles.rowId}>#{item.id}</Text>
          <Text style={styles.rowQuestion} numberOfLines={2}>
            {item.question}
          </Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: isKnown ? AppColors.known : AppColors.stillLearning },
            ]}>
            <Text style={styles.badgeText}>
              {isKnown ? 'Known' : 'Learning'}
            </Text>
          </View>
        </View>
      );
    },
    [getStatus]
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color={AppColors.known} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Manage Cards</Text>

      <View style={styles.header}>
        <View style={styles.statsRow}>
          <Text style={styles.statsText}>
            <Text style={{ color: AppColors.known, fontWeight: '700' }}>
              {knownCount}
            </Text>{' '}
            / {totalCards} Known
          </Text>
        </View>

        <Pressable style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetButtonText}>Reset All Progress</Text>
        </Pressable>
      </View>

      <FlatList
        data={questions}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        extraData={knownCount}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: AppColors.textPrimary,
    textAlign: 'center',
    paddingTop: 8,
    paddingBottom: 4,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 10,
  },
  statsRow: {
    alignItems: 'center',
  },
  statsText: {
    fontSize: 15,
    color: AppColors.textSecondary,
  },
  resetButton: {
    backgroundColor: '#E53935',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.card,
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  rowId: {
    fontSize: 13,
    fontWeight: '700',
    color: AppColors.textSecondary,
    width: 32,
  },
  rowQuestion: {
    flex: 1,
    fontSize: 14,
    color: AppColors.textPrimary,
    lineHeight: 20,
    marginRight: 10,
  },
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    minWidth: 68,
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
