import { copyFileSync } from 'node:fs'
const games = ['tiny-station','flip-boo','little-metro-driver','dino-truck-match','music-tap','rainbow-draw','block-puzzle','poker-math-games']
for (const game of games) copyFileSync('src/childMode.ts', '../' + game + '/src/childMode.ts')
