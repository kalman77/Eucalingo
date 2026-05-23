// @ts-nocheck
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { C, S } from '../theme';
import { GlassCard, Stagger, StatIcon } from '../components/UI';
import Pip from '../components/Pip';

export default function RanksScreen() {
  const xp = 1340;
  const streak = 7;
  const players = [
    { name: 'Maya', xp: 4980, av: '🦊' },
    { name: 'Daniel', xp: 3720, av: '🐯' },
    { name: 'Mr. K', xp, av: '🐨', me: true },
    { name: 'Noa', xp: 980, av: '🐼' },
    { name: 'Avi', xp: 640, av: '🦉' },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <ScrollView style={S.container} contentContainerStyle={S.content} showsVerticalScrollIndicator={false}>
      <View style={{ marginBottom: 12, alignItems: 'flex-end' }}>
        <Text style={S.kicker}>ליגת הסגול · שבוע 12</Text>
        <Text style={[S.h2, { marginTop: 4 }]}>טבלת המובילים</Text>
      </View>

      <Stagger delayStep={50}>
        <GlassCard style={styles.banner}>
          <StatIcon name="level" size={34} />
          <View style={{ flex: 1, alignItems: 'flex-end', paddingHorizontal: 12 }}>
            <Text style={{ fontWeight: '800', fontSize: 15, color: C.ink }}>נותרו 4 ימים</Text>
            <Text style={{ fontSize: 11.5, color: C.sub, fontWeight: '600' }}>
              3 המובילים עולים ליגה
            </Text>
          </View>
        </GlassCard>

        <View style={{ marginTop: 10 }}>
          {players.map((p, i) => {
            const numColor = i === 0 ? C.gold : i < 3 ? C.primary : C.faint;
            return (
              <GlassCard
                key={p.name}
                style={[
                  styles.row,
                  p.me && { borderColor: C.primary, borderWidth: 1.5 },
                ]}
              >
                {i < 3 ? (
                  <Text style={{ color: C.ok, fontSize: 13, fontWeight: '800' }}>▲</Text>
                ) : (
                  <View style={{ width: 12 }} />
                )}
                <Text style={[styles.xp, { color: p.me ? C.primary : C.sub }]}>
                  {p.xp.toLocaleString()} XP
                </Text>
                <Text
                  style={{
                    flex: 1,
                    fontWeight: p.me ? '800' : '700',
                    fontSize: 14.5,
                    color: p.me ? C.primary : C.ink,
                    textAlign: 'right',
                    paddingHorizontal: 10,
                  }}
                >
                  {p.name}
                </Text>
                {p.me ? (
                  <Pip size={26} mood="wink" />
                ) : (
                  <Text style={{ fontSize: 22 }}>{p.av}</Text>
                )}
                <Text style={[styles.num, { color: numColor }]}>{i + 1}</Text>
              </GlassCard>
            );
          })}
        </View>

        <Text style={S.label}>הישגים</Text>
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 30 }}>
          <Trophy iconName="streak" label="7 ימים" on />
          <Trophy iconName="points" label="50 מילים" />
          <Trophy iconName="gems" label="10 קטעים" on />
          <Trophy iconName="level" label="רמה 5" />
        </View>
      </Stagger>
    </ScrollView>
  );
}

function Trophy({ iconName, label, on }) {
  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      <GlassCard style={[styles.trophy, !on && { opacity: 0.45 }]}>
        {on ? <StatIcon name={iconName} size={30} /> : <Text style={{ fontSize: 24 }}>🔒</Text>}
      </GlassCard>
      <Text style={{ fontSize: 10, color: on ? C.ink : C.faint, fontWeight: '700', marginTop: 6 }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginBottom: 8,
  },
  num: { fontWeight: '800', fontSize: 15, width: 22, textAlign: 'center', marginLeft: 8 },
  xp: { fontSize: 12.5, fontWeight: '800' },
  trophy: {
    width: '100%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
});
