import Phaser from 'phaser';
import { COLORS, FONT, GAME_HEIGHT, GAME_WIDTH } from '../config';
import { playChapter } from '../systems/director';
import { loadProgress, resetProgress } from '../systems/progress';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('Title');
  }

  create(data: { ended?: boolean }): void {
    const cx = GAME_WIDTH / 2;
    this.add.text(cx, 50, 'KNED', { fontFamily: FONT, fontSize: '32px', color: COLORS.accent }).setOrigin(0.5);
    this.add
      .text(cx, 80, data.ended ? 'Fin... pour l\'instant ♥' : 'Notre histoire', { fontFamily: FONT, fontSize: '10px', color: COLORS.text })
      .setOrigin(0.5);

    const progress = loadProgress();
    const canContinue = progress.chapter > 0 && !data.ended;
    const hint = canContinue ? 'Entrée : continuer   N : recommencer' : 'Appuie sur Entrée';
    const prompt = this.add.text(cx, 140, hint, { fontFamily: FONT, fontSize: '8px', color: COLORS.dim }).setOrigin(0.5);
    this.tweens.add({ targets: prompt, alpha: 0.3, yoyo: true, repeat: -1, duration: 700 });

    const heart = this.add.image(cx, 105, 'heart').setScale(2);
    this.tweens.add({ targets: heart, y: 101, yoyo: true, repeat: -1, duration: 500, ease: 'Sine.easeInOut' });

    const start = (fromZero: boolean) => {
      if (fromZero) resetProgress();
      playChapter(this, fromZero ? 0 : progress.chapter);
    };
    this.input.keyboard?.once('keydown-ENTER', () => start(!canContinue));
    this.input.keyboard?.once('keydown-N', () => start(true));
    this.input.once('pointerdown', () => start(!canContinue));
  }
}
