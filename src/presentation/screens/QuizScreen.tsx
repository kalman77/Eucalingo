// @ts-nocheck
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, S, SHADOW } from '../theme';
import { Head, Press, GlassCard } from '../components/UI';
import Pip from '../components/Pip';
import { GetVocabularyUseCase } from '../../application/usecases/VocabularyUseCases';

const UNIT1 = new GetVocabularyUseCase().execute();

export default function QuizScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const [qi, setQi] = useState(() => Math.floor(Math.random() * UNIT1.length));
  const [picked, setPicked] = useState(null);
  const [rev, setRev] = useState(false);
  const [combo, setCombo] = useState(0);

  const w = UNIT1[qi];
  const o = useRef({});
  if (o.current.qi !== qi) {
    const wr = UNIT1.filter((_, k) => k !== qi)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((x) => x.word);
    o.current = { qi, all: [...wr, w.word].sort(() => Math.random() - 0.5) };
  }

  const choose = (x) => {
    if (rev) return;
    setPicked(x);
    setRev(true);
    if (x === w.word) setCombo((c) => c + 1);
    else setCombo(0);
  };

  const next = () => {
    setPicked(null);
    setRev(false);
    setQi(Math.floor(Math.random() * UNIT1.length));
  };

  const correct = picked === w.word;

  return (
    <View style={[S.container, { paddingHorizontal: 18, paddingTop: insets.top + 8, paddingBottom: insets.bottom + 12, flex: 1 }]}>
      <Head
        kicker="יחידה 01 · תרגול"
        title={combo > 1 ? `🔥 קומבו ×${combo}` : 'תרגול אוצר מילים'}
        onBack={() => navigation.goBack()}
      />

      <GlassCard style={styles.stem}>
        <Text style={styles.stemTag}>השלם את המילה</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
          {w.sentence.split('___').map((p, i, a) => (
            <React.Fragment key={i}>
              <Text style={styles.stemText}>{p}</Text>
              {i < a.length - 1 && (
                <View
                  style={[
                    styles.blank,
                    {
                      borderColor: rev ? (correct ? C.ok : C.no) : C.primary,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: rev ? C.ink : 'transparent',
                      fontWeight: '800',
                      fontSize: 16,
                    }}
                  >
                    {rev ? w.word : '____'}
                  </Text>
                </View>
              )}
            </React.Fragment>
          ))}
        </View>
        <Text style={styles.stemHe}>{w.he}</Text>
      </GlassCard>

      <View style={styles.optList}>
        {o.current.all.map((x, i) => {
          const state = rev ? (x === w.word ? 'ok' : x === picked ? 'no' : 'dim') : 'idle';
          const m = {
            idle: { bd: 'rgba(108,92,231,0.2)', fg: C.ink },
            ok: { bd: C.ok, fg: '#1B7A4D' },
            no: { bd: C.no, fg: '#C23B57' },
            dim: { bd: 'rgba(108,92,231,0.12)', fg: C.faint },
          }[state];
          return (
            <Press
              key={x}
              glass
              onPress={() => choose(x)}
              style={[styles.opt, { borderColor: m.bd, borderWidth: 1.5 }]}
            >
              <View style={[styles.optKey, { borderColor: m.bd }]}>
                <Text style={{ color: m.fg, fontWeight: '800' }}>
                  {String.fromCharCode(65 + i)}
                </Text>
              </View>
              <Text style={{ flex: 1, fontSize: 14.5, fontWeight: '600', color: m.fg }}>
                {x}
              </Text>
              {state === 'ok' && <Text style={{ color: m.fg, fontWeight: '800' }}>✓</Text>}
              {state === 'no' && <Text style={{ color: m.fg, fontWeight: '800' }}>✕</Text>}
            </Press>
          );
        })}
      </View>

      {rev && (
        <>
          <GlassCard style={[styles.reveal, { borderColor: correct ? C.ok : C.no, borderWidth: 1.5 }]}>
            <Pip size={48} mood={correct ? 'celebrate' : 'sad'} />
            <View style={{ flex: 1, alignItems: 'flex-end', paddingHorizontal: 10 }}>
              <Text
                style={{
                  fontWeight: '800',
                  color: correct ? '#1B7A4D' : '#C23B57',
                  fontSize: 14,
                }}
              >
                {correct ? 'כל הכבוד! 🎉' : 'כמעט!'}
              </Text>
              <Text style={{ fontSize: 13, color: C.sub, fontWeight: '600' }}>
                {w.word} — {w.he}
              </Text>
            </View>
          </GlassCard>
          <Press onPress={next} style={styles.nextBtn}>
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15.5 }}>הבא ›</Text>
          </Press>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stem: {
    alignItems: 'center',
    paddingVertical: 22,
    borderRadius: 20,
    marginBottom: 18,
  },
  stemTag: {
    color: C.primary,
    fontWeight: '800',
    fontSize: 10.5,
    letterSpacing: 1,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  stemText: { fontSize: 17, color: C.ink, fontWeight: '600', lineHeight: 27 },
  blank: {
    minWidth: 60,
    marginHorizontal: 5,
    borderBottomWidth: 2.5,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  stemHe: {
    fontSize: 13.5,
    color: C.primary,
    fontWeight: '700',
    marginTop: 12,
  },
  optList: { gap: 10 },
  opt: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  optKey: {
    width: 28,
    height: 28,
    borderRadius: 9,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  reveal: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginTop: 14,
  },
  nextBtn: {
    backgroundColor: C.primary,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    ...SHADOW.primary,
  },
});
