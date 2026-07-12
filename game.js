// --- JavaScript Game Logic (game.js) - REVISED FOR STABILITY ---

let currentLevel = 1;
/**
 * Level requirements are now based on habitat balance to keep critics happy.
 * Requires at least one animal from each of the three core zones.
 */
const TOTAL_REQUIRED_ANIMALS = 5; 
let animalsInZoo = []; // Stores { name, category }

// --- HABITAT COMPATIBILITY LOGIC ---
/**
 * Determines the primary habitat/category and type for any given animal.
 * This is the central source of truth for our species categorization.
 * @param {string} animalName 
 * @returns {{category: string, emoji: string, rarity: string}}
 */
function getAnimalInfo(animalName) {
    const names = {
        'Lion': { category: 'Wild', emoji: '🦁', rarity: 'wild', type: 'predator' },
        'Monkey': { category: 'Wild', emoji: '🐒', rarity: 'common', type: 'primate' },
        'Penguin': { category: 'Aquatic', emoji: '🐧', rarity: 'uncommon', type: 'aquatic_bird' }, // Categorized as aquatic/avian hybrid for simplicity, but restricted to Pond.
        'Pig': { category: 'Domestic', emoji: '🐷', rarity: 'common', type: 'domestic' }, // NEW FARM ANIMAL
        'Horse': { category: 'Domestic', emoji: '🐴', rarity: 'uncommon', type: 'domestic' }, // NEW FARM ANIMAL
        // Adding a bird and a fish example to test the new habitats
        'Parrot': { category: 'Avian', emoji: '🦜', rarity: 'uncommon', type: 'bird' }, 
        'Goldfish': { category: 'Aquatic', emoji: '🐠', rarity: 'exotic', type: 'aquatic_fish' }
    };

    const info = names[animalName];
    if (!info) {
        return { category: 'Unknown', emoji: '❓', rarity: 'unknown', type: 'none' };
    }
    return info;
}


/**
 * Creates and appends the visible cage element for a new animal, enforcing habitat rules.
 * @param {string} animalName 
 */
function addAnimal(animalName) {
    const info = getAnimalInfo(animalName);

    // PREDICTIVE CHECK: Check if adding this creature violates any core zoning laws.
    // Since the entire inventory is being built by dropping off animals, we just check if the current 'zoo' has conflicting items.
    let conflictDetected = false; 
    for (const existingAnimal of animalsInZoo) {
        const existingInfo = getAnimalInfo(existingAnimal.name);

        // Rule: No predator/prey conflicts allowed in the same habitat zone at once.
        if ((info.type === 'predator' && existingInfo.type !== 'predator') || 
            (existingInfo.type === 'predator' && info.type !== 'predator')) {
            conflictDetected = true;
            break;
        }
    }

    if (conflictDetected) {
        alert(`🚨 STOP! Warning zookeeper: The ${animalName}'s presence might be dangerous near other species currently housed here.`);
        return;
    }


    // 1. Create the HTML Element
    const animalElement = document.createElement('div');
    animalElement.className = `zoo-creature ${info.category.toLowerCase()}`;
    animalElement.setAttribute('data-rarity', info.rarity);

    // Display Emoji and Name upfront!
    animalElement.innerHTML = `
        <h4 style="margin-top: 0;">${info.emoji} ${animalName} (${info.type})</h4>
        <p>A friendly habitant!</p>
        <small>(Habitat: ${info.category})</small>
    `;

    // 2. Find and Append to the Correct Cage/Habitat Zone (FIX for visibility)
    const targetCageId = `${info.category.toLowerCase()}-cage`;
    const targetCage = document.getElementById(targetCageId);

    if (targetCage) {
        targetCage.appendChild(animalElement);
    } else {
        // Fallback if the container ID is missing in HTML
        console.error(`Error: Could not find the target cage habitat with id: ${targetCageId}`);
        return; 
    }

    // 3. Update Game State and UI
    animalsInZoo.push({ name: animalName, info: info });
    updateUI();

    alert(`🎊 Success! We dropped off a beautiful ${info.emoji}${animalName}! The local visitors will love it there.`);
    document.getElementById('status-panel button').disabled = false; // Always enable the next level button if we just added anything
}


/**
 * Updates all visible status panel elements (level and count).
 */
function updateUI() {
    // Recalculate current stats for Level 1 based on new types
    const counts = {
        Domestic: 0, Wild: 0, Avian: 0, Aquatic: 0
    };
    animalsInZoo.forEach(animal => {
        counts[animal.info.category]++;
    });

    // Update the global counter for simplicity in this version
    document.getElementById('animal-count').textContent = animalsInZoo.length;


    const nextButton = document.querySelector('#status-panel button');
    if (animalsInZoo.length > 0) {
        nextButton.disabled = false;
        // Check if we have enough major groups to progress
        let habitatCount = Object.keys(counts).filter(key => counts[key] > 0).length;

        if (habitatCount < 3) { // We need at least three different zones filled!
            nextButton.textContent = `Need more habitats (Current: ${habitatCount}/4)`;
            nextButton.disabled = true;
            nextButton.style.backgroundColor = '#ccc';
        } else {
            nextButton.textContent = "Visitor Happy! Progress to Next Level";
            nextButton.disabled = false;
            nextButton.style.backgroundColor = '#5cb85c'; // Standard success green
        }

    } else {
        nextButton.textContent = 'Need to drop off critters first!';
        nextButton.disabled = true;
        nextButton.style.backgroundColor = '#ccc';
    }
}


/**
 * Moves the player to the next level if habitat requirements are met.
 */
function checkAndAdvanceLevel() {
    const currentHabitatCategories = new Set(animalsInZoo.map(a => a.info.category));

    // Success condition: Have we filled at least 3/4 core habitats?
    if (currentHabitatCategories.size < 3) {
        alert(`🛑 Not yet! The visitors need to see variety! You currently have animals in ${currentHabitatCategories.size} different habitats. Try adding a creature from another zone.`);
        return;
    }

    // If successful: Advance Level
    currentLevel++;
    document.getElementById('zoo-habitat-container').innerHTML = `
        <h2 style="color:#7b3f00;">🎉 LEVEL ${currentLevel} UNLOCKED! 🌿</h2>
        <p class="instruction" style="border-color: #4caf50; color: #4caf50;">The visitors loved our zoo! We are ready for the next biomes!</p>
    `;

    // Clear and reset state for level up feel
    animalsInZoo = []; 
    currentLevel = Math.floor(currentLevel); // Keep it simple or reset all internal counters
    updateUI();
}


// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    console.log("Zoo Game Initializing...");
    // Set initial state and display count
    updateUI();
});