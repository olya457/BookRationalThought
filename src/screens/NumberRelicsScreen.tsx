import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, Image, TouchableOpacity, StyleSheet,
  ScrollView, Dimensions, Share, Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RELIC_LEVELS, RelicLevel, RelicQuestion } from '../data/numberRelics';

const { width, height } = Dimensions.get('window');
const isSmall = height < 700;
const BG = '#7A130F';

type ResultState = 'idle' | 'correct' | 'wrong';

export default function NumberRelicsScreen(): React.JSX.Element {
  const insets   = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [phase, setPhase]                 = useState<'intro' | 'game'>('intro');
  const [levelIndex, setLevelIndex]       = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [selected, setSelected]           = useState<string | null>(null);
  const [result, setResult]               = useState<ResultState>('idle');
  const [savedLevelIndex, setSavedLevelIndex]       = useState<number>(0);
  const [savedQuestionIndex, setSavedQuestionIndex] = useState<number>(0);

  const hasSaved = savedLevelIndex > 0 || savedQuestionIndex > 0;

  const level: RelicLevel       = RELIC_LEVELS[levelIndex % RELIC_LEVELS.length];
  const question: RelicQuestion = level.questions[questionIndex % level.questions.length];

  const fadeIn = (): void => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1, duration: 350, useNativeDriver: true,
    }).start();
  };

  useEffect(() => { fadeIn(); }, [phase, questionIndex, levelIndex]);

  const handleSelect = (opt: string): void => {
    if (result !== 'idle') return;
    setSelected(opt);
    setResult(opt === question.answer ? 'correct' : 'wrong');
  };

  const handleNext = (): void => {
    const nextQ = questionIndex + 1;
    if (nextQ < level.questions.length) {
      setQuestionIndex(nextQ);
      setSavedQuestionIndex(nextQ);
      setSavedLevelIndex(levelIndex);
    } else {
      const newL = levelIndex + 1;
      setLevelIndex(newL);
      setQuestionIndex(0);
      setSavedLevelIndex(newL);
      setSavedQuestionIndex(0);
    }
    setSelected(null);
    setResult('idle');
  };

  const handleRetry = (): void => {
    setSelected(null);
    setResult('idle');
  };

  const handleShare = async (): Promise<void> => {
    await Share.share({ message: 'Number Relics — Unlock the Logic!' });
  };

  const handleContinue = (): void => {
    setLevelIndex(savedLevelIndex);
    setQuestionIndex(savedQuestionIndex);
    setSelected(null);
    setResult('idle');
    setPhase('game');
  };

  const handleStartNew = (): void => {
    setLevelIndex(0);
    setQuestionIndex(0);
    setSavedLevelIndex(0);
    setSavedQuestionIndex(0);
    setSelected(null);
    setResult('idle');
    setPhase('game');
  };

  const handleExit = (): void => {
    setSavedLevelIndex(levelIndex);
    setSavedQuestionIndex(questionIndex);
    setPhase('intro');
    setSelected(null);
    setResult('idle');
  };

  if (phase === 'intro') {
    const savedLevelName =
      RELIC_LEVELS[savedLevelIndex % RELIC_LEVELS.length].levelName;
    const savedQ     = savedQuestionIndex + 1;
    const savedTotal =
      RELIC_LEVELS[savedLevelIndex % RELIC_LEVELS.length].questions.length;

    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Animated.ScrollView
          style={{ opacity: fadeAnim }}
          contentContainerStyle={[
            styles.introScroll,
            { paddingTop: 60, paddingBottom: insets.bottom + 80 },
          ]}
          showsVerticalScrollIndicator={false}
        >
        
          <Text style={styles.header}>Number Relics</Text>

          <Image
            source={require('../assets/book_closed.png')}
            style={styles.introImage}
            resizeMode="contain"
          />

          <Text style={styles.introDesc}>
            Sequences may seem random at first glance.{'\n'}
            Look closer — every step follows a rule.{'\n'}
            Find the structure before it reveals itself.
          </Text>

          {hasSaved && (
            <View style={styles.savedBadge}>
              <Text style={styles.savedBadgeText}>
                {savedLevelName} · Q{savedQ}/{savedTotal}
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.startBtn}
            onPress={hasSaved ? handleContinue : handleStartNew}
          >
            <Text style={styles.startBtnText}>
              {hasSaved ? 'Continue' : 'Start Analysis'}
            </Text>
          </TouchableOpacity>

          {hasSaved && (
            <TouchableOpacity
              style={[styles.startBtn, styles.startBtnSecondary]}
              onPress={handleStartNew}
            >
              <Text style={styles.startBtnText}>Start from Beginning</Text>
            </TouchableOpacity>
          )}
        </Animated.ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>

      <View style={styles.topRow}>
        <TouchableOpacity onPress={handleExit}>
          <Text style={styles.exitText}>Exit</Text>
        </TouchableOpacity>
        <Text style={styles.header}>Number Relics</Text>
        <View style={styles.dots}>
          {RELIC_LEVELS.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === levelIndex % RELIC_LEVELS.length && styles.dotActive,
              ]}
            />
          ))}
        </View>
      </View>

      <Text style={styles.levelLabel}>
        {level.levelName} · Q{questionIndex + 1}/{level.questions.length}
      </Text>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: 60, paddingBottom: insets.bottom + 80 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim }}>


          <View style={styles.sequenceCard}>
            <Text style={styles.sequenceText}>{question.sequence}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.options}>
            {question.options.map((opt) => {
              let bg = '#C8840A';
              if (selected === opt) bg = result === 'correct' ? '#2E7D32' : '#B71C1C';
              return (
                <TouchableOpacity
                  key={opt}
                  style={[styles.optionBtn, { backgroundColor: bg }]}
                  onPress={() => handleSelect(opt)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.optionText}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

   
          <View style={styles.bookWrapper}>
            <Image
              source={require('../assets/book_open_dark.png')}
              style={styles.bookImage}
              resizeMode="contain"
            />
          </View>

   
          {result === 'correct' && (
            <View style={[styles.resultCard, { backgroundColor: '#1B5E20' }]}>
              <Text style={styles.resultTitle}>Level Complete</Text>
              <Text style={styles.resultSub}>
                ✔ {question.answer} — Every step aligned.
              </Text>
              <View style={styles.resultBtns}>
                <TouchableOpacity onPress={handleShare}>
                  <Text style={styles.resultAction}>⬆</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn} onPress={handleNext}>
                  <Text style={styles.actionBtnText}>Next Level ▶</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {result === 'wrong' && (
            <View style={[styles.resultCard, { backgroundColor: '#4E342E' }]}>
              <Text style={styles.resultTitle}>Incorrect Path</Text>
              <Text style={styles.resultSub}>Recheck the sequence.</Text>
              <View style={styles.resultBtns}>
                <TouchableOpacity onPress={handleShare}>
                  <Text style={styles.resultAction}>⬆</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn} onPress={handleRetry}>
                  <Text style={styles.actionBtnText}>Try Again</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container:         { flex: 1, backgroundColor: BG },
  topRow:            {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  exitText:          { color: '#D4A96A', fontSize: isSmall ? 12 : 14, fontWeight: '600' },
  header:            {
    fontSize: isSmall ? 15 : 18,
    fontWeight: '700',
    color: '#FFF8E1',
    textAlign: 'center',
    paddingHorizontal: 8,
    paddingVertical: isSmall ? 8 : 12,
  },
  levelLabel:        {
    textAlign: 'center',
    color: '#D4A96A',
    fontSize: isSmall ? 11 : 12,
    marginBottom: 4,
  },
  dots:              { flexDirection: 'row', gap: 4, flexWrap: 'wrap', maxWidth: 80 },
  dot:               { width: 6, height: 6, borderRadius: 3, backgroundColor: '#6D3B2A' },
  dotActive:         { backgroundColor: '#FF6B35' },

  scroll:            { paddingHorizontal: isSmall ? 14 : 20 },

  introScroll:       {
    paddingHorizontal: isSmall ? 16 : 32,
    alignItems: 'center',
    gap: isSmall ? 14 : 20,
  },


  sequenceCard:      {
    backgroundColor: '#F5E6C8',
    borderRadius: 12,
    paddingVertical: isSmall ? 16 : 22,
    alignItems: 'center',
  },
  sequenceText:      {
    fontSize: isSmall ? 17 : 20,
    fontWeight: '700',
    color: '#3E1F0A',
    letterSpacing: 1,
    paddingHorizontal: 12,
    textAlign: 'center',
  },

  divider:           { height: 16 },

  options:           { gap: 10 },
  optionBtn:         {
    paddingVertical: isSmall ? 13 : 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  optionText:        { fontSize: isSmall ? 14 : 16, fontWeight: '700', color: '#FFF8E1' },


  bookWrapper:       { alignItems: 'center', marginTop: 16 },
  bookImage:         {
    width: isSmall ? width * 0.38 : width * 0.42,
    height: isSmall ? width * 0.28 : width * 0.32,
  },


  resultCard:        { borderRadius: 12, padding: isSmall ? 14 : 18, gap: 6, marginTop: 16 },
  resultTitle:       { fontSize: isSmall ? 15 : 17, fontWeight: '700', color: '#FFF8E1' },
  resultSub:         { fontSize: isSmall ? 12 : 13, color: '#D4C5A9' },
  resultBtns:        { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 8 },
  resultAction:      { fontSize: 20, color: '#FFF8E1' },
  actionBtn:         {
    backgroundColor: '#C8840A',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  actionBtnText:     { color: '#FFF8E1', fontWeight: '700', fontSize: isSmall ? 13 : 14 },

  introImage:        {
    width: isSmall ? width * 0.42 : width * 0.50,
    height: isSmall ? width * 0.42 : width * 0.50,
  },
  introDesc:         {
    fontSize: isSmall ? 13 : 14,
    color: '#D4A96A',
    textAlign: 'center',
    lineHeight: 22,
  },
  savedBadge:        {
    backgroundColor: '#6D3B2A',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  savedBadgeText:    { color: '#D4A96A', fontSize: 13, fontWeight: '600' },
  startBtn:          {
    backgroundColor: '#C8840A',
    paddingHorizontal: 36,
    paddingVertical: isSmall ? 12 : 14,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: '#A0620A',
    width: width * 0.65,
    alignItems: 'center',
  },
  startBtnSecondary: { backgroundColor: '#6D3B2A', marginTop: 10 },
  startBtnText:      { color: '#FFF8E1', fontWeight: '700', fontSize: isSmall ? 14 : 16 },
});