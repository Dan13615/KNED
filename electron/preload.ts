import { contextBridge } from 'electron';

// Pont minimal entre Electron et le jeu (à enrichir : sauvegarde fichier, etc.)
contextBridge.exposeInMainWorld('kned', {
  platform: process.platform,
});
