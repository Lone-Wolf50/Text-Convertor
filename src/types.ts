export type Tone = 'Professional' | 'Witty' | 'Casual' | 'Flirty' | 'Romantic' | 'Formal' | 'Gen Z';

export type Language = 
  | 'English' 
  | 'French' 
  | 'Spanish' 
  | 'Twi' 
  | 'Arabic' 
  | 'Yoruba' 
  | 'Hausa' 
  | 'Portuguese' 
  | 'German' 
  | 'Japanese';

export interface AppState {
  inputText: string;
  transformedText: string;
  selectedTone: Tone;
  selectedLanguage: Language;
  isTransforming: boolean;
  theme: string;
}

export const TONES: Tone[] = ['Professional', 'Witty', 'Casual', 'Flirty', 'Romantic', 'Formal', 'Gen Z'];

export const LANGUAGES: Language[] = [
  'English', 'French', 'Spanish', 'Twi', 'Arabic', 'Yoruba', 'Hausa', 'Portuguese', 'German', 'Japanese'
];

export const THEMES = [
  { id: 'cyber', name: 'Cyber Neon', primary: '#ec4899', secondary: '#1e1b4b', bg: '#020617' },
  { id: 'toxic', name: 'Toxic Lime', primary: '#84cc16', secondary: '#052c12', bg: '#020617' },
  { id: 'electric', name: 'Electric Cyan', primary: '#06b6d4', secondary: '#083344', bg: '#020617' },
  { id: 'magma', name: 'Magma Flare', primary: '#f97316', secondary: '#431407', bg: '#0c0a09' },
  { id: 'elegant', name: 'Slate Gray', primary: '#e7e5e4', secondary: '#1a1a1a', bg: '#0a0a0a' },
];
