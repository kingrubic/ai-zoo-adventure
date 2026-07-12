const fs = require('node:fs');
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');

function loadGame() {
  const alerts = [];
  let createElementCalls = 0;
  const context = {
    alert(message) { alerts.push(message); },
    console,
    setTimeout() {},
    document: {
      addEventListener() {},
      createElement() { createElementCalls++; return {}; },
      getElementById() { return null; },
      querySelector() { return { disabled: false, textContent: '', style: {} }; },
    },
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync('game.js', 'utf8'), context);
  return { context, alerts, getCreateElementCalls: () => createElementCalls };
}

test('unknown animals are rejected before DOM or game-state changes', () => {
  const fixture = loadGame();
  vm.runInContext("addAnimal('Dragon')", fixture.context);

  assert.equal(fixture.getCreateElementCalls(), 0);
  assert.equal(vm.runInContext('animalsInZoo.length', fixture.context), 0);
  assert.match(fixture.alerts[0], /Unknown animal: "Dragon"/);
});
