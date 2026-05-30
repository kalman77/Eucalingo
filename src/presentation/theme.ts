// @ts-nocheck
// Euca — design tokens (eucalyptus-led, mascot lavender as accent).
// Ported from the Eucalingo web design system (styles.css). Names `C`,
// `SHADOW`, `S` are preserved so existing imports keep working; values and
// extra keys are new.

export const C = {
  // Surface
  bg: '#F4F1EA',
  bgWarm: '#EFE9DC',
  paper: '#FFFFFF',
  paper2: '#FBF7EE',

  // Ink
  ink: '#1B2620',
  ink2: '#3A4A41',
  inkSoft: '#6A766E',
  inkMute: '#9AA39C',
  hair: 'rgba(27,38,32,0.08)',
  hair2: 'rgba(27,38,32,0.14)',

  // Eucalyptus
  leafInk: '#0F2F26',
  leafDeep: '#1F4D3F',
  leaf: '#2F6B53',
  leafMid: '#6FA38A',
  sage: '#A8C2A7',
  mist: '#DCE7D6',
  mist2: '#ECF1E4',

  // Lavender (mascot accent)
  lavDeep: '#4A3C8F',
  lav: '#6F58C9',
  lavMid: '#9A86E0',
  lavSoft: '#DCD3F5',
  lavMist: '#EEE7FB',

  // Warm
  gold: '#E8B84E',
  goldSoft: '#F6E0A1',
  cream: '#F0DDA0',
  coral: '#D97757',
  berry: '#B5476A',

  // Semantic
  good: '#2F6B53',
  warn: '#C98A3E',
  bad: '#C95C44',
  // wrong-answer wash + ink (from quiz/flashcard "again" tones)
  badWash: '#FCEBE2',
  badInk: '#A8492C',
  goodWash: '#E4F0E0',

  // ---- Legacy aliases (so un-migrated code still resolves) ----
  primary: '#1F4D3F', // was indigo; now leaf-deep
  primaryDk: '#0F2F26',
  primaryLt: '#6FA38A',
  card: '#FFFFFF',
  sub: '#6A766E',
  faint: '#9AA39C',
  ok: '#2F6B53',
  no: '#C95C44',
};

// Shadows — soft eucalyptus-tinted elevation. iOS via shadow*, Android via
// elevation. sh1/2/3 mirror the web --sh-1/2/3 scale.
const SH_COLOR = '#0F2F26';
export const SHADOW = {
  sh1: {
    shadowColor: SH_COLOR,
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  sh2: {
    shadowColor: SH_COLOR,
    shadowOpacity: 0.09,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  sh3: {
    shadowColor: SH_COLOR,
    shadowOpacity: 0.14,
    shadowRadius: 32,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  // legacy names
  soft: {
    shadowColor: SH_COLOR,
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  pop: {
    shadowColor: SH_COLOR,
    shadowOpacity: 0.09,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  primary: {
    shadowColor: SH_COLOR,
    shadowOpacity: 0.14,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
};

// Radii
export const R = { xs: 6, sm: 10, md: 14, lg: 20, xl: 28, pill: 9999 };

// Font family keys — match what @expo-google-fonts registers via useFonts.
// If a family fails to load, RN silently falls back to the system font.
export const F = {
  display: 'BricolageGrotesque_700Bold',
  displaySemi: 'BricolageGrotesque_600SemiBold',
  ui: 'Manrope_500Medium',
  uiSemi: 'Manrope_600SemiBold',
  uiBold: 'Manrope_700Bold',
  uiExtra: 'Manrope_800ExtraBold',
  he: 'Heebo_400Regular',
  heBold: 'Heebo_700Bold',
  heExtra: 'Heebo_800ExtraBold',
  mono: 'JetBrainsMono_400Regular',
  monoBold: 'JetBrainsMono_700Bold',
};

// Shared style recipes.
export const S = {
  container: { flex: 1, backgroundColor: C.bg },
  content: { paddingHorizontal: 18, paddingTop: 4, paddingBottom: 30 },

  // Card — single solid paper surface, soft radius, small shadow.
  glass: {
    backgroundColor: C.paper,
    borderRadius: R.lg,
    padding: 16,
    ...SHADOW.sh1,
  },
  glassStrong: {
    backgroundColor: C.paper,
    borderRadius: R.xl,
    ...SHADOW.sh2,
  },
  card: {
    backgroundColor: C.paper,
    borderRadius: R.lg,
    ...SHADOW.sh1,
  },

  // Typography
  h1: { fontFamily: F.display, fontSize: 28, color: C.ink, letterSpacing: -0.6 },
  h2: { fontFamily: F.display, fontSize: 24, color: C.ink, letterSpacing: -0.4, textAlign: 'right' },
  h3: { fontFamily: F.displaySemi, fontSize: 18, color: C.ink, letterSpacing: -0.2 },
  body: { fontFamily: F.ui, fontSize: 15, color: C.ink2, lineHeight: 21 },
  kicker: {
    fontFamily: F.uiBold,
    fontSize: 11,
    letterSpacing: 1.2,
    color: C.leaf,
    textAlign: 'right',
    textTransform: 'uppercase',
  },
  meta: {
    fontFamily: F.uiBold,
    fontSize: 11,
    letterSpacing: 1,
    color: C.inkSoft,
    textTransform: 'uppercase',
  },
  label: {
    fontFamily: F.uiBold,
    fontSize: 13,
    color: C.inkSoft,
    marginTop: 22,
    marginBottom: 10,
    textAlign: 'right',
  },
};
