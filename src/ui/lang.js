// Langue de l'interface. Les sources sont en anglais ; h() et les quelques textes directs passent par t().
import { FR } from './fr.js';
import { DE } from './de.js';

const DICTS = { fr: FR, de: DE };
let lang = 'fr';
export const LANGUAGES = [['fr', 'Français'], ['en', 'English'], ['de', 'Deutsch']];
export const setLanguage = l => { lang = l === 'de' || l === 'en' ? l : 'fr'; document.documentElement.lang = lang; };
/** t('{0} of {1}', 3, 12). Une valeur n'est pas traduite elle-même. */
export function t(text, ...values) {
  const s = DICTS[lang]?.[text] || text;
  return values.length ? s.replace(/\{(\d)\}/g, (_, i) => values[i]) : s;
}
/** Séparateur décimal et séparateur de milliers. */
export const point = () => (lang === 'fr' ? ',' : lang === 'de' ? ',' : '.');
export const thousands = () => (lang === 'fr' ? '\u202f' : lang === 'de' ? '.' : ',');
