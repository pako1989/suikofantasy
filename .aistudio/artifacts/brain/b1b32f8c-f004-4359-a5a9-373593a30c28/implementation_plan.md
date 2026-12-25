# Suikofantasy Story: L'Ombra delle Aquile - Implementation Plan

A thrilling new story campaign focusing on an imperial rebellion and a deep conspiracy where trusted allies turn out to be double agents, starring Aren, imperial defectors, and rogue bandits.

## User Preferences
- **Theme/Plot Twist**: Secret rebellion within the Empire with trusted allies turning out to be double agents.
- **Characters**: Aren teaming up with mysterious imperial defectors and rogue bandits.

## Proposed Architecture & Changes

### 1. New Story Module (`src/data/story12.js`)
- Implement the narrative campaign "L'Ombra delle Aquile".
- Feature tactical missions, dialogue choices with imperial defectors and rogue bandits, and the dramatic double agent plot twist.

### 2. Registration in Stories (`src/data/storie.js`)
- Add `aquile` story to `STORIE` array so it appears in the "Altre storie" menu on the title screen.
- Link `STORY.aquile` to the new campaign module.

### 3. Verification
- Compile and test the game to ensure seamless navigation and gameplay flow for the new story.
