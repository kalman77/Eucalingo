// @ts-nocheck
// Shared visual primitives — eucalyptus design system (ported from Eucalingo).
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
import Svg, { Path, Circle } from 'react-native-svg';
import { C, S, SHADOW, R, F } from '../theme';

/* ---------------- 3D stat icons ----------------
   Eucalingo character-sheet icons (assets/icons). Only transparent-background
   PNGs are used; the *-icon.png variants ship with a solid square background,
   so each maps to its transparent twin (points/gems/streak/level). */
const ICONS = {
  // new design names
  xp: require('../../../assets/icons/points.png'),
  star: require('../../../assets/icons/points.png'),
  gem: require('../../../assets/icons/gems.png'),
  streak: require('../../../assets/icons/streak.png'),
  leaf: require('../../../assets/icons/streak.png'),
  shield: require('../../../assets/icons/level.png'),
  level: require('../../../assets/icons/level.png'),
  // legacy
  points: require('../../../assets/icons/points.png'),
  gems: require('../../../assets/icons/gems.png'),
};
export function StatIcon({ name, size = 18, style }: any) {
  const src = ICONS[name];
  if (!src) return null;
  return <Image source={src} resizeMode="contain" style={[{ width: size, height: size }, style]} />;
}

/* ---------------- Card ---------------- */
export function GlassCard({ style, strong, children, contentStyle, ...rest }: any) {
  const baseRecipe = strong ? S.glassStrong : S.glass;
  return (
    <View style={[baseRecipe, style, contentStyle]} {...rest}>
      {children}
    </View>
  );
}

/* ---------------- Stat pill (HUD) ----------------
   icon art + tabular value on a paper pill. */
export function StatPill({ kind = 'xp', val, dark }: any) {
  return (
    <View
      style={[
        styles.pill,
        dark ? { backgroundColor: 'rgba(255,255,255,0.10)' } : { backgroundColor: C.paper, ...SHADOW.sh1 },
      ]}
    >
      <StatIcon name={kind} size={20} />
      <Text style={[styles.pillVal, { color: dark ? '#fff' : C.ink }]}>{val}</Text>
    </View>
  );
}

/* Back-compat Chip (old HUD used <Chip iconName=.. val=..>). */
export function Chip({ iconName, kind, val, dark }: any) {
  return <StatPill kind={kind || iconName || 'xp'} val={val} dark={dark} />;
}

/* ---------------- HUD row (greeting header pills) ---------------- */
export function HUD({ streak = 7, gems = 142, xp = '1.2k' }: any) {
  return (
    <View style={styles.hud}>
      <StatPill kind="streak" val={streak} />
      <StatPill kind="gem" val={gems} />
      <StatPill kind="xp" val={xp} />
    </View>
  );
}

/* ---------------- Hearts (lives) — coral SVG ---------------- */
export function Hearts({ total = 5, lost = 0, size = 22 }: any) {
  return (
    <View style={{ flexDirection: 'row', gap: 4 }}>
      {Array.from({ length: total }).map((_, i) => {
        const filled = i < total - lost;
        return (
          <Svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{ opacity: filled ? 1 : 0.25 }}>
            <Path
              d="M12 21s-7.5-4.6-9.5-9.4C1 7.7 3.4 4 7 4c1.9 0 3.6 1 5 2.6C13.4 5 15.1 4 17 4c3.6 0 6 3.7 4.5 7.6C19.5 16.4 12 21 12 21Z"
              fill={filled ? C.coral : 'transparent'}
              stroke={C.coral}
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
          </Svg>
        );
      })}
    </View>
  );
}

/* ---------------- Eucalyptus leaf (decorative) ---------------- */
export function Leaf({ size = 28, color = C.leaf, style }: any) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" style={style}>
      <Path d="M3 22C7 8 19 4 25 4c-1 7-4 18-18 22-2-3-3-4-4-4Z" fill={color} opacity={0.9} />
      <Path d="M3 22C9 13 18 7 25 4" stroke={C.leafInk} strokeWidth={0.8} fill="none" opacity={0.5} />
    </Svg>
  );
}

/* ---------------- Button (3D press) ----------------
   variant: primary (leaf) | lav | ghost | gold. The depth shadow sits on a
   wrapper View; the face translates down on press to "compress" it. */
