// @ts-nocheck
// Shared visual primitives. Liquid-glass cards use BlurView (expo-blur).
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Pressable,
  Image,
} from 'react-native';
import { C, S, SHADOW } from '../theme';

/* ---------------- 3D stat icons ----------------
   Crisp character-sheet icons (assets/icons), transparent PNGs.
   Use instead of flat emoji for HUD chips, streaks, trophies. */
const ICONS = {
  points: require('../../../assets/icons/points.png'), // gold star
  gems: require('../../../assets/icons/gems.png'),     // amethyst gem
  streak: require('../../../assets/icons/streak.png'), // eucalyptus sprig
  level: require('../../../assets/icons/level.png'),   // shield badge
};
export function StatIcon({ name, size = 18, style }: any) {
  const src = ICONS[name];
  if (!src) return null;
  return <Image source={src} resizeMode="contain" style={[{ width: size, height: size }, style]} />;
}

/* ---------------- Card ----------------
   Single solid surface: one fill color, soft rounded corners, hairline edge,
   small shadow. No blur/underlay — fill, padding and layout all live on one
   View, so the card is genuinely one color edge-to-edge. */
export function GlassCard({ style, strong, children, contentStyle, ...rest }: any) {
  const baseRecipe = strong ? S.glassStrong : S.glass;
  return (
    <View style={[baseRecipe, style, contentStyle]} {...rest}>
      {children}
    </View>
  );
}

/* ---------------- Chip (HUD) ----------------
   `iconName` renders a 3D StatIcon; `icon` (string) renders an emoji glyph. */
export function Chip({ icon, iconName, val, color = C.ink }: any) {
  return (
    <View style={[styles.chipShell, styles.chipInner]}>
      {iconName ? <StatIcon name={iconName} size={17} /> : <Text style={{ fontSize: 13 }}>{icon}</Text>}
      <Text style={{ fontWeight: '800', color, fontSize: 13 }}>{val}</Text>
    </View>
  );
}

/* ---------------- HUD row ---------------- */
export function HUD({ points = 1340, gems = 25, streak = 7, level = 12 }: any) {
  return (
    <View style={styles.hud}>
      <Chip iconName="points" val={points.toLocaleString()} />
      <Chip iconName="gems" val={gems} />
      <Chip iconName="streak" val={streak} />
      <Chip iconName="level" val={level} />
    </View>
  );
}

/* ---------------- Status bar fake ---------------- */
export function StatusBar() {
  return (
    <View style={styles.statusBar}>
      <Text style={styles.statusText}>9:41</Text>
      <Text style={styles.statusText}>● ● ●  5G  ▮</Text>
    </View>
  );
}

/* ---------------- Speech bubble ---------------- */
export function SpeechBubble({ text }: any) {
  return (
    <View style={styles.speech}>
      <Text style={styles.speechText}>{text}</Text>
    </View>
  );
}

/* ---------------- Section header ---------------- */
export function Head({ kicker, title, onBack }: any) {
  return (
    <View style={{ marginBottom: 14 }}>
      {onBack && (
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>‹ חזרה</Text>
        </TouchableOpacity>
      )}
      <View style={{ marginTop: 8 }}>
        {kicker ? <Text style={S.kicker}>{kicker}</Text> : null}
        <Text style={[S.h2, { marginTop: 4 }]}>{title}</Text>
      </View>
    </View>
  );
}

/* ---------------- Meter w/ shine ---------------- */
export function Meter({ pct = 0, height = 12, fillColor = C.primary }: any) {
  const x = useRef(new Animated.Value(-1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.timing(x, { toValue: 1, duration: 2200, useNativeDriver: true })
    ).start();
  }, [x]);
  const tx = x.interpolate({ inputRange: [-1, 1], outputRange: [-120, 320] });
  return (
    <View style={[styles.meter, { height, borderRadius: height }]}>
      <View
        style={[
          styles.meterFill,
          {
            width: `${Math.max(0, Math.min(100, pct))}%`,
            height: '100%',
            borderRadius: height,
            backgroundColor: fillColor,
          },
        ]}
      >
        <Animated.View
          pointerEvents="none"
          style={[styles.shine, { transform: [{ translateX: tx }] }]}
        />
      </View>
    </View>
  );
}

/* ---------------- Animated press wrapper ----------------
   Pressable carries flex/width/margin so parent flex rows distribute
   correctly; the visual shell (fill/border/radius/shadow + padding + layout)
   sits on the scaled Animated.View as one solid surface. */
