// @ts-nocheck
import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, S, SHADOW } from '../theme';
import { Head, Meter, Press, Bob } from '../components/UI';
import Pip from '../components/Pip';
import { GetVocabularyUseCase } from '../../application/usecases/VocabularyUseCases';

const UNIT1 = new GetVocabularyUseCase().execute();

export default function FlashcardsScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const learned = new Set([0, 1, 2, 5, 12, 21, 36]);
  const w = UNIT1[i];

  // flip spring
  const flipA = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(flipA, {
      toValue: flip ? 1 : 0,
      useNativeDriver: true,
      friction: 9,
      tension: 50,
    }).start();
  }, [flip, flipA]);

  const frontRot = flipA.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backRot = flipA.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });
  const frontOpacity = flipA.interpolate({ inputRange: [0, 0.5, 0.5, 1], outputRange: [1, 1, 0, 0] });
  const backOpacity = flipA.interpolate({ inputRange: [0, 0.5, 0.5, 1], outputRange: [0, 0, 1, 1] });

  const next = (knew) => {
    setFlip(false);
    setTimeout(() => setI((p) => (p + 1) % UNIT1.length), 200);
  };

  return (
    <View style={[S.container, { paddingHorizontal: 18, paddingTop: insets.top + 8, paddingBottom: insets.bottom + 12 }]}>
      <Head
        kicker="יחידה 01 · כרטיסיות"
        title={`${i + 1} / ${UNIT1.length}`}
        onBack={() => navigation.goBack()}
      />

      <Meter pct={((i + 1) / UNIT1.length) * 100} height={6} />

      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => setFlip((f) => !f)}
        style={styles.cardWrap}
      >
        {/* Front */}
        <Animated.View
          style={[
            S.glassStrong,
            styles.face,
            { transform: [{ rotateY: frontRot }], opacity: frontOpacity },
          ]}
        >
          <Text style={styles.corner}>{String(i + 1).padStart(2, '0')}</Text>
          {learned.has(i) ? <Text style={styles.ok}>✓ נלמד</Text> : null}
          <View style={{ position: 'absolute', top: -22, alignSelf: 'center' }}>
            <Bob distance={4}>
              <Pip size={56} mood="wink" />
            </Bob>
          </View>
          <View style={styles.pos}>
            <Text style={styles.posText}>{w.pos}</Text>
          </View>
          <Text style={styles.word}>{w.word}</Text>
          <Text style={styles.hint}>הקש להפיכה ⟳</Text>
        </Animated.View>

        {/* Back */}
        <Animated.View
          style={[
            S.glassStrong,
            styles.face,
            styles.faceBack,
            { transform: [{ rotateY: backRot }], opacity: backOpacity },
          ]}
        >
          <View style={styles.pos}>
            <Text style={styles.posText}>תרגום</Text>
          </View>
          <Text style={[styles.word, { fontSize: 30 }]}>{w.he}</Text>
          <Text style={styles.def}>{w.def}</Text>
          <View style={styles.eg}>
            <Text style={styles.egText}>"{w.sentence.replace('___', w.answer)}"</Text>
          </View>
        </Animated.View>
      </TouchableOpacity>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 22 }}>
        <Press
          onPress={() => next(false)}
          style={[styles.fcBtn, { borderWidth: 1.5, borderColor: 'rgba(108,92,231,0.2)' }]}
        >
          <Text style={{ color: C.sub, fontWeight: '800', fontSize: 15 }}>↻ שוב</Text>
        </Press>
        <Press
          onPress={() => next(true)}
          style={[styles.fcBtn, { backgroundColor: C.primary, ...SHADOW.primary }]}
        >
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15 }}>✓ ידעתי</Text>
        </Press>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardWrap: {
    width: '100%',
    height: 330,
    marginTop: 28,
  },
  face: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backfaceVisibility: 'hidden',
  },
  faceBack: {},
  corner: {
    position: 'absolute',
    top: 16,
    left: 18,
    fontSize: 13,
    fontWeight: '800',
    color: C.faint,
  },
  ok: {
    position: 'absolute',
    top: 16,
    right: 18,
    fontSize: 10.5,
    fontWeight: '800',
    color: '#1B7A4D',
    backgroundColor: 'rgba(61,214,140,0.18)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
  },
  pos: {
    backgroundColor: 'rgba(108,92,231,0.12)',
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 4,
    marginBottom: 8,
  },
  posText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: C.primary,
    textTransform: 'uppercase',
  },
  word: {
    fontSize: 34,
    fontWeight: '800',
    color: C.ink,
    marginTop: 8,
    marginBottom: 12,
    textAlign: 'center',
  },
  hint: {
    position: 'absolute',
    bottom: 18,
    fontSize: 11.5,
    color: C.faint,
    fontWeight: '700',
  },
  def: {
    fontSize: 13.5,
    color: C.sub,
    fontWeight: '600',
    textAlign: 'center',
    marginHorizontal: 16,
    marginBottom: 14,
    lineHeight: 19,
  },
  eg: {
    backgroundColor: 'rgba(108,92,231,0.10)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginHorizontal: 8,
  },
  egText: {
    fontSize: 12.5,
    color: C.sub,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  fcBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
