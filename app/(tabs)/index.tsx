import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

import { questions } from '@/data/questions';
import { useCardStatus } from '@/hooks/use-card-status';
import { AppColors } from '@/constants/theme';

type FilterMode = 'all' | 'stillLearning';

export default function StudyScreen() {
  const { getStatus, setStatus, loading, knownCount, totalCards } =
    useCardStatus(questions.length);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [filter, setFilter] = useState<FilterMode>('all');

  const flipProgress = useSharedValue(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredCards = useMemo(() => {
    if (filter === 'all') return questions;
    return questions.filter((q) => getStatus(q.id) !== 'known');
  }, [filter, getStatus]);

  const currentCard = filteredCards[currentIndex] ?? filteredCards[0];

  useEffect(() => {
    if (currentIndex >= filteredCards.length && filteredCards.length > 0) {
      setCurrentIndex(filteredCards.length - 1);
    }
  }, [filteredCards.length, currentIndex]);

  const flipCard = useCallback(() => {
    const next = isFlipped ? 0 : 1;
    flipProgress.value = withTiming(next, { duration: 300 });
    setIsFlipped(!isFlipped);
  }, [isFlipped, flipProgress]);

  const resetFlip = useCallback(() => {
    flipProgress.value = withTiming(0, { duration: 200 });
    setIsFlipped(false);
  }, [flipProgress]);

  const goNext = useCallback(() => {
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex((i) => i + 1);
      resetFlip();
    }
  }, [currentIndex, filteredCards.length, resetFlip]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      resetFlip();
    }
  }, [currentIndex, resetFlip]);

  const handleMark = useCallback(
    (status: 'known' | 'stillLearning') => {
      if (!currentCard) return;
      setStatus(currentCard.id, status);
    },
    [currentCard, setStatus]
  );

  const frontStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [0, 180]);
    return {
      transform: [{ perspective: 1000 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden' as const,
    };
  });

  const backStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [180, 360]);
    return {
      transform: [{ perspective: 1000 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden' as const,
    };
  });

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color={AppColors.known} />
      </SafeAreaView>
    );
  }

  if (filteredCards.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.emptyText}>
          {filter === 'stillLearning'
            ? 'All cards marked as Known! Switch filter to "All Cards" to review.'
            : 'No cards available.'}
        </Text>
        <Pressable
          style={styles.filterButton}
          onPress={() => setFilter('all')}>
          <Text style={styles.filterButtonText}>Show All Cards</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const cardStatus = currentCard ? getStatus(currentCard.id) : 'stillLearning';

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.progress}>
        Card {currentIndex + 1} of {filteredCards.length}
        {filter === 'all' ? '' : ' (filtered)'}
      </Text>
      <Text style={styles.knownCounter}>
        {knownCount} / {totalCards} Known
      </Text>

      {/* Filter Toggle */}
      <View style={styles.filterRow}>
        <Pressable
          style={[
            styles.filterTab,
            filter === 'all' && styles.filterTabActive,
          ]}
          onPress={() => {
            setFilter('all');
            setCurrentIndex(0);
            resetFlip();
          }}>
          <Text
            style={[
              styles.filterTabText,
              filter === 'all' && styles.filterTabTextActive,
            ]}>
            All Cards
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.filterTab,
            filter === 'stillLearning' && styles.filterTabActive,
          ]}
          onPress={() => {
            setFilter('stillLearning');
            setCurrentIndex(0);
            resetFlip();
          }}>
          <Text
            style={[
              styles.filterTabText,
              filter === 'stillLearning' && styles.filterTabTextActive,
            ]}>
            Still Learning
          </Text>
        </Pressable>
      </View>

      {/* Flashcard */}
      <Pressable style={styles.cardWrapper} onPress={flipCard}>
        <Animated.View style={[styles.card, frontStyle]}>
          <Text style={styles.cardLabel}>QUESTION</Text>
          <ScrollView
            style={styles.cardScroll}
            contentContainerStyle={styles.cardScrollContent}
            showsVerticalScrollIndicator={false}>
            <Text style={styles.questionText}>{currentCard.question}</Text>
          </ScrollView>
          <Text style={styles.tapHint}>Tap to reveal answer</Text>
        </Animated.View>
        <Animated.View style={[styles.card, styles.cardBack, backStyle]}>
          <Text style={styles.cardLabel}>ANSWER</Text>
          <ScrollView
            style={styles.cardScroll}
            contentContainerStyle={styles.cardScrollContent}
            showsVerticalScrollIndicator={false}>
            <Text style={styles.answerText}>{currentCard.answer}</Text>
          </ScrollView>
          <Text style={styles.tapHint}>Tap to see question</Text>
        </Animated.View>
      </Pressable>

      {/* Navigation Arrows */}
      <View style={styles.navRow}>
        <Pressable
          style={[styles.arrowButton, currentIndex === 0 && styles.arrowDisabled]}
          onPress={goPrev}
          disabled={currentIndex === 0}>
          <Text style={styles.arrowText}>{'<'}</Text>
        </Pressable>

        <View style={styles.statusBadge}>
          <Text
            style={[
              styles.statusBadgeText,
              { color: cardStatus === 'known' ? AppColors.known : AppColors.stillLearning },
            ]}>
            {cardStatus === 'known' ? 'Known' : 'Still Learning'}
          </Text>
        </View>

        <Pressable
          style={[
            styles.arrowButton,
            currentIndex === filteredCards.length - 1 && styles.arrowDisabled,
          ]}
          onPress={goNext}
          disabled={currentIndex === filteredCards.length - 1}>
          <Text style={styles.arrowText}>{'>'}</Text>
        </Pressable>
      </View>

      {/* Mark Buttons */}
      <View style={styles.buttonRow}>
        <Pressable
          style={[styles.markButton, { backgroundColor: AppColors.known }]}
          onPress={() => handleMark('known')}>
          <Text style={styles.markButtonText}>Known</Text>
        </Pressable>
        <Pressable
          style={[styles.markButton, { backgroundColor: AppColors.stillLearning }]}
          onPress={() => handleMark('stillLearning')}>
          <Text style={styles.markButtonText}>Still Learning</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const CARD_HEIGHT = 340;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  progress: {
    fontSize: 14,
    color: AppColors.textSecondary,
    marginBottom: 2,
  },
  knownCounter: {
    fontSize: 13,
    color: AppColors.known,
    fontWeight: '600',
    marginBottom: 8,
  },
  filterRow: {
    flexDirection: 'row',
    backgroundColor: AppColors.border,
    borderRadius: 10,
    padding: 3,
    marginBottom: 16,
  },
  filterTab: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  filterTabActive: {
    backgroundColor: AppColors.card,
  },
  filterTabText: {
    fontSize: 14,
    color: AppColors.textSecondary,
    fontWeight: '500',
  },
  filterTabTextActive: {
    color: AppColors.textPrimary,
    fontWeight: '700',
  },
  cardWrapper: {
    width: '100%',
    height: CARD_HEIGHT,
    marginBottom: 16,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: CARD_HEIGHT,
    backgroundColor: AppColors.card,
    borderRadius: 16,
    paddingTop: 36,
    paddingBottom: 36,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardScroll: {
    flex: 1,
    width: '100%',
  },
  cardScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBack: {
    backgroundColor: '#F0FFF0',
  },
  cardLabel: {
    position: 'absolute',
    top: 14,
    left: 20,
    fontSize: 11,
    fontWeight: '700',
    color: AppColors.textSecondary,
    letterSpacing: 1,
  },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: AppColors.textPrimary,
    lineHeight: 26,
  },
  answerText: {
    fontSize: 16,
    textAlign: 'center',
    color: AppColors.textPrimary,
    lineHeight: 24,
  },
  tapHint: {
    position: 'absolute',
    bottom: 14,
    fontSize: 12,
    color: AppColors.textSecondary,
    fontStyle: 'italic',
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
  },
  arrowButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: AppColors.card,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  arrowDisabled: {
    opacity: 0.3,
  },
  arrowText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: AppColors.textPrimary,
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: AppColors.card,
  },
  statusBadgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  markButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  markButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  emptyText: {
    fontSize: 16,
    color: AppColors.textSecondary,
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  filterButton: {
    backgroundColor: AppColors.known,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  filterButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
