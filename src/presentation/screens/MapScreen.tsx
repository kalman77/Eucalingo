// @ts-nocheck
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { C, S } from '../theme';
import { GlassCard, Meter, Press, Pulse, Stagger } from '../components/UI';
import { GetSectionsUseCase } from '../../application/usecases/VocabularyUseCases';

const SECTIONS = new GetSectionsUseCase().execute();

export default function MapScreen({ navigation }: any) {
  return (
    <ScrollView style={S.container} contentContainerStyle={S.content} showsVerticalScrollIndicator={false}>
      <View style={{ marginBottom: 14, alignItems: 'flex-end' }}>
        <Text style={S.kicker}>25 שלבים · ~1,250 מילים</Text>
        <Text style={[S.h2, { marginTop: 4 }]}>מפת המסע</Text>
      </View>

      <Stagger delayStep={40}>
        {SECTIONS.map((s, idx) => {
          const pct = Math.round((s.learned / s.total) * 100);
          const done = pct === 100;
          const isCurrent = s.unlocked && !done && idx === 0;
          const nodeBg = done
            ? C.ok
            : s.unlocked
            ? C.primary
            : 'rgba(108,92,231,0.14)';
          return (
            <Press
              key={s.id}
              glass
              onPress={() => s.unlocked && navigation.navigate?.('SectionDetail', { section: s })}
              disabled={!s.unlocked}
              style={[
                styles.stage,
                { opacity: s.unlocked ? 1 : 0.55, marginBottom: 10 },
              ]}
            >
              <Text style={styles.count}>
                {s.learned}/{s.total}
              </Text>
              <View style={{ flex: 1, alignItems: 'flex-end', paddingHorizontal: 12 }}>
                <Text
                  style={{
                    fontSize: 14.5,
                    fontWeight: '800',
                    color: s.unlocked ? C.ink : C.faint,
                    textAlign: 'right',
                  }}
                >
                  {s.theme}
                </Text>
                <View style={{ width: '100%', marginTop: 7 }}>
                  <Meter pct={pct} height={7} fillColor={done ? C.ok : C.primary} />
                </View>
              </View>
              {isCurrent ? (
                <Pulse color={nodeBg}>
                  <View style={[styles.node, { backgroundColor: nodeBg }]}>
                    <Text style={styles.nodeText}>{s.id}</Text>
                  </View>
                </Pulse>
              ) : (
                <View style={[styles.node, { backgroundColor: nodeBg }]}>
                  <Text
                    style={[
                      styles.nodeText,
                      { color: s.unlocked ? '#fff' : C.faint },
                    ]}
                  >
                    {done ? '✓' : s.unlocked ? s.id : '🔒'}
                  </Text>
                </View>
              )}
            </Press>
          );
        })}
      </Stagger>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  stage: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  count: { fontSize: 11.5, color: C.sub, fontWeight: '700', minWidth: 42, textAlign: 'left' },
  node: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
