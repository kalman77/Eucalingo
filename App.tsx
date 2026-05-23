// @ts-nocheck
import React from 'react';
import { View, Text, StyleSheet, StatusBar as RNStatusBar, Pressable, Platform } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import HomeScreen from './src/presentation/screens/HomeScreen';
import MapScreen from './src/presentation/screens/MapScreen';
import ExamScreen from './src/presentation/screens/ExamScreen';
import RanksScreen from './src/presentation/screens/RanksScreen';
import FlashcardsScreen from './src/presentation/screens/FlashcardsScreen';
import QuizScreen from './src/presentation/screens/QuizScreen';

import { HUD } from './src/presentation/components/UI';
import { LiquidGlassProvider } from './src/presentation/components/LiquidGlass';
import { C, SHADOW } from './src/presentation/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Default nav theme paints an opaque white root that buries the
// LiquidGlassProvider's orb/object background. Make it transparent.
const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

const TABS = [
  { id: 'HomeTab', label: 'בית', icon: '🏠' },
  { id: 'MapTab', label: 'מסע', icon: '🗺️' },
  { id: 'ExamTab', label: 'מבחן', icon: '🎓' },
  { id: 'RanksTab', label: 'דירוג', icon: '🏆' },
];

function CustomTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.tabBar,
        { paddingBottom: Math.max(insets.bottom, 10) + 6 },
      ]}
    >
      {state.routes.map((route, i) => {
        const meta = TABS.find((t) => t.id === route.name) || TABS[0];
        const focused = state.index === i;
        const onPress = () => {
          const ev = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !ev.defaultPrevented) navigation.navigate(route.name);
        };
        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={({ pressed }) => [
              styles.tabBtn,
              pressed && { opacity: 0.65 },
            ]}
            android_ripple={{ color: 'rgba(108,92,231,0.12)', borderless: true }}
          >
            <View style={[styles.pill, focused && styles.pillOn]}>
              <Text style={{ fontSize: 19, opacity: focused ? 1 : 0.7 }}>{meta.icon}</Text>
            </View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: focused ? '800' : '600',
                color: focused ? C.primary : C.faint,
                marginTop: 2,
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
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.shell}>
      <View style={{ paddingTop: insets.top + 4 }}>
        <HUD />
      </View>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: 'transparent' },
        }}
        tabBar={(props) => <CustomTabBar {...props} />}
      >
        <Tab.Screen name="HomeTab" component={HomeScreen} />
        <Tab.Screen name="MapTab" component={MapScreen} />
        <Tab.Screen name="ExamTab" component={ExamScreen} />
        <Tab.Screen name="RanksTab" component={RanksScreen} />
      </Tab.Navigator>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <RNStatusBar
        barStyle="dark-content"
        translucent={Platform.OS === 'android'}
        backgroundColor="transparent"
      />
      <LiquidGlassProvider style={{ backgroundColor: C.bg }}>
        <NavigationContainer theme={navTheme}>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: 'transparent' },
            }}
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
  shell: { flex: 1, backgroundColor: 'transparent' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.7)',
    paddingTop: 8,
    paddingHorizontal: 8,
    ...SHADOW.soft,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  pill: {
    width: 46,
    height: 34,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillOn: { backgroundColor: 'rgba(108,92,231,0.18)' },
});
