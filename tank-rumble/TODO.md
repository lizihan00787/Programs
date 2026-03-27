# Tank Rumble Game Development Plan

## Information Gathered
- Game: Browser-based tank battle like 4399's Tank Rumble.
- Features: Tank movement, shooting, skills/power-ups, destructible terrain?, multiplayer (local 2-player split keyboard or online), AI opponent.
- Tech: HTML5 Canvas + JavaScript for cross-platform browser play. No server needed initially for local multiplayer/AI.
- Structure: index.html (game canvas), css/style.css, js/game.js (core logic), js/player.js, js/ai.js, js/skills.js.

## Plan
1. Create core files: index.html, style.css, game.js with basic canvas setup, game loop.
2. Implement single tank movement and shooting.
3. Add terrain/background.
4. Add second player or AI tank.
5. Implement collision, health, bullets.
6. Add skills (e.g., shield, rapid fire, big shot).
7. Polish UI (scores, controls), sounds.
8. Test multiplayer (WASD/arrows) and AI.

## Dependent Files
None (new project).

## Followup Steps
- Test with `npx live-server tank-rumble` or open index.html.
- Iterate based on feedback.

