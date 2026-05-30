// @ts-nocheck
// Flashcards — 3D flip card with CEF/pos chip, mascot reaction dock, leaf
// progress segments, hearts, and an Anki-style confidence rating row.
import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, S, F, R, SHADOW } from '../theme';
import { Hearts } from '../components/UI';
import Pip from '../components/Pip';
import { GetVocabularyUseCase } from '../../application/usecases/VocabularyUseCases';

const UNIT1 = new GetVocabularyUseCase().execute();
const TOTAL = 20;
const DONE = 7;

const RATINGS = [
  { id: 'known', he: 'ידעתי', ic: '✓', bg: C.mist, fg: C.leafDeep },
  { id: 'unknown', he: 'לא ידעתי', ic: '✕', bg: '#FCEBE2', fg: '#A8492C' },
];

export default function FlashcardsScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const canBack = navigation?.canGoBack?.();
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const w = UNIT1[i];

  const flipA = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(flipA, { toValue: flip ? 1 : 0, useNativeDriver: true, friction: 9, tension: 50 }).start();
  }, [flip, flipA]);

  const frontRot = flipA.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backRot = flipA.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });
  const frontOpacity = flipA.interpolate({ inputRange: [0, 0.5, 0.5, 1], outputRange: [1, 1, 0, 0] });
  const backOpacity = flipA.interpolate({ inputRange: [0, 0.5, 0.5, 1], outputRange: [0, 0, 1, 1] });

  const rate = () => {
    setFlip(false);
    setTimeout(() => setI((p) => (p + 1) % UNIT1.length), 220);
  };

  // example sentence with the answer highlighted
  const parts = w.sentence.split('___');

  return (
    <View style={[S.container, { paddingTop: insets.top + 6, paddingBottom: insets.bottom + 12 }]}>
      {/* header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => (canBack ? navigation.goBack() : null)}
          disabled={!canBack}
        >
          <Text style={{ fontSize: 18, color: canBack ? C.ink : C.inkMute }}>→</Text>
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <Text style={S.kicker}>כרטיסים · יחידה 1</Text>
          <Text style={styles.headSub}>מסע · {i + 1} מתוך {TOTAL}</Text>
        </View>
        <Hearts total={5} lost={1} />
      </View>

      {/* leaf progress segments */}
      <View style={styles.segments}>
        {Array.from({ length: TOTAL }).map((_, k) => (
          <View
            key={k}
            style={{
              flex: 1,
              height: 6,
              borderRadius: 999,
              backgroundColor: k < DONE ? C.leaf : k === DONE ? C.gold : C.hair,
            }}
          />
        ))}
      </View>

      {/* card */}
      <TouchableOpacity activeOpacity={0.92} onPress={() => setFlip((f) => !f)} style={styles.cardWrap}>
        {/* stacked cards behind */}
        <View style={[styles.ghost, { transform: [{ translateY: 8 }, { scale: 0.95 }], opacity: 0.4 }]} />
        <View style={[styles.ghost, { transform: [{ translateY: 4 }, { scale: 0.97 }], opacity: 0.65 }]} />

        {/* FRONT */}
        <Animated.View style={[styles.face, { transform: [{ rotateY: frontRot }], opacity: frontOpacity }]}>
          <View style={styles.cardTop}>
            <View style={[styles.chip, { backgroundColor: C.mist }]}>
              <Text style={[styles.chipText, { color: C.leafDeep }]}>B2 · {w.pos}</Text>
            </View>
          </View>
          <View style={styles.cardCenter}>
            <Text style={styles.word}>{w.word}</Text>
            <View style={[styles.pronounce]}>
              <Text style={styles.pronounceText}>🔊 השמע</Text>
            </View>
          </View>
          <Text style={styles.flipHint}>הקש להפיכה</Text>
        </Animated.View>

        {/* BACK */}
        <Animated.View style={[styles.face, styles.faceBack, { transform: [{ rotateY: backRot }], opacity: backOpacity }]}>
          <Text style={styles.he}>{w.he}</Text>
          <View style={{ marginTop: 4 }}>
            <Text style={styles.metaLabel}>DEFINITION</Text>
            <Text style={styles.def}>{w.def}</Text>
          </View>
          <View style={styles.example}>
            <Text style={styles.metaLabel}>EXAMPLE</Text>
            <Text style={styles.exampleText}>
              {parts[0]}
              <Text style={styles.mark}>{w.answer}</Text>
              {parts[1]}
            </Text>
          </View>
        </Animated.View>
      </TouchableOpacity>

      {/* mascot reaction dock */}
      <View style={styles.dock}>
        <Pip size={48} mood={flip ? 'thumbsup' : 'thinking'} />
        <Text style={styles.dockText}>
          {flip ? 'ידעת את המילה?' : 'נסה להיזכר. הפוך כשתהיה מוכן.'}
        </Text>
      </View>

      {/* Anki rating row */}
      <View style={styles.ratingRow}>
        {RATINGS.map((r) => (
          <TouchableOpacity key={r.id} onPress={rate} activeOpacity={0.85} style={[styles.rating, { backgroundColor: r.bg }]}>
            <Text style={[styles.ratingIc, { color: r.fg }]}>{r.ic}</Text>
            <Text style={[styles.ratingHe, { color: r.fg }]}>{r.he}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 4,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: C.paper,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.sh1,
  },
  headSub: { fontFamily: F.uiBold, fontSize: 14, color: C.ink, marginTop: 2 },
  segments: { flexDirection: 'row', gap: 4, paddingHorizontal: 22, paddingTop: 8, paddingBottom: 6 },
  cardWrap: { marginHorizontal: 24, marginTop: 10, height: 360 },
  ghost: {
    position: 'absolute',
    top: 24,
    left: 12,
    right: 12,
    height: 320,
    borderRadius: R.xl,
    backgroundColor: C.paper,
    ...SHADOW.sh1,
  },
  face: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 26,
    backgroundColor: C.paper,
    padding: 24,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
    ...SHADOW.sh3,
  },
  faceBack: { backgroundColor: C.lavMist },
  cardTop: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' },
  chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: R.pill },
  chipText: { fontFamily: F.uiBold, fontSize: 12 },
  cardCenter: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  word: { fontFamily: F.display, fontSize: 50, color: C.ink, letterSpacing: -1 },
  pronounce: {
    marginTop: 14,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: R.pill,
    backgroundColor: C.lavMist,
  },
  pronounceText: { fontFamily: F.uiBold, fontSize: 13, color: C.lavDeep },
  flipHint: { position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center', fontFamily: F.ui, fontSize: 12, color: C.inkSoft },
  he: { fontFamily: F.heExtra, fontSize: 28, color: C.lavDeep, textAlign: 'right' },
  metaLabel: { fontFamily: F.uiBold, fontSize: 10, letterSpacing: 1, color: C.leaf },
  def: { fontFamily: F.ui, fontSize: 14, color: C.ink2, lineHeight: 20, marginTop: 2 },
  example: { backgroundColor: C.mist2, padding: 12, borderRadius: 14, marginTop: 12 },
  exampleText: { fontFamily: F.ui, fontSize: 13, color: C.ink2, lineHeight: 19, marginTop: 2 },
  mark: { backgroundColor: C.goldSoft, color: C.leafInk, fontFamily: F.uiBold },
  dock: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    alignSelf: 'center',
    marginTop: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: C.paper,
    ...SHADOW.sh1,
  },
  dockText: { fontFamily: F.ui, fontSize: 13, color: C.ink2, textAlign: 'right', maxWidth: 220 },
  ratingRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 20, paddingTop: 16 },
  rating: { flex: 1, flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, borderRadius: 16, ...SHADOW.sh1 },
  ratingIc: { fontFamily: F.uiExtra, fontSize: 18 },
  ratingHe: { fontFamily: F.uiExtra, fontSize: 16 },
});
