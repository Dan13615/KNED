import { CatchHeartsScene } from './CatchHeartsScene';

/**
 * Registre des minijeux. Pour en ajouter un :
 * 1. crée une classe qui hérite de MinigameScene (avec super('MonId')),
 * 2. ajoute-la ici,
 * 3. référence-la dans story.ts : minigame: { id: 'MonId', params: {...} }.
 */
export const MINIGAMES = [CatchHeartsScene];
