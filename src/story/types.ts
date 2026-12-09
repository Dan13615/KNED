/** Une instruction de cinématique. La cinématique les exécute dans l'ordre. */
export type CutsceneStep =
  /** Change le décor (couleur unie pour l'instant ; plus tard une image : `image: 'paris'`). */
  | { type: 'background'; color: string; image?: string; caption?: string }
  /** Fait apparaître un personnage. `sprite` = clé de texture (voir BootScene). */
  | { type: 'actor'; id: string; sprite: string; x: number; y: number; flip?: boolean }
  /** Déplace un personnage (durée en ms). */
  | { type: 'move'; id: string; x: number; y?: number; duration?: number }
  /** Affiche une ligne de dialogue ; le joueur appuie sur Espace / Entrée / clic pour continuer. */
  | { type: 'say'; who?: string; text: string }
  /** Pause en ms. */
  | { type: 'wait'; ms: number }
  /** Petits cœurs qui s'envolent au-dessus d'un personnage. */
  | { type: 'hearts'; id: string }
  /** Fondu au noir (out) ou depuis le noir (in). */
  | { type: 'fade'; to: 'in' | 'out'; duration?: number };

export interface MinigameRef {
  /** Clé de la scène Phaser du minijeu (voir src/minigames/index.ts). */
  id: string;
  /** Paramètres libres passés au minijeu (difficulté, textes...). */
  params?: Record<string, unknown>;
}

/** Un grand moment de l'histoire : cinématique d'intro → minijeu (optionnel) → cinématique de fin. */
export interface Chapter {
  id: string;
  title: string;
  date?: string;
  intro: CutsceneStep[];
  minigame?: MinigameRef;
  outro?: CutsceneStep[];
}
