import Phaser from 'phaser';
import { next } from '../systems/director';

export interface MinigameData {
  chapterIndex: number;
  params: Record<string, unknown>;
}

/**
 * Base de tous les minijeux. Un minijeu hérite de cette classe,
 * lit ses paramètres dans `this.params` et appelle `this.win()` quand c'est gagné.
 */
export abstract class MinigameScene extends Phaser.Scene {
  protected chapterIndex = 0;
  protected params: Record<string, unknown> = {};

  init(data: MinigameData): void {
    this.chapterIndex = data.chapterIndex;
    this.params = data.params ?? {};
  }

  protected param<T>(key: string, fallback: T): T {
    return (this.params[key] as T) ?? fallback;
  }

  /** Termine le minijeu et passe à la suite de l'histoire. */
  protected win(): void {
    this.cameras.main.fadeOut(400, 0, 0, 0);
    this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => next(this, this.chapterIndex, 'minigame'));
  }

  /** Relance le minijeu avec les mêmes paramètres. */
  protected retry(): void {
    this.scene.restart({ chapterIndex: this.chapterIndex, params: this.params });
  }
}
