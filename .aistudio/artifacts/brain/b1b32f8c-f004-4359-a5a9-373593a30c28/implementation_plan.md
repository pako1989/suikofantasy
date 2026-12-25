# Suikofantasy Spin-Off: Il Retaggio dei Cento - Implementation Plan

An independent tactical side-story campaign mode starring familiar heroes from Suikofantasy in a brand-new questline, accessible directly from the title screen alongside the main game.

## User Preferences
- **Gameplay Style**: Tactical side-story campaign focusing on specific characters.
- **Characters**: Familiar heroes from the main game with new quests and dialogues.

## Proposed Architecture & Changes

### 1. New Spin-Off Data & Story Scripts (`src/data/spinoff.js`)
- Define dedicated map data, enemy encounters (`FIGHTS`), and dialogue trees (`CHATS`) for the spin-off campaign.
- Feature familiar heroes in a self-contained narrative ("Il Retaggio dei Cento") exploring ancient ruins outside the main timeline.

### 2. Title Screen Integration (`src/main.js` & `src/menu.js`)
- Add a "Spin-Off" button on the title screen alongside "Nuova partita" and "Continua".
- Launch the spin-off campaign with pre-configured veteran heroes and unique scenario goals.

### 3. Verification
- Compile and test the game to ensure seamless navigation between the main game and the new spin-off campaign mode.
