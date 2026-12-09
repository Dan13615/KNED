import Phaser from 'phaser';
import { STORY } from '../story/story';
import { saveProgress } from './progress';

/**
 * Le "réalisateur" : enchaîne intro → minijeu → outro → chapitre suivant.
 * Toutes les scènes passent par lui pour avancer dans l'histoire.
 */
export type Phase = 'intro' | 'minigame' | 'outro';

export function playChapter(scene: Phaser.Scene, index: number, phase: Phase = 'intro'): void {
  const chapter = STORY[index];
  if (!chapter) {
    saveProgress({ chapter: 0 });
    scene.scene.start('Title', { ended: true });
    return;
  }
  saveProgress({ chapter: index });

  if (phase === 'intro') {
    scene.scene.start('Cutscene', { chapterIndex: index, phase: 'intro' });
  } else if (phase === 'minigame') {
    if (chapter.minigame) {
      scene.scene.start(chapter.minigame.id, { chapterIndex: index, params: chapter.minigame.params ?? {} });
    } else {
      playChapter(scene, index, 'outro');
    }
  } else {
    if (chapter.outro?.length) {
      scene.scene.start('Cutscene', { chapterIndex: index, phase: 'outro' });
    } else {
      playChapter(scene, index + 1);
    }
  }
}

/** Appelé quand une phase est terminée. */
export function next(scene: Phaser.Scene, index: number, finished: Phase): void {
  if (finished === 'intro') playChapter(scene, index, 'minigame');
  else if (finished === 'minigame') playChapter(scene, index, 'outro');
  else playChapter(scene, index + 1);
}
