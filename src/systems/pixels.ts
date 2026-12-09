import Phaser from 'phaser';

/**
 * Crée une texture à partir d'une grille de caractères (1 caractère = 1 pixel).
 * '.' = transparent ; les autres caractères sont mappés via `palette`.
 * Pratique pour des placeholders en attendant les vrais sprites (PNG dans public/assets).
 */
export function makePixelTexture(
  scene: Phaser.Scene,
  key: string,
  rows: string[],
  palette: Record<string, number>,
): void {
  if (scene.textures.exists(key)) return;
  const g = scene.add.graphics();
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const color = palette[ch];
      if (color === undefined) return;
      g.fillStyle(color, 1);
      g.fillRect(x, y, 1, 1);
    });
  });
  g.generateTexture(key, rows[0].length, rows.length);
  g.destroy();
}
