// @ts-nocheck
// Ranks — Eucalyptus League leaderboard: green header band, podium, and a
// scrolling list with the current user highlighted in lavender.
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, S, F, R, SHADOW } from '../theme';
import Pip from '../components/Pip';

const PLAYERS = [
  { rank: 1, name: 'תמר ל.', xp: 4280, avatar: '🦊' },
  { rank: 2, name: 'יואב מ.', xp: 3950, avatar: '🦉' },
  { rank: 3, name: 'אתה · נועם', xp: 3680, you: true },
  { rank: 4, name: 'שירה ק.', xp: 3210, avatar: '🐝' },
  { rank: 5, name: 'איתי ר.', xp: 2890, avatar: '🦌' },
  { rank: 6, name: 'נטע ש.', xp: 2640, avatar: '🐢' },
  { rank: 7, name: 'עומר ב.', xp: 2120, avatar: '🦔' },
];

export default function RanksScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[S.container, { backgroundColor: C.leafDeep }]}>
      {/* header band */}
      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 18, paddingBottom: 8 }}>
        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={[S.kicker, { color: 'rgba(255,255,255,0.65)' }]}>ליגת היער</Text>
          <Text style={styles.clock}>⏱ 2י 14h</Text>
        </View>
        <Text style={styles.leagueTitle}>ליגת אקליפטוס</Text>
        <View style={{ flexDirection: 'row', gap: 4, marginTop: 6 }}>
          {[1, 1, 1, 0, 0].map((on, i) => (
            <View key={i} style={{ flex: 1, height: 4, borderRadius: 999, backgroundColor: on ? C.cream : 'rgba(255,255,255,0.18)' }} />
          ))}
        </View>
      </View>

      {/* podium */}
      <View style={styles.podiumRow}>
        <Podium rank={2} name="יואב" xp={3950} h={64} bg={C.sage} emoji="🦉" />
        <Podium rank={1} name="תמר" xp={4280} h={92} bg={C.gold} emoji="🦊" winner />
        <Podium rank={3} name="אתה" xp={3680} h={52} bg={C.lavMid} you />
      </View>

      {/* list sheet */}
      <ScrollView
        style={styles.sheet}
        contentContainerStyle={{ padding: 14, paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        {PLAYERS.map((p) => (
          <View key={p.rank} style={[styles.row, p.you && styles.rowYou]}>
            <Text style={[styles.rowRank, { color: p.rank <= 3 ? C.gold : C.inkSoft }]}>{p.rank}</Text>
            <View style={styles.rowAvatar}>
              {p.you ? <Pip size={48} mood="happy" style={{ marginTop: 4 }} /> : <Text style={{ fontSize: 18 }}>{p.avatar}</Text>}
            </View>
            <View style={{ flex: 1, alignItems: 'flex-end' }}>
              <Text style={[styles.rowName, p.you && { color: C.lavDeep }]}>{p.name}</Text>
              <Text style={styles.rowMeta}>{p.rank <= 4 ? 'מתקדם לליגה הבאה' : 'נשאר בליגה'}</Text>
            </View>
            <Text style={[styles.rowXp, p.you && { color: C.lavDeep }]}>{p.xp.toLocaleString()}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function Podium({ rank, name, xp, h, bg, emoji, winner, you }: any) {
  return (
    <View style={styles.podium}>
      <View style={styles.podiumAvatar}>
        {you ? <Pip size={60} mood="happy" style={{ marginTop: 6 }} /> : <Text style={{ fontSize: 26 }}>{emoji}</Text>}
        {winner && <Text style={styles.crown}>👑</Text>}
      </View>
      <Text style={styles.podiumName}>{name}</Text>
      <Text style={styles.podiumXp}>{xp} XP</Text>
      <View style={[styles.podiumBar, { height: h, backgroundColor: bg }]}>
        <Text style={styles.podiumRank}>{rank}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  clock: { fontFamily: F.uiBold, fontSize: 12, color: 'rgba(255,255,255,0.85)' },
  leagueTitle: { fontFamily: F.display, fontSize: 28, color: '#fff', marginTop: 2, textAlign: 'right' },
  podiumRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 14, paddingHorizontal: 22, paddingBottom: 14 },
  podium: { width: 90, alignItems: 'center', gap: 5 },
  podiumAvatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  crown: { position: 'absolute', top: -8, fontSize: 22 },
  podiumName: { fontFamily: F.uiBold, fontSize: 13, color: '#fff' },
  podiumXp: { fontFamily: F.ui, fontSize: 11, color: 'rgba(255,255,255,0.7)' },
  podiumBar: { marginTop: 4, width: '100%', borderTopLeftRadius: 12, borderTopRightRadius: 12, alignItems: 'center', paddingTop: 6 },
  podiumRank: { fontFamily: F.display, fontSize: 22, color: 'rgba(0,0,0,0.5)' },
  sheet: { flex: 1, backgroundColor: C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    marginBottom: 6,
    backgroundColor: C.paper,
    ...SHADOW.sh1,
  },
  rowYou: { backgroundColor: C.lavMist, borderWidth: 1.5, borderColor: C.lav },
  rowRank: { width: 28, textAlign: 'center', fontFamily: F.display, fontSize: 18 },
  rowAvatar: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: C.mist2,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  rowName: { fontFamily: F.uiBold, fontSize: 14, color: C.ink },
  rowMeta: { fontFamily: F.ui, fontSize: 11, color: C.inkSoft },
  rowXp: { fontFamily: F.uiExtra, fontSize: 14, color: C.ink2 },
});
