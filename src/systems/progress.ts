const KEY = 'kned.progress';

export interface Progress {
  /** Index du prochain chapitre à jouer. */
  chapter: number;
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Progress;
  } catch { /* sauvegarde illisible : on repart de zéro */ }
  return { chapter: 0 };
}

export function saveProgress(p: Progress): void {
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function resetProgress(): void {
  localStorage.removeItem(KEY);
}
