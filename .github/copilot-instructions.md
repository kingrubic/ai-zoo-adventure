# AI Zoo Adventure - Development Guide

## Project Context

A kids' zoo management game built in under 10 minutes with AI assistance. Demonstrates democratization of game development through natural language to code.

## Running the Game

Open `index.html` in a browser, or serve the directory with:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Architecture

**Four-file structure:**
- `index.html` - UI structure, habitat zones, control panel with animal buttons
- `game.js` - Game logic: animal registry, conflict detection, level progression
- `style.css` - Zoo-themed styling with habitat-specific colors
- `README.md` - Project documentation and vision
- `CONTRIBUTING.md` - Contribution guidelines
- `LICENSE` - MIT License

**Core game loop:**
1. Player clicks buttons to add animals from the control panel
2. `addAnimal()` validates habitat rules and predator/prey conflicts
3. Animals appear in their category's habitat cage
4. `updateUI()` tracks progress; enables "Next Level" when 3+ habitats are filled
5. `checkAndAdvanceLevel()` resets for the next stage

**Animal data model:**
```javascript
{ category: 'Wild|Domestic|Avian|Aquatic', emoji: '🦁', rarity: 'common|uncommon|exotic', type: 'predator|primate|...' }
```

**Key constraint:** Predator/prey conflicts are blocked—predators cannot coexist with non-predators in the same habitat.

## Adding New Animals

1. Add entry to `getAnimalInfo()` in `game.js`:
   ```javascript
   'Tiger': { category: 'Wild', emoji: '🐯', rarity: 'wild', type: 'predator' }
   ```

2. Add button to `#control-panel` in `index.html`:
   ```html
   <button class="animal-card wild-card" data-animal="Tiger 🐯" data-category="Wild" onclick="addAnimal('Tiger')">
   ```

3. Add corresponding CSS class rules in `style.css` for visual consistency

## Habitat Categories

| Category | Description | CSS Class |
|----------|-------------|-----------|
| Domestic | Farm/pet animals | `.domestic`, `.domestic-card` |
| Wild | Jungle/savannah | `.wild`, `.wild-card` |
| Avian | Birds | `.avian`, `.avian-card` |
| Aquatic | Water creatures | `.aquatic`, `.aquatic-card`

## Current Animals

- **Domestic**: Pig (🐷), Horse (🐴)
- **Wild**: Lion (🦁), Monkey (🐒)
- **Avian**: Parrot (🦜)
- **Aquatic**: Penguin (🐧), Goldfish (🐠)
