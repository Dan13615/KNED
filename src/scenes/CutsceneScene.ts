import Phaser from 'phaser';
import { COLORS, FONT, GAME_HEIGHT, GAME_WIDTH } from '../config';
import { STORY } from '../story/story';
import type { CutsceneStep } from '../story/types';
import { next, type Phase } from '../systems/director';

interface CutsceneData {
  chapterIndex: number;
  phase: Extract<Phase, 'intro' | 'outro'>;
}

/** Joue une liste d'instructions (voir story/types.ts) les unes après les autres. */
export class CutsceneScene extends Phaser.Scene {
  private actors = new Map<string, Phaser.GameObjects.Image>();
  private bg!: Phaser.GameObjects.Rectangle;
  private bgImage?: Phaser.GameObjects.Image;
  private caption!: Phaser.GameObjects.Text;
  private box!: Phaser.GameObjects.Container;
  private nameText!: Phaser.GameObjects.Text;
  private bodyText!: Phaser.GameObjects.Text;

  constructor() {
    super('Cutscene');
  }

  create(data: CutsceneData): void {
    this.actors.clear();
    this.bgImage = undefined;
    this.bg = this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, COLORS.bg).setOrigin(0);
    this.caption = this.add
      .text(GAME_WIDTH / 2, 20, '', { fontFamily: FONT, fontSize: '8px', color: COLORS.dim })
      .setOrigin(0.5)
      .setDepth(10);

    // Boîte de dialogue
    const panel = this.add.rectangle(0, 0, GAME_WIDTH - 16, 44, 0x000000, 0.75).setOrigin(0).setStrokeStyle(1, 0xfff4e0);
    this.nameText = this.add.text(6, 3, '', { fontFamily: FONT, fontSize: '8px', color: COLORS.accent });
    this.bodyText = this.add.text(6, 14, '', {
      fontFamily: FONT,
      fontSize: '8px',
      color: COLORS.text,
      wordWrap: { width: GAME_WIDTH - 30 },
    });
    this.box = this.add.container(8, GAME_HEIGHT - 52, [panel, this.nameText, this.bodyText]).setDepth(20).setVisible(false);

    const chapter = STORY[data.chapterIndex];
    const steps: CutsceneStep[] = data.phase === 'intro' ? chapter.intro : chapter.outro ?? [];

    void (async () => {
      if (data.phase === 'intro') await this.titleCard(chapter.title, chapter.date);
      for (const step of steps) await this.run(step);
      next(this, data.chapterIndex, data.phase);
    })();
  }

  private async titleCard(title: string, date?: string): Promise<void> {
    this.cameras.main.setAlpha(1);
    const t = this.add.text(GAME_WIDTH / 2, 80, title, { fontFamily: FONT, fontSize: '10px', color: COLORS.text }).setOrigin(0.5).setDepth(30);
    const d = this.add.text(GAME_WIDTH / 2, 96, date ?? '', { fontFamily: FONT, fontSize: '8px', color: COLORS.dim }).setOrigin(0.5).setDepth(30);
    await this.wait(1800);
    await this.tween({ targets: [t, d], alpha: 0, duration: 400 });
    t.destroy();
    d.destroy();
  }

  private async run(step: CutsceneStep): Promise<void> {
    switch (step.type) {
      case 'background': {
        this.bg.setFillStyle(Phaser.Display.Color.HexStringToColor(step.color).color);
        this.bgImage?.destroy();
        this.bgImage = step.image ? this.add.image(0, 0, step.image).setOrigin(0).setDepth(0) : undefined;
        this.caption.setText(step.caption ?? '');
        return;
      }
      case 'actor': {
        this.actors.get(step.id)?.destroy();
        const img = this.add.image(Math.round(step.x), Math.round(step.y), step.sprite).setOrigin(0.5, 1).setFlipX(!!step.flip).setDepth(5);
        this.actors.set(step.id, img);
        return;
      }
      case 'move': {
        const a = this.actors.get(step.id);
        if (!a) return;
        const bob = this.tweens.add({ targets: a, scaleY: 0.92, yoyo: true, repeat: -1, duration: 120 });
        await this.tween({ targets: a, x: step.x, y: step.y ?? a.y, duration: step.duration ?? 1000 });
        bob.stop();
        a.setScale(1);
        return;
      }
      case 'say':
        return this.say(step.who, step.text);
      case 'wait':
        return this.wait(step.ms);
      case 'hearts': {
        const a = this.actors.get(step.id);
        if (!a) return;
        for (let i = 0; i < 3; i++) {
          const h = this.add.image(a.x + (i - 1) * 6, a.y - a.height, 'heart').setDepth(15);
          this.tweens.add({ targets: h, y: h.y - 24, alpha: 0, duration: 900, delay: i * 150, onComplete: () => h.destroy() });
        }
        return this.wait(1100);
      }
      case 'fade': {
        const cam = this.cameras.main;
        const d = step.duration ?? 500;
        return new Promise((res) => {
          if (step.to === 'out') {
            cam.fadeOut(d, 0, 0, 0);
            cam.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => res());
          } else {
            cam.fadeIn(d, 0, 0, 0);
            cam.once(Phaser.Cameras.Scene2D.Events.FADE_IN_COMPLETE, () => res());
          }
        });
      }
    }
  }

  /** Effet machine à écrire ; une pression termine le texte, la suivante passe à la suite. */
  private say(who: string | undefined, text: string): Promise<void> {
    this.box.setVisible(true);
    this.nameText.setText(who ?? '');
    this.bodyText.setText('');
    return new Promise((resolve) => {
      let i = 0;
      const timer = this.time.addEvent({
        delay: 30,
        repeat: text.length - 1,
        callback: () => this.bodyText.setText(text.slice(0, ++i)),
      });
      const onPress = () => {
        if (i < text.length) {
          timer.remove();
          i = text.length;
          this.bodyText.setText(text);
          return;
        }
        this.input.keyboard?.off('keydown-SPACE', onPress);
        this.input.keyboard?.off('keydown-ENTER', onPress);
        this.input.off('pointerdown', onPress);
        this.box.setVisible(false);
        resolve();
      };
      this.input.keyboard?.on('keydown-SPACE', onPress);
      this.input.keyboard?.on('keydown-ENTER', onPress);
      this.input.on('pointerdown', onPress);
    });
  }

  private wait(ms: number): Promise<void> {
    return new Promise((res) => this.time.delayedCall(ms, res));
  }

  private tween(config: Phaser.Types.Tweens.TweenBuilderConfig): Promise<void> {
    return new Promise((res) => this.tweens.add({ ...config, onComplete: () => res() }));
  }
}
