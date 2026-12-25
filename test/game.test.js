import test from 'node:test';
import assert from 'node:assert/strict';
import * as spel from '../js/game.js';
import { CATEGORIEEN } from '../js/words.js';
import { codeerRonde, decodeerRonde } from '../js/delen.js';

test('een ronde overleeft de reis door een link', () => {
  const namen = ['Zoë', 'Joris <b>', 'Ünal'];
  const ronde = { code: 'ABCD', ...spel.maakRonde(namen, { undercovers: 0, blancos: 1 }, ['Döner', 'Kapsalon']) };
  const data = codeerRonde(ronde);
  assert.match(data, /^[\w-]+$/);
  const terug = decodeerRonde(data);
  assert.equal(terug.code, 'ABCD');
  assert.deepEqual(terug.spelers, ronde.spelers.map(({ naam, rol, woord }) => ({ naam, rol, woord })));
  assert.equal(decodeerRonde('onzin'), null);
  assert.equal(decodeerRonde(data.slice(0, 20)), null);
});

test('woordparen zijn compleet en uniek', () => {
  const alle = CATEGORIEEN.flatMap((c) => c.paren);
  for (const p of alle) {
    assert.equal(p.length, 2, p.join('|'));
    assert.ok(p[0] && p[1] && p[0] !== p[1], p.join('|'));
  }
  const sleutels = alle.map((p) => [...p].sort().join('|'));
  assert.equal(new Set(sleutels).size, sleutels.length);
  // Een woord komt maar in één paar voor, anders kun je het andere woord raden.
  const woorden = alle.flat().map((w) => w.toLowerCase());
  assert.deepEqual(woorden.filter((w, i) => woorden.indexOf(w) !== i), []);
});

test('rolaantallen blijven geldig', () => {
  for (let n = spel.MIN_SPELERS; n <= spel.MAX_SPELERS; n++) {
    for (const [u, b] of [[0, 0], [99, 99], [0, 99], [-1, 1]]) {
      const r = spel.begrensAantallen(n, u, b);
      const totaal = r.undercovers + r.blancos;
      assert.ok(totaal >= 1 && totaal <= spel.maxIndringers(n));
    }
  }
});

test('met 3 spelers kun je wisselen tussen undercover en blanco', () => {
  const begin = { undercovers: 1, blancos: 0 };
  const blanco = { undercovers: 0, blancos: 1 };
  assert.deepEqual(spel.zetAantal(3, begin, 'blancos', 1), blanco);
  assert.deepEqual(spel.zetAantal(3, begin, 'undercovers', 0), blanco);
  assert.deepEqual(spel.zetAantal(3, blanco, 'undercovers', 1), begin);
  assert.deepEqual(spel.zetAantal(3, blanco, 'blancos', 0), begin);
});

test('ronde verdeelt rollen en woorden', () => {
  const { spelers, woord, anderWoord } = spel.maakRonde(
    ['a', 'b', 'c', 'd', 'e'], { undercovers: 1, blancos: 1 }, ['Koe', 'Geit']);
  const van = (rol) => spelers.filter((s) => s.rol === rol);
  assert.equal(van('burger').length, 3);
  assert.deepEqual(van('undercover').map((s) => s.woord), [anderWoord]);
  assert.deepEqual(van('blanco').map((s) => s.woord), [null]);
  assert.ok(van('burger').every((s) => s.woord === woord));
});

test('blanco begint nooit en uitgeschakelde spelers praten niet', () => {
  const spelers = [{ rol: 'blanco' }, { rol: 'burger', uit: true }, { rol: 'burger' }, { rol: 'undercover' }];
  for (let i = 0; i < 100; i++) {
    const volgorde = spel.spreekvolgorde(spelers);
    assert.notEqual(volgorde[0], 0);
    assert.deepEqual([...volgorde].sort(), [0, 2, 3]);
  }
});

test('alle indringers moeten in één keer gepakt worden', () => {
  const s = (rol, uit = false) => ({ rol, uit });
  const alles = [s('burger'), s('burger'), s('undercover', true), s('blanco', true)];
  assert.equal(spel.uitslagNaStemmen(alles), 'burgers');
  assert.deepEqual(spel.puntenVoor(alles, 'burgers'), [2, 2, 0, 0]);
  const half = [s('burger'), s('burger', true), s('undercover'), s('blanco', true)];
  assert.equal(spel.uitslagNaStemmen(half), 'indringers');
  assert.deepEqual(spel.puntenVoor(half, 'indringers'), [0, 0, 10, 0]);
});

test('geen herhaling tot alles gespeeld is', () => {
  const cats = [{ id: 'x', paren: [['a', 'b'], ['c', 'd']] }];
  const een = spel.kiesPaar(cats, ['x'], []);
  const twee = spel.kiesPaar(cats, ['x'], een.gebruikt);
  assert.notDeepEqual(een.paar, twee.paar);
  assert.equal(spel.kiesPaar(cats, ['x'], twee.gebruikt).gebruikt.length, 1);
});

test('gokken negeert hoofdletters, accenten en spaties', () => {
  assert.ok(spel.goedGeraden(' doner ', 'Döner'));
  assert.ok(spel.goedGeraden('manneken-pis', 'Manneken Pis'));
  assert.ok(!spel.goedGeraden('kroket', 'Bitterbal'));
});
