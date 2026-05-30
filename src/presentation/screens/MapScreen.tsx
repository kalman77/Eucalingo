// @ts-nocheck
// Forest Path — a winding eucalyptus trail of stages (Duolingo-style),
// ported from the Eucalingo design. Greeting header + stat pills, a colored
// unit banner, then a vertical trail of 3D coin-nodes laid out on a gentle
// sine wave (no connecting line — Duolingo-style), with a perched mascot.
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, S, F, R, SHADOW } from '../theme';
import { HUD, Leaf, Pulse, Press, FadeUp } from '../components/UI';
import Pip from '../components/Pip';
import { GetSectionsUseCase } from '../../application/usecases/VocabularyUseCases';

const SECTIONS = new GetSectionsUseCase().execute();

// Gentle sine wave for the winding trail — small amplitude around center,
// like Duolingo's path (not a wide random zigzag).
const AMP = 0.24; // horizontal swing as fraction of trail width
const FREQ = 0.85; // radians of phase advanced per node (~7-node period)
const STEP = 108; // vertical px per node
const NODE = 66; // node diameter

function nodeState(s, idx, firstActive) {
  if (!s.unlocked) return 'locked';
  if (s.learned >= s.total) return 'done';
  if (idx === firstActive) return 'active';
  if ((idx + 1) % 6 === 0) return 'boss';
  return 'open';
}

const NODE_CFG = {
  done: { bg: C.leaf, ring: C.leafDeep, ic: '✓', color: '#fff' },
  open: { bg: C.leafMid, ring: C.leaf, ic: '★', color: '#fff' },
  active: { bg: C.cream, ring: C.gold, ic: '★', color: C.leafInk },
  boss: { bg: C.lav, ring: C.lavDeep, ic: '♛', color: '#fff' },
  locked: { bg: C.paper, ring: C.hair2, ic: '🔒', color: C.inkSoft },
};

export default function MapScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const visible = SECTIONS.slice(0, 8);
  const firstActive = visible.findIndex((s) => s.unlocked && s.learned < s.total);
  const states = visible.map((s, i) => nodeState(s, i, firstActive));

  // x as a fraction of trail width: a centered sine wave.
  const ax = (i) => 0.5 + AMP * Math.sin(i * FREQ);
  const cy = (i) => 40 + i * STEP;
  const height = cy(visible.length - 1) + 130;

  return (
    <ScrollView
      style={S.container}
      contentContainerStyle={{ paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Greeting header */}
      <View style={[styles.header, { paddingTop: insets.top + 6 }]}>
        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 8 }}>
          <View style={styles.avatar}>
            <Pip size={48} mood="happy" style={{ marginTop: 4 }} />
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.greet}>ערב טוב,</Text>
            <Text style={styles.name}>נועם</Text>
          </View>
        </View>
        <HUD streak={7} gems={142} xp="1.2k" />
      </View>

      {/* Unit banner — full-width colored header (Duolingo-style) */}
      <View style={styles.banner}>
        <View style={styles.bannerGuide}>
          <Text style={styles.bannerGuideIc}>📖</Text>
        </View>
        <View style={{ flex: 1, alignItems: 'flex-end' }}>
          <Text style={styles.bannerKicker}>יחידה 1 · שיעור 4 מתוך 12</Text>
          <Text style={styles.bannerTitle}>טיול במלון</Text>
        </View>
      </View>

      {/* Trail */}
      <View style={{ height, marginTop: 10 }}>
        {/* decorative leaves */}
        <Leaf size={64} color={C.sage} style={{ position: 'absolute', top: 150, right: 4, transform: [{ rotate: '45deg' }], opacity: 0.5 }} />
        <Leaf size={46} color={C.leafMid} style={{ position: 'absolute', top: 430, left: 10, transform: [{ rotate: '200deg' }], opacity: 0.45 }} />

        {/* perched mascot near active node */}
        {firstActive >= 0 && (
          <View style={{ position: 'absolute', left: `${ax(firstActive) * 100}%`, top: cy(firstActive) - 96, transform: [{ translateX: -48 }] }}>
            <Pip size={92} mood="happy" />
          </View>
        )}

        {visible.map((s, i) => {
          const st = states[i];
          const cfg = NODE_CFG[st];
          return (
            <FadeUp key={s.id} delay={i * 50}>
              <View style={{ position: 'absolute', left: `${ax(i) * 100}%`, top: cy(i), transform: [{ translateX: -NODE / 2 }], alignItems: 'center' }}>
                <Press
                  onPress={() => s.unlocked && navigation.navigate?.('Flashcards')}
                  disabled={!s.unlocked}
                  style={{ alignItems: 'center' }}
                >
                  {st === 'active' ? (
                    <Pulse color={C.gold}>
                      <Node cfg={cfg} />
                    </Pulse>
                  ) : (
                    <Node cfg={cfg} />
                  )}
                  <View style={[styles.nodeLabel, st === 'locked' && { backgroundColor: 'transparent', ...noShadow }]}>
                    <Text style={[styles.nodeLabelText, st === 'locked' && { color: C.inkSoft }]} numberOfLines={1}>
                      {s.theme}
                    </Text>
                  </View>
                  {st === 'active' && (
                    <View style={styles.nodeMeter}>
                      <View style={{ width: `${Math.round((s.learned / s.total) * 100)}%`, height: '100%', backgroundColor: C.leafDeep, borderRadius: 999 }} />
                    </View>
                  )}
                </Press>
              </View>
            </FadeUp>
          );
        })}
      </View>
    </ScrollView>
  );
}

