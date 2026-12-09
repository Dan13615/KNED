import Phaser from 'phaser';
import { makePixelTexture } from '../systems/pixels';

const HERO = [
  '....hhhh....',
  '...hhhhhh...',
  '...hssssh...',
  '...sesses...',
  '...ssssss...',
  '....ssss....',
  '...cccccc...',
  '..cccccccc..',
  '..scccccs...',
  '..scccccs...',
  '...cccccc...',
  '...pp..pp...',
  '...pp..pp...',
  '...bb..bb...',
];

const HEART = [
  '.rr.rr.',
  'rrrrrrr',
  'rwrrrrr',
  'rrrrrrr',
  '.rrrrr.',
  '..rrr..',
  '...r...',
];

const BASKET = [
  'b..............b',
  'bbbbbbbbbbbbbbbb',
  '.bdbdbdbdbdbdbb.',
  '.bbbbbbbbbbbbbb.',
  '..bdbdbdbdbdbb..',
  '..bbbbbbbbbbbb..',
];

/** Génère les textures placeholder puis lance l'écran titre. */
export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload(): void {
    // Les vrais assets iront ici, ex : this.load.image('paris', 'assets/bg/paris.png');
  }

  create(): void {
    const skin = 0xf2c6a0;
    makePixelTexture(this, 'hero-a', HERO, { h: 0x3a2a1e, s: skin, e: 0x1a1423, c: 0x3f6fd8, p: 0x2b2b3a, b: 0x111111 });
    makePixelTexture(this, 'hero-b', HERO, { h: 0xa0522d, s: skin, e: 0x1a1423, c: 0xe0577a, p: 0x2b2b3a, b: 0x111111 });
    makePixelTexture(this, 'heart', HEART, { r: 0xff4d6d, w: 0xffffff });
    makePixelTexture(this, 'basket', BASKET, { b: 0x8b5a2b, d: 0x5e3b1a });
    this.scene.start('Title');
  }
}