const BTN_VARIANTS = {
  primary: { bg: C.leafDeep, edge: C.leafInk, fg: '#fff' },
  lav: { bg: C.lav, edge: C.lavDeep, fg: '#fff' },
  gold: { bg: C.gold, edge: '#B88F2A', fg: C.leafInk },
  ghost: { bg: C.paper, edge: 'transparent', fg: C.ink, hairline: true },
};
export function Button({ title, onPress, variant = 'primary', style, textStyle, children, disabled }: any) {
  const v = BTN_VARIANTS[variant] || BTN_VARIANTS.primary;
  const down = useRef(new Animated.Value(0)).current;
  const ty = down.interpolate({ inputRange: [0, 1], outputRange: [0, 3] });
  const to = (val) => Animated.spring(down, { toValue: val, useNativeDriver: true, friction: 8, tension: 200 }).start();
  return (
    <View style={[{ alignSelf: 'stretch' }, style]}>
      <View style={[styles.btnEdge, { backgroundColor: v.edge === 'transparent' ? 'transparent' : v.edge }]} />
      <Pressable onPress={onPress} onPressIn={() => to(1)} onPressOut={() => to(0)} disabled={disabled}>
        <Animated.View
          style={[
            styles.btnFace,
            { backgroundColor: v.bg, transform: [{ translateY: ty }] },
            v.hairline && { borderWidth: 1.5, borderColor: C.hair2 },
            disabled && { opacity: 0.5 },
          ]}
        >
          {children || <Text style={[styles.btnText, { color: v.fg }, textStyle]}>{title}</Text>}
        </Animated.View>
      </Pressable>
    </View>
  );
}

/* ---------------- Section header ---------------- */
export function Head({ kicker, title, onBack, right }: any) {
  return (
    <View style={{ marginBottom: 14 }}>
      {onBack && (
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>‹ חזרה</Text>
        </TouchableOpacity>
      )}
      <View style={{ flexDirection: 'row-reverse', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 8 }}>
        <View>
          {kicker ? <Text style={S.kicker}>{kicker}</Text> : null}
          <Text style={[S.h2, { marginTop: 4 }]}>{title}</Text>
        </View>
        {right}
      </View>
    </View>
  );
}

/* ---------------- Meter (slim progress) ---------------- */
export function Meter({ pct = 0, height = 6, fillColor = C.leaf, track = C.hair }: any) {
  return (
    <View style={{ width: '100%', height, borderRadius: height, backgroundColor: track, overflow: 'hidden' }}>
      <View
        style={{
          width: `${Math.max(0, Math.min(100, pct))}%`,
          height: '100%',
          borderRadius: height,
          backgroundColor: fillColor,
        }}
      />
    </View>
  );
}

/* ---------------- Animated press wrapper ---------------- */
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
      onPressIn={() => to(0.96)}
      onPressOut={() => to(1)}
      disabled={disabled}
      style={outer}
    >
      <Animated.View style={[visualShell, { transform: [{ scale: s }] }]}>{children}</Animated.View>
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
      <Text style={{ fontFamily: F.uiExtra, fontSize: 13.5, color: C.ink }}>{label}</Text>
    </Press>
  );
}

/* ---------------- Staggered fade-up ---------------- */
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
  return <Animated.View style={{ transform: [{ translateY: ty }, { rotate: rot }] }}>{children}</Animated.View>;
}

/* ---------------- Pulse (active map node) ---------------- */
export function Pulse({ children, color = C.gold }: any) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(Animated.timing(v, { toValue: 1, duration: 1800, useNativeDriver: true })).start();
  }, [v]);
  const scale = v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.6] });
  const opacity = v.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0] });
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={{
          position: 'absolute',
          width: 64,
          height: 64,
          borderRadius: 32,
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
    Animated.timing(o, { toValue: visible ? 1 : 0, duration: 220, useNativeDriver: true }).start();
  }, [visible, o]);
  return (
    <Animated.View pointerEvents="none" style={[styles.toast, { opacity: o, transform: [{ scale: o }] }]}>
      <Text style={{ color, fontFamily: F.uiExtra, fontSize: 16 }}>{msg}</Text>
      <Text style={{ color: C.ink, fontFamily: F.uiExtra, fontSize: 14, marginLeft: 6 }}>XP</Text>
    </Animated.View>
  );
}

/* ============================================================ styles */
const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 5,
    paddingLeft: 6,
    paddingRight: 12,
    borderRadius: R.pill,
  },
  pillVal: { fontFamily: F.uiExtra, fontSize: 13.5 },
  hud: {
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'flex-end',
  },
  btnEdge: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 4,
    bottom: -4,
    borderRadius: R.pill,
  },
  btnFace: {
    borderRadius: R.pill,
    paddingVertical: 14,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.sh1,
  },
  btnText: { fontFamily: F.uiBold, fontSize: 15 },
  backBtn: { alignSelf: 'flex-end', paddingVertical: 6 },
  backText: { color: C.inkSoft, fontFamily: F.uiBold, fontSize: 14 },
  tile: {
    width: '48.5%',
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 8,
    borderRadius: R.lg,
  },
  aiBadge: {
    position: 'absolute',
    top: 10,
    right: 12,
    backgroundColor: C.lav,
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 2,
    zIndex: 2,
  },
  aiBadgeText: { color: '#fff', fontFamily: F.uiExtra, fontSize: 9 },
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
    ...SHADOW.sh2,
    zIndex: 50,
  },
});
