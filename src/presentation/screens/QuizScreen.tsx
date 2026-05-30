// @ts-nocheck
// Quiz — multiple-choice fill-in-the-blank with a combo streak and a mascot
// feedback dock. Eucalyptus design.
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, S, F, R, SHADOW } from '../theme';
import { Hearts, Button } from '../components/UI';
import Pip from '../components/Pip';
import { GetVocabularyUseCase } from '../../application/usecases/VocabularyUseCases';

const UNIT1 = new GetVocabularyUseCase().execute();

export default function QuizScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const canBack = navigation?.canGoBack?.();
  const [qi, setQi] = useState(() => Math.floor(Math.random() * UNIT1.length));
  const [picked, setPicked] = useState(null);
  const [rev, setRev] = useState(false);
  const [combo, setCombo] = useState(0);

  const w = UNIT1[qi];
  const o = useRef({});
  if (o.current.qi !== qi) {
    const wr = UNIT1.filter((_, k) => k !== qi).sort(() => Math.random() - 0.5).slice(0, 3);
    o.current = { qi, all: [...wr, w].sort(() => Math.random() - 0.5) };
  }

  const correct = picked === w.word;
  const choose = (x) => {
    if (rev) return;
    setPicked(x.word);
    setRev(true);
    if (x.word === w.word) setCombo((c) => c + 1);
    else setCombo(0);
  };
  const next = () => {
    setPicked(null);
    setRev(false);
    setQi(Math.floor(Math.random() * UNIT1.length));
  };

  const comboPct = Math.min(100, 30 + combo * 12);
  const parts = w.sentence.split('___');

  return (
    <View style={[S.container, { paddingTop: insets.top + 6, paddingBottom: 0 }]}>
      {/* top: close + progress + hearts */}
      <View style={styles.top}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => (canBack ? navigation.goBack() : null)} disabled={!canBack}>
          <Text style={{ fontSize: 16, color: canBack ? C.ink : C.inkMute }}>✕</Text>
        </TouchableOpacity>
        <View style={styles.progress}>
          <View style={{ width: `${comboPct}%`, height: '100%', backgroundColor: C.leaf, borderRadius: 999 }} />
        </View>
        <Hearts total={3} lost={combo > 0 ? 0 : picked && !correct ? 1 : 0} />
      </View>

      {/* combo bar */}
      <View style={styles.comboRow}>
        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 8 }}>
          <Text style={styles.comboNum}>×{combo}</Text>
          <Text style={styles.comboLabel}>קומבו</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 4 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <View key={i} style={{ width: 14, height: 8, borderRadius: 2, backgroundColor: i < combo ? C.gold : C.hair }} />
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 22, paddingBottom: 16 }} showsVerticalScrollIndicator={false}>
        {/* question card */}
        <View style={styles.card}>
          <Text style={styles.cardKicker}>השלם את המשפט</Text>
          <Text style={styles.stem}>
            {parts[0]}
            <Text style={[styles.blank, rev && { color: correct ? C.leafDeep : C.badInk }]}>{rev ? ` ${w.word} ` : ' _____ '}</Text>
            {parts[1]}
          </Text>
          <Text style={styles.he}>{w.he}</Text>
        </View>

        {/* options */}
        <View style={{ gap: 10, marginTop: 14 }}>
          {o.current.all.map((x, i) => {
            const state = !rev ? 'idle' : x.word === w.word ? 'correct' : x.word === picked ? 'wrong' : 'dim';
            return <Option key={x.word} index={i} word={x} state={state} onPress={() => choose(x)} />;
          })}
        </View>
      </ScrollView>

      {/* feedback dock */}
      {rev && (
        <View style={[styles.dock, { paddingBottom: insets.bottom + 16 }]}>
          <Pip size={64} mood={correct ? 'laughing' : 'sad'} />
          <View style={{ flex: 1 }}>
            <Text style={styles.dockTitle}>{correct ? (combo > 1 ? `מצוין! קומבו ×${combo} ✨` : 'נכון! ✨') : 'כמעט!'}</Text>
            <Text style={styles.dockSub}>"{w.word}" — {w.he}</Text>
          </View>
          <Button title="המשך →" variant="primary" onPress={next} style={{ alignSelf: 'auto', width: 120 }} />
        </View>
      )}
    </View>
  );
}

function Option({ index, word, state, onPress }: any) {
  const cfg = {
    idle: { bg: C.paper, border: C.hair, text: C.ink, glyphBg: C.mist2, glyph: C.inkSoft },
    correct: { bg: C.goodWash, border: C.leafDeep, text: C.leafDeep, glyphBg: 'transparent', glyph: C.leafDeep },
    wrong: { bg: C.badWash, border: C.bad, text: C.badInk, glyphBg: 'transparent', glyph: C.badInk },
    dim: { bg: C.paper, border: C.hair, text: C.inkMute, glyphBg: C.mist2, glyph: C.inkMute },
  }[state];
  const letter = state === 'correct' ? '✓' : state === 'wrong' ? '✕' : String.fromCharCode(65 + index);
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.opt, { backgroundColor: cfg.bg, borderColor: cfg.border, opacity: state === 'dim' ? 0.6 : 1 }]}
    >
      <View style={[styles.optKey, { backgroundColor: cfg.glyphBg, borderColor: cfg.border }]}>
        <Text style={{ color: cfg.glyph, fontFamily: F.uiExtra, fontSize: 13 }}>{letter}</Text>
      </View>
      <Text style={[styles.optEn, { color: cfg.text }]}>{word.word}</Text>
      <Text style={styles.optHe}>{word.he?.split(',')[0]}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row-reverse', alignItems: 'center', gap: 12, paddingHorizontal: 18, paddingBottom: 10 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: C.paper,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.sh1,
  },
  progress: { flex: 1, height: 14, borderRadius: 999, backgroundColor: C.hair, overflow: 'hidden' },
  comboRow: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18 },
  comboNum: { fontFamily: F.display, fontSize: 26, color: C.gold },
  comboLabel: { fontFamily: F.uiBold, fontSize: 11, letterSpacing: 0.5, color: C.inkSoft, textTransform: 'uppercase' },
  card: { backgroundColor: C.paper, borderRadius: R.lg, padding: 18, ...SHADOW.sh1 },
  cardKicker: { fontFamily: F.uiBold, fontSize: 11, letterSpacing: 1, color: C.leaf, textAlign: 'right', textTransform: 'uppercase' },
  stem: { fontFamily: F.ui, fontSize: 19, lineHeight: 28, color: C.ink, marginTop: 8, textAlign: 'left' },
  blank: { backgroundColor: C.mist, color: 'transparent', fontFamily: F.uiBold, borderRadius: 8 },
  he: { fontFamily: F.heBold, fontSize: 14, color: C.lav, marginTop: 10, textAlign: 'right' },
  opt: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14, borderRadius: 16, borderWidth: 1.5, ...SHADOW.sh1 },
  optKey: { width: 28, height: 28, borderRadius: 8, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  optEn: { flex: 1, fontFamily: F.uiBold, fontSize: 16 },
  optHe: { fontFamily: F.he, fontSize: 12, color: C.inkSoft },
  dock: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    backgroundColor: C.mist,
    paddingHorizontal: 18,
    paddingTop: 14,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  dockTitle: { fontFamily: F.uiExtra, fontSize: 16, color: C.leafInk, textAlign: 'right' },
  dockSub: { fontFamily: F.ui, fontSize: 12, color: C.leafDeep, marginTop: 2, textAlign: 'right' },
});
