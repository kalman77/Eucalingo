// @ts-nocheck
// Exam — the three psychometric question types + a full timed simulation.
// Eucalyptus design: lavender accents (exam = the "test" surface).
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, S, F, R, SHADOW } from '../theme';
import { Stagger, Button } from '../components/UI';
import Pip from '../components/Pip';

const MODES = [
  { n: 8, icon: '✏️', title: 'השלמת משפטים', en: 'Sentence Completion' },
  { n: 4, icon: '🔁', title: 'ניסוח מחדש', en: 'Restatement' },
  { n: 10, icon: '📑', title: 'הבנת הנקרא', en: 'Reading Comprehension' },
];

export default function ExamScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const go = () => navigation.navigate('Quiz');
  return (
    <ScrollView
      style={S.container}
      contentContainerStyle={{ paddingHorizontal: 18, paddingTop: insets.top + 8, paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ alignItems: 'flex-end', marginBottom: 12 }}>
        <Text style={S.kicker}>22 שאלות · 20 דקות</Text>
        <Text style={[S.h2, { marginTop: 4 }]}>פרק האנגלית</Text>
      </View>

      <Stagger>
        {/* hero */}
        <View style={styles.hero}>
          <Pip size={84} mood="clipboard" />
          <Text style={styles.heroText}>שלושה סוגי שאלות. תרגל כל אחד או נסה סימולציה מלאה!</Text>
        </View>

        {MODES.map((m) => (
          <TouchableOpacity key={m.en} activeOpacity={0.9} onPress={go} style={styles.mode}>
            <Text style={styles.chev}>‹</Text>
            <View style={{ flex: 1, alignItems: 'flex-end', paddingHorizontal: 10 }}>
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 8 }}>
                <Text style={styles.modeTitle}>{m.title}</Text>
                <View style={styles.nBadge}>
                  <Text style={styles.nBadgeText}>{m.n}</Text>
                </View>
              </View>
              <Text style={styles.modeSub}>{m.en}</Text>
            </View>
            <View style={styles.modeIcon}>
              <Text style={{ fontSize: 22 }}>{m.icon}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ marginTop: 12 }}>
          <Button title="סימולציה מלאה ⏱️" variant="lav" onPress={go} />
        </View>
      </Stagger>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: R.xl,
    marginBottom: 14,
    backgroundColor: C.paper,
    ...SHADOW.sh2,
  },
  heroText: { fontFamily: F.ui, fontSize: 13.5, color: C.ink2, marginTop: 8, textAlign: 'center', lineHeight: 20, paddingHorizontal: 24 },
  mode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: R.lg,
    marginBottom: 11,
    backgroundColor: C.paper,
    ...SHADOW.sh1,
  },
  chev: { color: C.lav, fontSize: 22, fontFamily: F.uiExtra, paddingHorizontal: 6 },
  modeIcon: { width: 48, height: 48, borderRadius: 15, backgroundColor: C.lavMist, alignItems: 'center', justifyContent: 'center' },
  modeTitle: { fontFamily: F.uiExtra, fontSize: 15.5, color: C.ink },
  modeSub: { fontFamily: F.ui, fontSize: 11.5, color: C.inkSoft, marginTop: 2 },
  nBadge: { backgroundColor: C.lavMist, borderRadius: 9, paddingHorizontal: 9, paddingVertical: 2 },
  nBadgeText: { color: C.lavDeep, fontFamily: F.uiExtra, fontSize: 11.5 },
});
