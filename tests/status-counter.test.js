const fs = require('node:fs');
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');

function loadGame() {
  const elements = {
    'habitat-count': { textContent: '' },
  };
  const context = {
    alert() {},
    console,
    setTimeout() {},
    document: {
      addEventListener() {},
      getElementById(id) { return elements[id] ?? null; },
      querySelector() { return { disabled: false, textContent: '', style: {} }; },
    },
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync('game.js', 'utf8'), context);
  return { context, elements };
}

test('status counter reports unique habitats toward the three-habitat goal', () => {
  const { context, elements } = loadGame();
  vm.runInContext("animalsInZoo = [{ info: getAnimalInfo('Pig') }, { info: getAnimalInfo('Horse') }, { info: getAnimalInfo('Lion') }]; updateUI();", context);
  assert.equal(elements['habitat-count'].textContent, 2);
});

test('status markup describes the actual progression requirement', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(html, /Habitats Filled:\s*<span id="habitat-count">0<\/span>\s*\/ 3/);
});
