// @ts-nocheck
// Visual tokens mirroring KoalaApp.jsx web demo.
// No new deps — fake glass with white opacity + border + shadow,
// fake gradients with stacked views.

export const C = {
  bg: "#EEF0FF",
  bg2: "#E4E6FE",
  ink: "#241B4B",
  sub: "#6B6592",
  faint: "#A9A3CC",
  primary: "#6C5CE7",
  primaryDk: "#5A4BD4",
  primaryLt: "#A99BFF",
  card: "#FFFFFF",
  glass: "rgba(255,255,255,0.2)",
  glassEdge: "rgba(255,255,255,0.3)",
  ok: "#3DD68C",
  no: "#FF6B8A",
  gold: "#FFC75A",
  shadowSoft: "rgba(76,60,160,0.12)",
  shadowDeep: "rgba(76,60,160,0.25)",
};

// Small, soft shadows — subtle lift, no big halo.
// (iOS via shadow*, Android via elevation.)
export const SHADOW = {
  soft: {
    shadowColor: "#4C3CA0",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  pop: {
    shadowColor: "#4C3CA0",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  primary: {
    shadowColor: C.primary,
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
};

// Flat style bag (no StyleSheet.create — keeps merge with inline overrides cheap)
export const S = {
  container: { flex: 1, backgroundColor: C.bg },
  content: { paddingHorizontal: 18, paddingTop: 4, paddingBottom: 30 },

  // clean card recipe — one solid fill, soft rounded corners, hairline edge,
  // small shadow. Single View (no blur underlay) so the card is one color.
  glass: {
    backgroundColor: C.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(36,27,75,0.06)",
    padding: 16,
    ...SHADOW.soft,
  },
  glassStrong: {
    backgroundColor: C.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(36,27,75,0.06)",
    ...SHADOW.pop,
  },

  // typography
  h2: { fontSize: 26, fontWeight: "800", color: C.ink, textAlign: "right" },
  kicker: {
    fontSize: 10.5,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: C.primary,
    textAlign: "right",
    textTransform: "uppercase",
  },
  label: {
    fontSize: 13,
    fontWeight: "800",
    color: C.sub,
    marginTop: 22,
    marginBottom: 10,
    textAlign: "right",
  },
};
