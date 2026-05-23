// @ts-nocheck
// Background container + clean card fill. (Glass/blur dropped — native-stack
// composites scenes above any provider background, and Android has no working
// backdrop blur on this stack. Cards are clean solid-white with soft shadow.)
import React, { createContext, useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { C } from '../theme';

const Ctx = createContext(null);

export function LiquidGlassProvider({ children, style }: any) {
  return (
    <Ctx.Provider value={null}>
      <View style={[styles.root, style]}>{children}</View>
    </Ctx.Provider>
  );
}

export function useBlurTarget() {
  return useContext(Ctx);
}

// Paints the card surface. UI.js strips backgroundColor off cards and relies
// on this to fill, so keep it near-opaque for a clean, readable card.
export function FrostedBlur({ style, tint = 'light', children }: any) {
  const fill = tint === 'dark' ? 'rgba(36,27,75,0.92)' : 'rgba(255,255,255,0.92)';
  return (
    <View pointerEvents="none" style={style}>
      <View style={[StyleSheet.absoluteFillObject, { backgroundColor: fill }]} />
      {children}
    </View>
  );
}

export const FrostedFill = StyleSheet.absoluteFillObject;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  fg: { flex: 1 },
});
