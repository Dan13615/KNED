import Phaser from 'phaser';
import { COLORS, FONT, GAME_HEIGHT, GAME_WIDTH } from '../config';
import { MinigameScene } from './MinigameScene';

/** Minijeu d'exemple : attrape les cœurs qui tombent avec le panier (← → ou souris). */
export class CatchHeartsScene extends MinigameScene {
  private basket!: Phaser.GameObjects.Image;
  private hearts!: Phaser.GameObjects.Group;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private score = 0;
  private timeLeft = 0;
  private hud!: Phaser.GameObjects.Text;
  private over = false;

  constructor() {
    super('CatchHearts');
  }

  create(): void {
    const goal = this.param('goal', 10);
    this.score = 0;
    this.timeLeft = this.param('time', 30);
    this.over = false;

    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x2a1f3d).setOrigin(0);
    this.add.rectangle(0, GAME_HEIGHT - 12, GAME_WIDTH, 12, 0x4a3a5f).setOrigin(0);
    this.basket = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT - 14, 'basket').setOrigin(0.5, 1);
    this.hearts = this.add.group();
    this.cursors = this.input.keyboard?.createCursorKeys();
    this.hud = this.add.text(6, 4, '', { fontFamily: FONT, fontSize: '8px', color: COLORS.text });

    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      this.basket.x = Phaser.Math.Clamp(p.x, 8, GAME_WIDTH - 8);
    });

    this.time.addEvent({ delay: 700, loop: true, callback: () => this.spawnHeart() });
    this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        if (this.over) return;
        this.timeLeft--;
        if (this.timeLeft <= 0) this.end(false);
      },
    });

    const intro = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2, `Attrape ${goal} cœurs !`, { fontFamily: FONT, fontSize: '10px', color: COLORS.accent })
      .setOrigin(0.5);
    this.tweens.add({ targets: intro, alpha: 0, delay: 1200, duration: 400 });
    this.cameras.main.fadeIn(300);
  }

  private spawnHeart(): void {
    if (this.over) return;
    const h = this.add.image(Phaser.Math.Between(10, GAME_WIDTH - 10), -8, 'heart');
    h.setData('speed', Phaser.Math.Between(40, 80));
    this.hearts.add(h);
  }

  update(_time: number, delta: number): void {
    const goal = this.param('goal', 10);
    this.hud.setText(`♥ ${this.score}/${goal}   ⏱ ${Math.max(0, this.timeLeft)}s`);
    if (this.over) return;

    const speed = 150 * (delta / 1000);
    if (this.cursors?.left.isDown) this.basket.x -= speed;
    if (this.cursors?.right.isDown) this.basket.x += speed;
    this.basket.x = Phaser.Math.Clamp(this.basket.x, 8, GAME_WIDTH - 8);

    for (const obj of [...this.hearts.getChildren()]) {
      const h = obj as Phaser.GameObjects.Image;
      h.y += (h.getData('speed') as number) * (delta / 1000);
      const caught = Math.abs(h.x - this.basket.x) < 10 && Math.abs(h.y - (this.basket.y - 5)) < 5;
      if (caught) {
        h.destroy();
        this.score++;
        if (this.score >= goal) this.end(true);
      } else if (h.y > GAME_HEIGHT) {
        h.destroy();
      }
    }
  }

  private end(won: boolean): void {
    this.over = true;
    const msg = won ? 'Bravo ♥' : 'Raté... Entrée pour réessayer';
    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2, msg, { fontFamily: FONT, fontSize: '10px', color: COLORS.accent }).setOrigin(0.5);
    if (won) this.time.delayedCall(1000, () => this.win());
    else this.input.keyboard?.once('keydown-ENTER', () => this.retry());
  }
}
