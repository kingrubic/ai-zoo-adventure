# 🌟 Contributing to AI Zoo Adventure

Thank you for wanting to contribute! This document helps you add new animals, features, and improvements.

---

## Quick Wins (Beginner-Friendly)

### 🐘 Add a New Animal

**3 simple steps:**

#### 1. Add animal data to `game.js`

Find the `getAnimalInfo()` function and add your animal:

```javascript
'Elephant': { 
  category: 'Wild', 
  emoji: '🐘', 
  rarity: 'exotic', 
  type: 'herbivore' 
},
```

#### 2. Add a button in `index.html`

In the `#control-panel` section, add:

```html
<button class="animal-card wild-card" 
        data-animal="Elephant 🐘" 
        data-category="Wild" 
        onclick="addAnimal('Elephant')">
  Add Elephant
</button>
```

#### 3. Test it!

Open the game and click your new button. The animal should appear in the correct habitat!

---

### 🎨 Understanding Animal Categories

| Category | Description | Examples |
|----------|-------------|----------|
| **Domestic** | Farm/pet animals | Pig, Horse, Cow, Sheep |
| **Wild** | Jungle/savannah animals | Lion, Monkey, Elephant, Tiger |
| **Avian** | Birds | Parrot, Eagle, Penguin |
| **Aquatic** | Water creatures | Goldfish, Dolphin, Turtle |

---

## Intermediate Contributions

### 🎯 Add a New Game Level

In `game.js`, modify `checkAndAdvanceLevel()` to add new progression:

```javascript
function checkAndAdvanceLevel() {
    if (currentLevel === 1) {
        // Level 1: Need 3+ habitats
        if (habitatCount < 3) return showLevelLocked();
    } else if (currentLevel === 2) {
        // Level 2: Need specific animals
        if (!hasAnimal('Lion') && !hasAnimal('Tiger')) {
            alert("You need big cats for the new exhibit!");
            return;
        }
    }
    // ...
}
```

### 🐛 Fix Predator Conflict Logic

The current conflict detection is simple. You could enhance it:

```javascript
// Current: Predators can't coexist with non-predators
// Enhanced: Use compatibility matrix
const COMPATIBILITY = {
    'Lion': { 'Monkey': false, 'Horse': false, 'Lion': true },
    'Monkey': { 'Monkey': true, 'Pig': true, 'Lion': false }
};
```

---

## Advanced Contributions

### 🖼️ Replace Emojis with Images

**In `game.js`:**

```javascript
'Lion': { 
  category: 'Wild', 
  emoji: '🦁',
  image: '/images/lion.png',  // NEW
  rarity: 'wild', 
  type: 'predator' 
}
```

**In `style.css`:**

```css
.zoo-creature {
    /* Add image background */
    background-image: url(/images/lion.png);
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
}
```

### 🎮 Add Drag-and-Drop

Replace button clicks with drag-and-drop:

```javascript
// Make animals draggable
const animalCard = document.createElement('div');
animalCard.draggable = true;
animalCard.ondragstart = (e) => {
    e.dataTransfer.setData('animal', animalName);
};
```

---

## Architecture Overview

```
User Action (Click Button)
    ↓
addAnimal(animalName)
    ↓
getAnimalInfo() → {category, emoji, rarity, type}
    ↓
Conflict Detection (predator/prey check)
    ↓
Create DOM Element → Append to habitat cage
    ↓
updateUI() → Update counters, check level progress
    ↓
checkAndAdvanceLevel() → Unlock next stage?
```

---

## Running Tests

For now, manual testing:

1. Open `index.html` in browser
2. Click various animal combinations
3. Verify animals appear in correct habitats
4. Verify conflict warnings appear appropriately
5. Verify level progression triggers correctly

---

## Feature Ideas

- [ ] **Resource Management**: Food budget, money from visitors
- [ ] **Visitor Happiness Meter**: Reacts to habitat quality
- [ ] **Animal Facts**: Click animals to learn real information
- [ ] **Achievement System**: Badges for collecting certain combinations
- [ ] **Mobile Touch Controls**: Drag animals with finger
- [ ] **Save/Load Game**: Resume progress later
- [ ] **Multiplayer**: Compare zoos with friends

---

## Submitting Changes

1. Fork the repository
2. Create a branch: `git checkout -b add-elephant`
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## Questions?

If you're unsure how to implement something, **open an issue** and ask! The whole point of this project is making game development accessible to everyone.

---

*Remember: This game was built in 10 minutes by someone with zero game dev experience, just clear ideas and AI help. You can too! 🚀*
