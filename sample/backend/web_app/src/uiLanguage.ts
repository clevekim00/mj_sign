// Interface language is independent of the chosen speech / sign recognition profile.
import { useSyncExternalStore } from 'react';
import messages from './messages.json' with { type: 'json' };

// This order also defines the columns in messages.json.
export const languages = ['ko', 'en', 'ja', 'zh', 'fr', 'de', 'es'];
const english = languages.indexOf('en');
export type Key = keyof typeof messages;
export type Status = Key | '' | {key: Key; value: string};
const storageKey = 'linguasign.ui';
const listeners = new Set<() => void>();

export function displayColumn(requested: string | null, saved: string | null, browser: readonly string[]) {
  for (const choice of [requested, saved, ...browser]) {
    const i = languages.indexOf(choice?.split('-')[0].toLowerCase() ?? '');
    if (i >= 0) return i;
  }
  return english;
}

function initial() {
  if (typeof window === 'undefined') return english;
  let saved: string | null = null;
  try { saved = localStorage.getItem(storageKey); } catch { /* Storage is optional. */ }
  const browser = navigator.languages?.length ? navigator.languages : [navigator.language];
  return displayColumn(new URLSearchParams(location.search).get('lang'), saved, browser);
}

let current = initial();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};

export function setLanguage(code: string) {
  const next = languages.indexOf(code);
  if (next < 0) return;
  current = next;
  try { localStorage.setItem(storageKey, code); } catch { /* Private browsing */ }
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.set('lang', code);
    history.replaceState(history.state, '', url);
  }
  listeners.forEach(listener => listener());
}

export function useUi() {
  const column = useSyncExternalStore(subscribe, () => current, () => english);
  const t = (key: Key) => messages[key][column];
  const describe = (status: Status) => {
    if (!status) return '';
    if (typeof status === 'string') return t(status);
    return t(status.key) + status.value;
  };
  return { lang: languages[column], t, describe };
}
