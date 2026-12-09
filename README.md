# KNED

L'histoire de notre couple en pixel art : des cinématiques et un minijeu à chaque grand moment.
Application desktop Windows + macOS (Electron + Phaser 4 + TypeScript + Vite).

## Lancer

```bash
npm install
npm run dev        # ouvre l'app avec rechargement à chaud
```

Contrôles : Entrée / Espace / clic pour avancer, F11 plein écran, N sur l'écran titre pour recommencer.

## Construire l'installeur

```bash
npm run dist:mac   # .dmg (à lancer sur un Mac)
npm run dist:win   # installeur .exe + version portable (idéalement sur Windows)
```

Les fichiers sortent dans `release/`.

## Où écrire l'histoire

| Fichier | Rôle |
| --- | --- |
| `src/story/story.ts` | **La liste des chapitres** : titre, date, cinématique d'intro, minijeu, cinématique de fin |
| `src/story/types.ts` | Les instructions possibles d'une cinématique (`background`, `actor`, `move`, `say`, `wait`, `hearts`, `fade`) |
| `src/minigames/` | Les minijeux (`CatchHeartsScene.ts` sert d'exemple) ; à déclarer dans `index.ts` |
| `src/scenes/BootScene.ts` | Chargement des images (sprites et décors placeholder dessinés en code pour l'instant) |
| `public/assets/` | Où mettre les vrais PNG pixel art |

Le jeu tourne en 320×180 et est agrandi par multiples entiers sans lissage, donc les pixels restent nets.
La progression est sauvegardée automatiquement (chapitre en cours).

### Ajouter un minijeu

1. Crée `src/minigames/MonJeuScene.ts` qui hérite de `MinigameScene` avec `super('MonJeu')`.
2. Appelle `this.win()` quand c'est gagné (et `this.retry()` pour rejouer).
3. Ajoute la classe dans `src/minigames/index.ts`.
4. Dans `story.ts` : `minigame: { id: 'MonJeu', params: { ... } }`.
