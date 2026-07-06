// Warm, calm, grown-up, 3am-legible. Deep aubergine-ink night surfaces with
// a soft apricot accent — warm without being pastel, calm without being
// clinical. No alarm colors anywhere.

import { TextStyle } from 'react-native';

export const colors = {
  bg: '#1D1620', // deep aubergine-ink
  panel: '#281F2C',
  border: '#3E3244',
  text: '#F1E9E4', // warm off-white
  soft: '#A9998F',
  apricot: '#E09A6C', // the single warm accent
  apricotDeep: '#8F5A3B',
  pillLow: '#4A4133',
  pillMid: '#6B4E32',
  pillHigh: '#8F5A3B',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const radius = { md: 12, lg: 18, pill: 999 } as const;

export const type: Record<'display' | 'title' | 'body' | 'caption', TextStyle> = {
  display: { fontSize: 26, fontWeight: '700', lineHeight: 34 },
  title: { fontSize: 16.5, fontWeight: '600', lineHeight: 24 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 26 }, // night-legible
  caption: { fontSize: 13, fontWeight: '400', lineHeight: 19, letterSpacing: 0.2 },
};
