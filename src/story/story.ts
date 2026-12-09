import type { Chapter } from './types';

/**
 * L'HISTOIRE. Pour ajouter un grand moment : ajoute un objet à ce tableau.
 * Coordonnées en pixels du jeu (320 x 180). Les textes sont des exemples à remplacer.
 */
export const STORY: Chapter[] = [
  {
    id: 'rencontre',
    title: 'Chapitre 1 — La rencontre',
    date: 'JJ/MM/AAAA',
    intro: [
      { type: 'background', color: '#3b2d4f', caption: 'Quelque part, un jour comme les autres...' },
      { type: 'fade', to: 'in' },
      { type: 'actor', id: 'daniil', sprite: 'hero-a', x: -20, y: 120 },
      { type: 'actor', id: 'p2', sprite: 'hero-b', x: 340, y: 120, flip: true },
      { type: 'move', id: 'daniil', x: 130, duration: 1500 },
      { type: 'move', id: 'p2', x: 190, duration: 1500 },
      { type: 'say', who: 'Daniil', text: 'Euh... salut ! (À remplacer par la vraie première phrase.)' },
      { type: 'say', who: '???', text: 'Salut ! (Mets ici le prénom et la réplique.)' },
      { type: 'hearts', id: 'daniil' },
      { type: 'say', text: 'Pour attirer son attention, il faut attraper assez de cœurs...' },
      { type: 'fade', to: 'out' },
    ],
    minigame: { id: 'CatchHearts', params: { goal: 10, time: 30 } },
    outro: [
      { type: 'background', color: '#5a3d6b' },
      { type: 'actor', id: 'daniil', sprite: 'hero-a', x: 140, y: 120 },
      { type: 'actor', id: 'p2', sprite: 'hero-b', x: 180, y: 120, flip: true },
      { type: 'fade', to: 'in' },
      { type: 'hearts', id: 'p2' },
      { type: 'say', who: '???', text: 'On se revoit bientôt ?' },
      { type: 'fade', to: 'out' },
    ],
  },
  {
    id: 'premier-rdv',
    title: 'Chapitre 2 — Le premier rendez-vous',
    date: 'JJ/MM/AAAA',
    intro: [
      { type: 'background', color: '#1f3a4d', caption: 'Quelques jours plus tard...' },
      { type: 'actor', id: 'daniil', sprite: 'hero-a', x: 120, y: 120 },
      { type: 'actor', id: 'p2', sprite: 'hero-b', x: 200, y: 120, flip: true },
      { type: 'fade', to: 'in' },
      { type: 'say', who: 'Daniil', text: 'Chapitre d\'exemple sans minijeu : ajoute le tien !' },
      { type: 'hearts', id: 'daniil' },
      { type: 'wait', ms: 600 },
      { type: 'fade', to: 'out' },
    ],
  },
];
