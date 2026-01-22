
export enum AppState {
  WELCOME = 'WELCOME',
  BREATHING = 'BREATHING',
  MEDITATION = 'MEDITATION'
}

export enum BreathPhase {
  INHALE = 'INHALE',
  HOLD = 'HOLD',
  EXHALE = 'EXHALE'
}

export interface SoundEnvironment {
  id: string;
  name: string;
  type: 'pad' | 'water' | 'bells';
  color: string;
}
