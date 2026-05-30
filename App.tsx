// @ts-nocheck
import React, { useCallback } from 'react';
import { View, Text, StyleSheet, StatusBar as RNStatusBar, Pressable, Platform } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

import MapScreen from './src/presentation/screens/MapScreen';
import ExamScreen from './src/presentation/screens/ExamScreen';
import RanksScreen from './src/presentation/screens/RanksScreen';
import ProfileScreen from './src/presentation/screens/ProfileScreen';
import FlashcardsScreen from './src/presentation/screens/FlashcardsScreen';
import QuizScreen from './src/presentation/screens/QuizScreen';

import { LiquidGlassProvider } from './src/presentation/components/LiquidGlass';
import { useAppFonts } from './src/presentation/fonts';
import { C, F, SHADOW } from './src/presentation/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

SplashScreen.preventAutoHideAsync().catch(() => {});

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

// RTL tab order: Map · Cards · Exam · Ranks · Profile
const TABS = [
  { id: 'MapTab', label: 'מפה', icon: 'map' },
  { id: 'CardsTab', label: 'כרטיסים', icon: 'cards' },
  { id: 'ExamTab', label: 'בחינה', icon: 'exam' },
  { id: 'RanksTab', label: 'דירוגים', icon: 'ranks' },
  { id: 'ProfileTab', label: 'פרופיל', icon: 'me' },
];

function TabIcon({ kind, active }: any) {
  const stroke = active ? C.leafDeep : C.inkSoft;
  const fill = active ? C.mist : 'transparent';
  const p = { stroke, strokeWidth: 1.7, fill, strokeLinejoin: 'round', strokeLinecap: 'round' };
  const line = { stroke, strokeWidth: 1.7, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' };
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      {kind === 'map' && (
        <>
          <Path {...p} d="M9 3 4 5v16l5-2 6 2 5-2V3l-5 2-6-2Z" />
          <Path {...line} d="M9 3v16M15 5v16" />
        </>
      )}
      {kind === 'cards' && (
        <>
          <Rect {...p} x={3} y={6} width={14} height={14} rx={3} />
          <Rect {...p} x={7} y={3} width={14} height={14} rx={3} />
        </>
      )}
      {kind === 'exam' && (
        <>
          <Path {...p} d="M5 5h11l3 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
          <Path {...line} d="m8 13 2 2 4-4" />
        </>
      )}
      {kind === 'ranks' && (
        <>
          <Path {...p} d="M7 4h10v3a5 5 0 0 1-10 0V4Z" />
          <Path {...line} d="M4 4h3v3a3 3 0 0 1-3-3ZM17 4h3a3 3 0 0 1-3 3V4Z" />
          <Path {...line} d="M9 20h6M12 14v6" />
        </>
      )}
      {kind === 'me' && (
        <>
          <Circle {...p} cx={12} cy={9} r={4} />
          <Path {...line} d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
        </>
      )}
    </Svg>
  );
}

function CustomTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 10) + 8 }]}>
      {state.routes.map((route, i) => {
        const meta = TABS.find((t) => t.id === route.name) || TABS[0];
        const focused = state.index === i;
        const onPress = () => {
          const ev = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !ev.defaultPrevented) navigation.navigate(route.name);
        };
        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={({ pressed }) => [styles.tabBtn, pressed && { opacity: 0.6 }]}
            android_ripple={{ color: 'rgba(47,107,83,0.12)', borderless: true }}
          >
            <TabIcon kind={meta.icon} active={focused} />
            <Text
              style={{
                fontFamily: F.uiBold,
                fontSize: 10,
                letterSpacing: 0.2,
                color: focused ? C.leafDeep : C.inkSoft,
                marginTop: 4,
              }}
            >
              {meta.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function TabShell() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: 'transparent' } }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="MapTab" component={MapScreen} />
      <Tab.Screen name="CardsTab" component={FlashcardsScreen} />
      <Tab.Screen name="ExamTab" component={ExamScreen} />
      <Tab.Screen name="RanksTab" component={RanksScreen} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const fontsLoaded = useAppFonts();
  const onReady = useCallback(() => {
    if (fontsLoaded) SplashScreen.hideAsync().catch(() => {});
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <RNStatusBar
        barStyle="dark-content"
        translucent={Platform.OS === 'android'}
        backgroundColor="transparent"
      />
      <LiquidGlassProvider style={{ backgroundColor: C.bg }}>
        <NavigationContainer theme={navTheme} onReady={onReady}>
          <Stack.Navigator
            screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }}
          >
            <Stack.Screen name="Main" component={TabShell} />
            <Stack.Screen name="Flashcards" component={FlashcardsScreen} />
            <Stack.Screen name="Quiz" component={QuizScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </LiquidGlassProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: C.paper,
    borderTopWidth: 1,
    borderTopColor: C.hair,
    paddingTop: 10,
    paddingHorizontal: 8,
  },
  tabBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 2 },
});