const PRESS_OUTER_KEYS = [
  'flex', 'flexBasis', 'flexGrow', 'flexShrink',
  'width', 'minWidth', 'maxWidth', 'alignSelf',
  'margin', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight',
  'marginHorizontal', 'marginVertical', 'marginStart', 'marginEnd',
];
export function Press({ onPress, style, children, disabled, hitSlop, glass, glassStrong }: any) {
  const s = useRef(new Animated.Value(1)).current;
  const flat = StyleSheet.flatten(style) || {};
  const outer = {};
  const remaining = {};
  for (const k of Object.keys(flat)) {
    if (PRESS_OUTER_KEYS.includes(k)) outer[k] = flat[k];
    else remaining[k] = flat[k];
  }

  const recipe = glass ? (glassStrong ? S.glassStrong : S.glass) : null;
  const visualShell = glass ? { ...recipe, ...remaining } : remaining;

  const to = (v) =>
    Animated.spring(s, { toValue: v, useNativeDriver: true, friction: 7, tension: 120 }).start();

  return (
    <Pressable
      hitSlop={hitSlop}
      onPress={onPress}
      onPressIn={() => to(0.95)}
      onPressOut={() => to(1)}
      disabled={disabled}
      style={outer}
    >
      <Animated.View style={[visualShell, { transform: [{ scale: s }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}

/* ---------------- Tile (grid item) ---------------- */
export function Tile({ icon, label, onClick, badge }: any) {
  return (
    <Press glass onPress={onClick} style={styles.tile}>
      {badge ? (
        <View style={styles.aiBadge}>
          <Text style={styles.aiBadgeText}>{badge}</Text>
        </View>
      ) : null}
      <Text style={{ fontSize: 30, marginBottom: 6 }}>{icon}</Text>
      <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.ink }}>{label}</Text>
    </Press>
  );
}

/* ---------------- Staggered fade-up wrapper ---------------- */
export function Stagger({ children, delayStep = 60 }: any) {
  const arr = React.Children.toArray(children);
  return (
    <>
      {arr.map((child, i) => (
        <FadeUp key={i} delay={i * delayStep}>
          {child}
        </FadeUp>
      ))}
    </>
  );
}

export function FadeUp({ children, delay = 0 }: any) {
  const o = useRef(new Animated.Value(0)).current;
  const y = useRef(new Animated.Value(16)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(o, { toValue: 1, duration: 420, delay, useNativeDriver: true }),
      Animated.spring(y, { toValue: 0, delay, useNativeDriver: true, friction: 8, tension: 60 }),
    ]).start();
  }, [delay, o, y]);
  return <Animated.View style={{ opacity: o, transform: [{ translateY: y }] }}>{children}</Animated.View>;
}

/* ---------------- Bob (mascot float) ---------------- */
export function Bob({ children, distance = 7, dur = 3000 }: any) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: dur, useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: dur, useNativeDriver: true }),
      ])
    ).start();
  }, [v, dur]);
  const ty = v.interpolate({ inputRange: [0, 1], outputRange: [0, -distance] });
  const rot = v.interpolate({ inputRange: [0, 0.5, 1], outputRange: ['-2deg', '2deg', '-2deg'] });
  return (
    <Animated.View style={{ transform: [{ translateY: ty }, { rotate: rot }] }}>
      {children}
    </Animated.View>
  );
}

/* ---------------- Pulse (active map node) ---------------- */
export function Pulse({ children, color = C.primary }: any) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.timing(v, { toValue: 1, duration: 1800, useNativeDriver: true })
    ).start();
  }, [v]);
  const scale = v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.5] });
  const opacity = v.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0] });
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={{
          position: 'absolute',
          width: 42,
          height: 42,
          borderRadius: 14,
          backgroundColor: color,
          opacity,
          transform: [{ scale }],
        }}
      />
      {children}
    </View>
  );
}

/* ---------------- Toast ---------------- */
export function Toast({ visible, msg, color = C.gold }: any) {
  const o = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(o, {
      toValue: visible ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [visible, o]);
  return (
    <Animated.View pointerEvents="none" style={[styles.toast, { opacity: o, transform: [{ scale: o }] }]}>
      <Text style={{ color, fontWeight: '800', fontSize: 16 }}>{msg}</Text>
      <Text style={{ color: C.ink, fontWeight: '800', fontSize: 14, marginLeft: 6 }}>XP</Text>
    </Animated.View>
  );
}

/* ============================================================ styles */
const styles = StyleSheet.create({
  chipShell: {
    backgroundColor: C.card,
    borderColor: 'rgba(36,27,75,0.06)',
    borderWidth: 1,
    borderRadius: 16,
    ...SHADOW.soft,
  },
  chipInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  hud: {
    flexDirection: 'row',
    gap: 7,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 8,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 2,
  },
  statusText: { color: C.ink, fontWeight: '800', fontSize: 12 },
  speech: {
    position: 'absolute',
    top: 12,
    right: 16,
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 4,
    borderBottomLeftRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    ...SHADOW.soft,
    zIndex: 2,
  },
  speechText: { color: C.primary, fontWeight: '800', fontSize: 12.5 },
  backBtn: { alignSelf: 'flex-end', paddingVertical: 6 },
  backText: { color: C.sub, fontWeight: '800', fontSize: 14 },
  meter: {
    width: '100%',
    backgroundColor: 'rgba(108,92,231,0.14)',
    overflow: 'hidden',
  },
  meterFill: { overflow: 'hidden', position: 'relative' },
  shine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 80,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  tile: {
    width: '48.5%',
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 8,
    borderRadius: 22,
  },
  aiBadge: {
    position: 'absolute',
    top: 10,
    right: 12,
    backgroundColor: C.primary,
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 2,
    zIndex: 2,
  },
  aiBadgeText: { color: '#fff', fontWeight: '800', fontSize: 9 },
  toast: {
    position: 'absolute',
    top: 70,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 22,
    ...SHADOW.pop,
    zIndex: 50,
  },
});
