// @ts-nocheck
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { C, S, SHADOW } from '../theme';
import {
  Bob,
  FadeUp,
  GlassCard,
  Head,
  Meter,
  Press,
  SpeechBubble,
  Stagger,
  StatIcon,
  Tile,
} from '../components/UI';
import Pip from '../components/Pip';
import { GetVocabularyUseCase } from '../../application/usecases/VocabularyUseCases';

const UNIT1 = new GetVocabularyUseCase().execute();

export default function HomeScreen({ navigation }: any) {
  const level = 3;
  const levelXp = 340;
  const streak = 7;
  const learned = new Set([0, 1, 2, 5, 12, 21, 36]);
  const pct = Math.round((learned.size / UNIT1.length) * 100);
  const days = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];

  return (
    <ScrollView style={S.container} contentContainerStyle={S.content} showsVerticalScrollIndicator={false}>
      <Stagger>
        {/* Hero */}
        <GlassCard style={styles.hero}>
          <SpeechBubble text="!בוא נמשיך ללמוד 🎉" />
          <Bob>
            <Pip size={132} mood="wave" />
          </Bob>
          <View style={{ alignItems: 'center', marginTop: 6 }}>
            <Text style={styles.heroTitle}>שלום, Mr. K</Text>
            <Text style={styles.heroSub}>
              רמה {level} · {levelXp}/500 XP
            </Text>
          </View>
          <View style={{ width: '100%', marginTop: 14 }}>
            <Meter pct={(levelXp / 500) * 100} />
          </View>
        </GlassCard>

        {/* Streak */}
        <GlassCard style={styles.streak}>
          <StatIcon name="streak" size={34} />
          <View style={{ flex: 1, alignItems: 'flex-end', paddingHorizontal: 12 }}>
            <Text style={styles.heroTitle}>{streak} ימים ברצף</Text>
            <Text style={styles.heroSub}>אל תשבור את הרצף!</Text>
          </View>
          <View style={styles.daysRow}>
            {days.map((d, i) => {
              const on = streak >= 7 || i < streak % 7;
              return (
                <View
                  key={i}
                  style={[
                    styles.day,
                    { backgroundColor: on ? C.primary : 'rgba(108,92,231,0.12)' },
                  ]}
                >
                  <Text style={{ color: on ? '#fff' : C.faint, fontWeight: '800', fontSize: 11 }}>
                    {on ? '✓' : d}
                  </Text>
                </View>
              );
            })}
          </View>
        </GlassCard>

        {/* Continue */}
        <Text style={S.label}>להמשיך ללמוד</Text>
        <Press
          glass
          onPress={() => navigation.navigate('Flashcards')}
          style={styles.continueCard}
        >
          <Text style={{ color: C.primary, fontSize: 22, fontWeight: '800' }}>‹</Text>
          <View style={{ flex: 1, alignItems: 'flex-end', paddingHorizontal: 12 }}>
            <Text style={styles.heroTitle}>יחידה 01 · אבולוציה</Text>
            <View style={{ width: '100%', marginTop: 8 }}>
              <Meter pct={pct} height={8} />
            </View>
            <Text style={[styles.heroSub, { marginTop: 5 }]}>
              {learned.size}/{UNIT1.length} מילים · {pct}%
            </Text>
          </View>
          <View style={styles.continueIcon}>
            <Text style={{ fontSize: 26 }}>📖</Text>
          </View>
        </Press>

        {/* Activities */}
        <Text style={S.label}>פעילויות</Text>
        <View style={styles.grid}>
          <Tile icon="🃏" label="כרטיסיות" onClick={() => navigation.navigate('Flashcards')} />
          <Tile icon="🎯" label="תרגול" onClick={() => navigation.navigate('Quiz')} />
          <Tile icon="✨" label="מחולל קטעים" badge="AI" onClick={() => {}} />
          <Tile icon="🎓" label="פרק מלא" onClick={() => navigation.navigate('ExamTab')} />
        </View>
      </Stagger>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 14,
    borderRadius: 26,
    marginTop: 4,
  },
  heroTitle: { fontWeight: '800', fontSize: 18, color: C.ink },
  heroSub: { fontSize: 12.5, color: C.sub, fontWeight: '600', marginTop: 2 },
  streak: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginTop: 12,
    borderRadius: 22,
  },
  daysRow: { flexDirection: 'row-reverse', gap: 5 },
  day: {
    width: 26,
    height: 26,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 22,
  },
  continueIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(108,92,231,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 30,
  },
});
