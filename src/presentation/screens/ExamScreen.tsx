// @ts-nocheck
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { C, S, SHADOW } from '../theme';
import { GlassCard, Press, Stagger } from '../components/UI';
import Pip from '../components/Pip';

export default function ExamScreen({ navigation }: any) {
  return (
    <ScrollView style={S.container} contentContainerStyle={S.content} showsVerticalScrollIndicator={false}>
      <View style={{ marginBottom: 12, alignItems: 'flex-end' }}>
        <Text style={S.kicker}>22 שאלות · 20 דקות</Text>
        <Text style={[S.h2, { marginTop: 4 }]}>פרק האנגלית</Text>
      </View>

      <Stagger>
        <GlassCard style={styles.hero}>
          <Pip size={92} mood="checklist" />
          <Text style={styles.heroText}>
            שלושה סוגי שאלות. תרגל כל אחד או נסה סימולציה מלאה!
          </Text>
        </GlassCard>

        <Mode n="8" icon="✏️" title="השלמת משפטים" en="Sentence Completion" onPress={() => {}} />
        <Mode n="4" icon="🔁" title="ניסוח מחדש" en="Restatement" onPress={() => {}} />
        <Mode n="10" icon="📑" title="הבנת הנקרא" en="Reading Comprehension" onPress={() => {}} />

        <Press onPress={() => {}} style={styles.bigBtnWrap}>
          {/* fake gradient: solid + bright overlay strip */}
          <View style={styles.bigBtn}>
            <View style={styles.bigBtnGloss} />
            <Text style={styles.bigBtnText}>סימולציה מלאה ⏱️</Text>
          </View>
        </Press>
      </Stagger>
    </ScrollView>
  );
}

function Mode({ n, icon, title, en, onPress }) {
  return (
    <Press glass onPress={onPress} style={styles.mode}>
      <Text style={{ color: C.primary, fontSize: 22, fontWeight: '800', paddingHorizontal: 6 }}>‹</Text>
      <View style={{ flex: 1, alignItems: 'flex-end', paddingHorizontal: 10 }}>
        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 8 }}>
          <Text style={styles.modeTitle}>{title}</Text>
          <View style={styles.nBadge}>
            <Text style={styles.nBadgeText}>{n}</Text>
          </View>
        </View>
        <Text style={styles.modeSub}>{en}</Text>
      </View>
      <View style={styles.modeIcon}>
        <Text style={{ fontSize: 22 }}>{icon}</Text>
      </View>
    </Press>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 24,
    marginBottom: 14,
  },
  heroText: {
    fontSize: 13.5,
    color: C.sub,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
  mode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginBottom: 11,
  },
  modeIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: 'rgba(108,92,231,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTitle: { fontSize: 15.5, fontWeight: '800', color: C.ink },
  modeSub: { fontSize: 11.5, color: C.sub, marginTop: 2, fontWeight: '600' },
  nBadge: {
    backgroundColor: 'rgba(108,92,231,0.14)',
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 2,
  },
  nBadgeText: { color: C.primary, fontWeight: '800', fontSize: 11.5 },
  bigBtnWrap: { marginTop: 10, marginBottom: 30 },
  bigBtn: {
    backgroundColor: C.primary,
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    ...SHADOW.primary,
  },
  bigBtnGloss: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '50%',
    backgroundColor: 'rgba(255,255,255,0.13)',
  },
  bigBtnText: { color: '#fff', fontWeight: '800', fontSize: 15.5 },
});
