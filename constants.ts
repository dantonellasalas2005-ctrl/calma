
import { SoundEnvironment } from './types';

export const BREATH_CONFIG = {
  INHALE_DURATION: 4000,
  HOLD_DURATION: 2000,
  EXHALE_DURATION: 6000,
};

export const SOUND_ENVIRONMENTS: SoundEnvironment[] = [
  { id: 'ethereal', name: 'Seda Etérea', type: 'pad', color: '#FBCFE8' },
  { id: 'water', name: 'Manantial Suave', type: 'water', color: '#DBEAFE' },
  { id: 'chimes', name: 'Brisa de Cristal', type: 'bells', color: '#F3E8FF' },
];

export const COLORS = {
  pastelPink: '#FDF2F2',
  softPink: '#F9A8D4',
  deepPink: '#BE185D',
  cream: '#FFF9F9',
  beige: '#F5F5DC',
};
