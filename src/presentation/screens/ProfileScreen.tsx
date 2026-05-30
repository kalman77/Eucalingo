// @ts-nocheck
// Profile — learner hero card, stat grid, 30-day streak grid, settings list.
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, S, F, R, SHADOW } from '../theme';
import Pip from '../components/Pip';

const LIT = 22;
const STATS = [
  { v: '7', l: 'ימים רצף', c: C.leaf },
  { v: '412', l: 'מילים', c: C.lav },
  { v: '87%', l: 'דיוק', c: C.gold },
];
const SETTINGS = [
  { t: 'מטרה יומית', v: '10 דק׳' },
  { t: 'תזכורת', v: '19:30' },
  { t: 'השמע', v: 'פעיל' },
  { t: 'כיוון UI', v: 'עברית / RTL' },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={S.container}
      contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 }}
      showsVerticalScrollIndicator={false}
    >
      {/* top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.iconBtn}><Text style={styles.iconTxt}>⚙</Text></TouchableOpacity>
        <Text style={S.meta}>פרופיל</Text>
        <TouchableOpacity style={styles.iconBtn}><Text style={styles.iconTxt}>⋯</Text></TouchableOpacity>
      </View>

      {/* hero */}
      <View style={styles.hero}>
        <View style={{ flex: 1, alignItems: 'flex-end' }}>
          <Text style={styles.heroName}>נועם א.</Text>
          <Text style={styles.heroSub}>פסיכומטרי · אוקטובר 2026</Text>
          <View style={styles.levelPill}>
            <Text style={styles.levelText}>★ רמה 12 · 1,283 / 1,800 XP</Text>
          </View>
        </View>
        <View style={styles.heroAvatar}>
          <Pip size={92} mood="stareyes" style={{ marginTop: 8 }} />
        </View>
      </View>

      {/* stat grid */}
      <View style={styles.statGrid}>
        {STATS.map((s) => (
          <View key={s.l} style={styles.statCard}>
            <Text style={[styles.statV, { color: s.c }]}>{s.v}</Text>
            <Text style={styles.statL}>{s.l}</Text>
          </View>
        ))}
      </View>

      {/* streak grid */}
      <View style={styles.section}>
        <View style={styles.card}>
          <View style={{ flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Text style={S.meta}>30 ימים אחרונים</Text>
            <Text style={styles.dim}>{LIT}/30</Text>
          </View>
          <View style={styles.grid}>
            {Array.from({ length: 30 }).map((_, i) => {
              const lit = i < LIT;
              const today = i === LIT - 1;
              return (
                <View
                  key={i}
                  style={[
                    styles.cell,
                    { backgroundColor: today ? C.leafDeep : lit ? C.leafMid : C.mist2 },
                    today && { borderWidth: 1.5, borderColor: C.gold },
                  ]}
                />
              );
            })}
          </View>
        </View>
      </View>

      {/* settings */}
      <View style={styles.section}>
        <View style={[styles.card, { padding: 0, overflow: 'hidden' }]}>
          {SETTINGS.map((r, i) => (
            <View
              key={r.t}
              style={[styles.setRow, i < SETTINGS.length - 1 && { borderBottomWidth: 1, borderBottomColor: C.hair }]}
            >
              <Text style={styles.setVal}>{r.v} ›</Text>
              <Text style={styles.setT}>{r.t}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22, marginBottom: 8 },
  iconBtn: { width: 36, height: 36, borderRadius: 12, backgroundColor: C.paper, alignItems: 'center', justifyContent: 'center', ...SHADOW.sh1 },
  iconTxt: { fontSize: 16, color: C.ink },
  hero: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 14,
    marginHorizontal: 16,
    padding: 18,
    borderRadius: R.xl,
    backgroundColor: C.leafDeep,
    ...SHADOW.sh2,
  },
  heroAvatar: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroName: { fontFamily: F.display, fontSize: 22, color: '#fff', textAlign: 'right' },
  heroSub: { fontFamily: F.ui, fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  levelPill: { marginTop: 8, paddingHorizontal: 10, paddingVertical: 4, borderRadius: R.pill, backgroundColor: 'rgba(255,255,255,0.16)' },
  levelText: { fontFamily: F.uiBold, fontSize: 12, color: C.cream },
  statGrid: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginTop: 14 },
  statCard: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: R.md, backgroundColor: C.paper, ...SHADOW.sh1 },
  statV: { fontFamily: F.display, fontSize: 24 },
  statL: { fontFamily: F.uiSemi, fontSize: 11, color: C.inkSoft, marginTop: 2 },
  section: { paddingHorizontal: 16, marginTop: 12 },
  card: { backgroundColor: C.paper, borderRadius: R.lg, padding: 14, ...SHADOW.sh1 },
  dim: { fontFamily: F.ui, fontSize: 11, color: C.inkSoft },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 8 },
  cell: { width: '8.5%', aspectRatio: 1, borderRadius: 5 },
  setRow: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 13 },
  setT: { fontFamily: F.uiSemi, fontSize: 14, color: C.ink },
  setVal: { fontFamily: F.ui, fontSize: 13, color: C.inkSoft },
});
