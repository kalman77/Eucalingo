// @ts-nocheck
// Soft color orbs + a few defined "objects" (emoji) drifting behind cards,
// so the frosted glass has real shapes to sit over. RN has no CSS blur, so
// these read through the 0.2 white frost as soft pseudo-glass texture.
import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

export default function AnimatedOrbs({ vivid = false }: any) {
  const a = useRef(new Animated.Value(0)).current;
  const b = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = (val, dur) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(val, { toValue: 1, duration: dur, useNativeDriver: true }),
          Animated.timing(val, { toValue: 0, duration: dur, useNativeDriver: true }),
        ])
      );
    loop(a, 7000).start();
    loop(b, 9000).start();
  }, [a, b]);

  const ty1 = a.interpolate({ inputRange: [0, 1], outputRange: [0, 24] });
  const ty2 = b.interpolate({ inputRange: [0, 1], outputRange: [0, -28] });

  // Visible orbs in the foreground — mid-alpha so cards above show them
  // through their translucent tint without losing readability.
  const alphaA = vivid ? 0.55 : 0.22;
  const alphaB = vivid ? 0.55 : 0.26;
  const alphaC = vivid ? 0.40 : 0.14;

  return (
    <View pointerEvents="none" style={styles.wrap}>
      <Animated.View
        style={[
          styles.orb,
          { width: 280, height: 280, top: -80, right: -70, backgroundColor: `rgba(108,92,231,${alphaA})`, transform: [{ translateY: ty1 }] },
        ]}
      />
      <Animated.View
        style={[
          styles.orb,
          { width: 230, height: 230, top: 260, left: -90, backgroundColor: `rgba(169,155,255,${alphaB})`, transform: [{ translateY: ty2 }] },
        ]}
      />
      <Animated.View
        style={[
          styles.orb,
          { width: 240, height: 240, bottom: 80, right: -80, backgroundColor: `rgba(255,199,90,${alphaC})`, transform: [{ translateY: ty1 }] },
        ]}
      />
      {vivid ? (
        <>
          <Animated.Text style={[styles.obj, { top: 120, left: 28, transform: [{ translateY: ty2 }] }]}>🐨</Animated.Text>
          <Animated.Text style={[styles.obj, { top: 360, right: 36, transform: [{ translateY: ty1 }] }]}>🌿</Animated.Text>
          <Animated.Text style={[styles.obj, { bottom: 200, left: 60, transform: [{ translateY: ty2 }] }]}>⭐</Animated.Text>
          <Animated.Text style={[styles.obj, { top: 240, left: '46%', transform: [{ translateY: ty1 }] }]}>🍃</Animated.Text>
          <Animated.Text style={[styles.obj, { bottom: 120, right: 90, transform: [{ translateY: ty2 }] }]}>✦</Animated.Text>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },
  orb: { position: 'absolute', borderRadius: 999 },
  obj: { position: 'absolute', fontSize: 46, opacity: 0.5 },
});