// 3D coin node: a darker "edge" ellipse sits below a raised face, giving the
// pressable button depth that Duolingo's path nodes have.
function Node({ cfg }: any) {
  return (
    <View style={{ width: NODE, height: NODE + 8, alignItems: 'center' }}>
      <View style={[styles.nodeEdge, { backgroundColor: cfg.ring }]} />
      <View style={[styles.nodeFace, { backgroundColor: cfg.bg }]}>
        <Text style={[styles.nodeIc, { color: cfg.color }]}>{cfg.ic}</Text>
      </View>
    </View>
  );
}

const noShadow = { shadowOpacity: 0, elevation: 0 };

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: C.lavMist,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  greet: { fontFamily: F.uiSemi, fontSize: 11, color: C.inkSoft },
  name: { fontFamily: F.uiBold, fontSize: 14, color: C.ink },

  // Full-width colored unit banner
  banner: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 18,
    marginTop: 2,
    backgroundColor: C.leaf,
    borderRadius: R.lg,
    paddingVertical: 14,
    paddingHorizontal: 16,
    ...SHADOW.sh1,
  },
  bannerGuide: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerGuideIc: { fontSize: 18 },
  bannerKicker: {
    fontFamily: F.uiBold,
    fontSize: 11,
    letterSpacing: 0.8,
    color: 'rgba(255,255,255,0.85)',
  },
  bannerTitle: { fontFamily: F.display, fontSize: 20, color: '#fff', marginTop: 2 },

  // 3D coin node
  nodeEdge: {
    position: 'absolute',
    top: 8,
    width: NODE,
    height: NODE,
    borderRadius: NODE / 2,
  },
  nodeFace: {
    width: NODE,
    height: NODE,
    borderRadius: NODE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.sh1,
  },
  nodeIc: { fontFamily: F.uiExtra, fontSize: 24 },
  nodeLabel: {
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: R.pill,
    backgroundColor: C.paper,
    ...SHADOW.sh1,
  },
  nodeLabelText: { fontFamily: F.uiBold, fontSize: 11, color: C.ink, maxWidth: 130 },
  nodeMeter: {
    width: 56,
    height: 4,
    borderRadius: 999,
    backgroundColor: C.hair,
    marginTop: 6,
    overflow: 'hidden',
  },
});
