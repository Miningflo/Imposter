import { CATEGORIEEN } from './words.js';
import {
  ROL, MIN_SPELERS, MAX_SPELERS, maxIndringers, begrensAantallen, kiesPaar,
  maakRonde, spreekvolgorde, uitslagNaStemmen, goedGeraden, puntenVoor,
} from './game.js';

const SLEUTEL = 'imposter-nl-v1';
const ROLNAAM = { burger: 'Burger', undercover: 'Undercover', blanco: 'Meneer Blanco' };
const ROLEMOJI = { burger: '🧑‍🌾', undercover: '🕵️', blanco: '👻' };

const standaard = () => ({
  scherm: 'start',
  namen: ['', '', '', ''],
  undercovers: 1,
  blancos: 0,
  categorieen: CATEGORIEEN.map((c) => c.id),
  gebruikt: [],
  scores: {},
  ronde: null,
});

function laad() {
  try {
    return { ...standaard(), ...JSON.parse(localStorage.getItem(SLEUTEL)) };
  } catch {
    return standaard();
  }
}

const THEMASLEUTEL = 'imposter-nl-thema';
const systeemDonker = matchMedia('(prefers-color-scheme: dark)');

const staat = laad();
const app = document.querySelector('#app');

function bewaar() {
  try { localStorage.setItem(SLEUTEL, JSON.stringify(staat)); } catch { /* privémodus */ }
}

function ga(scherm) {
  staat.scherm = scherm;
  teken();
  window.scrollTo(0, 0);
}

const isDonker = () => document.documentElement.dataset.theme === 'dark';

function zetThema(thema) {
  document.documentElement.dataset.theme = thema;
  document.querySelector('meta[name="theme-color"]').content = thema === 'dark' ? '#0d0f1a' : '#f4f4f8';
}

// Zonder eigen keuze volgt het spel de instelling van de telefoon.
systeemDonker.addEventListener('change', (e) => {
  try { if (localStorage.getItem(THEMASLEUTEL)) return; } catch { /* privémodus */ }
  zetThema(e.matches ? 'dark' : 'light');
  teken();
});

/** Kleine DOM-helper. Namen van spelers gaan altijd als tekst naar binnen. */
function h(tag, eigenschappen = {}, ...kinderen) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(eigenschappen)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kinderen.flat().filter((c) => c != null && c !== false));
  return el;
}

const knop = (tekst, onclick, klasse = '', extra = {}) =>
  h('button', { type: 'button', class: `knop ${klasse}`, onclick, ...extra }, tekst);

const namenSchoon = () => staat.namen.map((n, i) => n.trim() || `Speler ${i + 1}`);

function dubbeleNaam() {
  const gezien = new Set();
  return namenSchoon().find((n) => {
    const k = n.toLowerCase();
    if (gezien.has(k)) return true;
    gezien.add(k);
    return false;
  });
}

// ---------- Schermen ----------

function start() {
  const heeftScores = Object.values(staat.scores).some((p) => p > 0);
  return [
    h('div', { class: 'held' },
      h('img', { src: 'icons/icon.svg', alt: '', width: 120, height: 120 }),
      h('h1', {}, 'Imposter'),
      h('p', {}, 'Iemand heeft nét een ander woord. Kunnen jullie ontdekken wie?')),
    knop('Nieuw spel', () => ga('opzet'), 'primair'),
    knop('Spelregels', () => ga('regels')),
    heeftScores && knop('Scorebord', () => ga('scores')),
  ];
}

function regels() {
  return [
    h('h2', {}, 'Spelregels'),
    h('div', { class: 'kaart tekst' },
      h('p', {}, 'Speel met 3 tot 30 mensen en één telefoon. Iedereen bekijkt om de beurt in het geheim zijn of haar rol en woord.'),
      h('h3', {}, `${ROLEMOJI.burger} Burgers`),
      h('p', {}, 'Krijgen allemaal hetzelfde woord. Zij winnen als ze alle indringers in één keer aanwijzen.'),
      h('h3', {}, `${ROLEMOJI.undercover} Undercover`),
      h('p', {}, 'Krijgt een woord dat erop lijkt en weet dat hij of zij undercover is. Probeer niet op te vallen.'),
      h('h3', {}, `${ROLEMOJI.blanco} Meneer Blanco (optioneel)`),
      h('p', {}, 'Krijgt geen woord en moet bluffen. Word je weggestemd, dan mag je nog het burgerwoord raden. Goed geraden is gewonnen.'),
      h('h3', {}, 'Een ronde'),
      h('ol', {},
        h('li', {}, 'Om de beurt geeft iedereen één hint over zijn of haar woord. Niet te duidelijk, niet te vaag, en nooit het woord zelf.'),
        h('li', {}, 'Na die ene hintronde stemmen jullie in één keer: wijs evenveel verdachten aan als er indringers zijn.'),
        h('li', {}, 'De rollen worden tegelijk onthuld. Is er een indringer ontsnapt, dan winnen de indringers.')),
      h('h3', {}, 'Punten'),
      h('p', {}, 'Burgers 2 · Undercover 10 · Meneer Blanco 6. Undercovers en blanco’s scoren als ze niet ontmaskerd worden. Meneer Blanco scoort ook door het woord te raden.')),
    knop('Terug', () => ga('start'), 'primair'),
  ];
}

function opzet() {
  const n = staat.namen.length;
  Object.assign(staat, begrensAantallen(n, staat.undercovers, staat.blancos));
  const max = maxIndringers(n);
  const totaal = staat.undercovers + staat.blancos;

  const teller = (label, sleutel, uitleg) => {
    const waarde = staat[sleutel];
    const andere = totaal - waarde;
    const pas = (d) => () => { staat[sleutel] += d; teken(); };
    return h('div', { class: 'teller' },
      h('div', {}, h('strong', {}, label), h('small', {}, uitleg)),
      knop('−', pas(-1), 'rond', { disabled: waarde === 0 || (waarde === 1 && andere === 0), 'aria-label': `Minder: ${label}` }),
      h('output', {}, String(waarde)),
      knop('+', pas(1), 'rond', { disabled: totaal >= max, 'aria-label': `Meer: ${label}` }));
  };

  const fout = h('p', { class: 'fout', role: 'alert' });

  return [
    h('h2', {}, 'Wie doet er mee?'),
    h('div', { class: 'kaart' },
      h('p', { class: 'klein' }, 'Zet de namen in de volgorde waarin jullie in de kring zitten.'),
      staat.namen.map((naam, i) =>
        h('div', { class: 'naamrij' },
          h('input', {
            value: naam, maxlength: 20, placeholder: `Speler ${i + 1}`, autocomplete: 'off',
            autocapitalize: 'words', 'aria-label': `Naam van speler ${i + 1}`,
            oninput: (e) => { staat.namen[i] = e.target.value; bewaar(); },
          }),
          knop('×', () => { staat.namen.splice(i, 1); teken(); }, 'rond stil',
            { disabled: n <= MIN_SPELERS, 'aria-label': `Verwijder speler ${i + 1}` }))),
      knop('+ Speler toevoegen', () => {
        staat.namen.push('');
        teken();
        app.querySelector('.naamrij:last-of-type input').focus();
      }, 'stil', { disabled: n >= MAX_SPELERS })),

    h('h2', {}, 'Indringers'),
    h('div', { class: 'kaart' },
      teller('Undercover', 'undercovers', 'Krijgt een ander woord'),
      teller('Meneer Blanco', 'blancos', 'Krijgt geen woord')),

    h('h2', {}, 'Categorieën'),
    h('div', { class: 'chips' },
      CATEGORIEEN.map((c) => {
        const aan = staat.categorieen.includes(c.id);
        return knop(`${c.emoji} ${c.naam}`, () => {
          staat.categorieen = aan
            ? staat.categorieen.filter((id) => id !== c.id)
            : [...staat.categorieen, c.id];
          teken();
        }, 'chip', { 'aria-pressed': String(aan) });
      })),

    fout,
    knop('Verdeel de woorden', () => {
      const dubbel = dubbeleNaam();
      if (dubbel) fout.textContent = `De naam “${dubbel}” komt twee keer voor.`;
      else if (!staat.categorieen.length) fout.textContent = 'Kies minstens één categorie.';
      else nieuweRonde();
    }, 'primair'),
    knop('Terug', () => ga('start'), 'stil'),
  ];
}

function nieuweRonde() {
  const { paar, gebruikt } = kiesPaar(CATEGORIEEN, staat.categorieen, staat.gebruikt);
  staat.gebruikt = gebruikt;
  staat.ronde = {
    ...maakRonde(namenSchoon(), begrensAantallen(staat.namen.length, staat.undercovers, staat.blancos), paar),
    beurt: 0, zichtbaar: false, volgorde: [], verdacht: [], teRaden: [], uitslag: null, punten: null,
  };
  ga('uitdelen');
}

/** Lange woorden krijgen kleinere letters, zodat ze niet middenin breken. */
const woordKlasse = (woord) => (woord.split(/[\s-]/).some((deel) => deel.length > 11) ? 'woord lang' : 'woord');

const ROLUITLEG = {
  burger: 'De meesten hebben hetzelfde woord. Ontdek wie de indringers zijn.',
  undercover: 'Jouw woord lijkt op dat van de burgers. Val niet op!',
  blanco: 'Je hebt geen woord. Luister goed en bluf!',
};

function geheim(speler) {
  return [
    h('p', { class: 'klein' }, 'Jij bent'),
    h('p', { class: 'rol' }, `${ROLEMOJI[speler.rol]} ${ROLNAAM[speler.rol]}`),
    speler.woord && h('p', { class: 'klein' }, 'Jouw woord is'),
    speler.woord && h('p', { class: woordKlasse(speler.woord) }, speler.woord),
    h('p', { class: 'klein' }, ROLUITLEG[speler.rol]),
  ];
}

function uitdelen() {
  const r = staat.ronde;
  const speler = r.spelers[r.beurt];
  const laatste = r.beurt === r.spelers.length - 1;

  // Een dubbeltik mag niet meteen het woord van de volgende speler tonen.
  const vanaf = performance.now() + 400;
  const toon = () => {
    if (performance.now() < vanaf) return;
    r.zichtbaar = true;
    teken();
  };

  const verder = () => {
    r.zichtbaar = false;
    if (!laatste) { r.beurt++; teken(); return; }
    r.volgorde = spreekvolgorde(r.spelers);
    ga('hints');
  };

  return [
    h('p', { class: 'voortgang' }, `Speler ${r.beurt + 1} van ${r.spelers.length}`),
    h('div', { class: 'kaart groot' },
      r.zichtbaar
        ? geheim(speler)
        : [h('p', { class: 'klein' }, 'Geef de telefoon aan'), h('p', { class: 'woord' }, speler.naam),
          h('p', { class: 'klein' }, 'Alleen jij mag kijken.')]),
    r.zichtbaar
      ? knop(laatste ? 'Verberg en begin' : 'Verberg en geef door', verder, 'primair')
      : knop(`Ik ben ${speler.naam}, toon mijn woord`, toon, 'primair'),
  ];
}

function hints() {
  const r = staat.ronde;
  return [
    h('h2', {}, 'Hintronde'),
    h('p', {}, 'Iedereen geeft één hint over zijn of haar woord. Volg deze volgorde:'),
    h('ol', { class: 'kaart volgorde' }, r.volgorde.map((i) => h('li', {}, r.spelers[i].naam))),
    knop('Naar de stemming', () => ga('stemmen'), 'primair'),
    knop('Woord vergeten?', () => ga('spiek'), 'stil'),
  ];
}

// Tijdelijk en bewust niet bewaard: na herladen staat er nooit een woord open.
let spieker = null;

function spiek() {
  const r = staat.ronde;
  if (spieker != null) {
    const speler = r.spelers[spieker];
    return [
      h('div', { class: 'kaart groot' }, geheim(speler)),
      knop('Verberg', () => { spieker = null; ga('hints'); }, 'primair'),
    ];
  }
  return [
    h('h2', {}, 'Wie ben je?'),
    h('p', {}, 'Neem de telefoon en tik op je eigen naam. Niet spieken bij een ander!'),
    h('div', { class: 'namen' },
      r.spelers.map((s, i) => knop(s.naam, () => {
        if (confirm(`Ben jij echt ${s.naam}?`)) { spieker = i; teken(); }
      }))),
    knop('Terug', () => ga('hints'), 'stil'),
  ];
}

function stemmen() {
  const r = staat.ronde;
  const nodig = r.spelers.filter((s) => s.rol !== ROL.BURGER).length;
  const gekozen = r.verdacht.length;
  return [
    h('h2', {}, nodig === 1 ? 'Wie is de indringer?' : `Wie zijn de ${nodig} indringers?`),
    h('p', {}, `Stem samen en tik ${nodig === 1 ? 'één verdachte' : `${nodig} verdachten`} aan. Bij gelijkspel beslist een nieuwe stemming tussen de twijfelgevallen.`),
    h('div', { class: 'namen' },
      r.spelers.map((s, i) => {
        const aan = r.verdacht.includes(i);
        return knop(s.naam, () => {
          r.verdacht = aan ? r.verdacht.filter((v) => v !== i) : [...r.verdacht, i];
          teken();
        }, 'chip', { 'aria-pressed': String(aan), disabled: !aan && gekozen >= nodig });
      })),
    h('p', { class: 'voortgang', 'aria-live': 'polite' }, `${gekozen} van ${nodig} gekozen`),
    knop('Onthul de rollen', () => {
      r.verdacht.forEach((i) => { r.spelers[i].uit = true; });
      r.teRaden = r.verdacht.filter((i) => r.spelers[i].rol === ROL.BLANCO);
      ga('onthulling');
    }, 'primair', { disabled: gekozen !== nodig }),
    knop('Terug naar de hints', () => ga('hints'), 'stil'),
  ];
}

function eindig(uitslag, rader) {
  const r = staat.ronde;
  r.uitslag = uitslag;
  // Alleen de blanco die goed raadt, scoort voor die gok.
  r.punten = puntenVoor(r.spelers, uitslag).map((p, i) => (uitslag === 'blanco' && i !== rader ? 0 : p));
  r.spelers.forEach((s, i) => {
    staat.scores[s.naam] = (staat.scores[s.naam] || 0) + r.punten[i];
  });
  ga('einde');
}

/** Ontmaskerde blanco's raden één voor één; daarna volgt de uitslag. */
function volgendeGok() {
  const r = staat.ronde;
  r.teRaden.shift();
  if (r.teRaden.length) ga('raden');
  else eindig(uitslagNaStemmen(r.spelers));
}

function onthulling() {
  const r = staat.ronde;
  return [
    h('h2', {}, 'De onthulling'),
    r.verdacht.map((i) => {
      const s = r.spelers[i];
      return h('div', { class: `kaart onthuld rol-${s.rol}` },
        h('span', { class: 'emoji' }, ROLEMOJI[s.rol]),
        h('div', {}, h('small', {}, `${s.naam} was`), h('strong', {}, ROLNAAM[s.rol])));
    }),
    knop('Verder', () => (r.teRaden.length ? ga('raden') : eindig(uitslagNaStemmen(r.spelers))), 'primair'),
  ];
}

function raden() {
  const r = staat.ronde;
  const rader = r.teRaden[0];
  const invoer = h('input', { placeholder: 'Het burgerwoord is…', autocomplete: 'off', 'aria-label': 'Jouw gok' });
  return [
    h('h2', {}, `${r.spelers[rader].naam}, raad het woord`),
    h('form', {
      class: 'kaart',
      onsubmit: (e) => {
        e.preventDefault();
        if (!invoer.value.trim()) return invoer.focus();
        r.gok = invoer.value.trim();
        if (goedGeraden(r.gok, r.woord)) eindig('blanco', rader);
        else ga('misgok');
      },
    },
      h('p', {}, 'Laatste kans voor Meneer Blanco: wat is het woord van de burgers?'),
      invoer,
      h('button', { type: 'submit', class: 'knop primair' }, 'Raad')),
  ];
}

function misgok() {
  const r = staat.ronde;
  return [
    h('div', { class: 'kaart groot' },
      h('p', { class: 'emoji' }, '❌'),
      h('p', { class: 'woord' }, `“${r.gok}”`),
      h('p', { class: 'klein' }, 'Dat is het niet.')),
    knop('Verder', volgendeGok, 'primair'),
    // Voor typfouten en synoniemen beslist de groep.
    knop('Telt toch als goed', () => eindig('blanco', r.teRaden[0]), 'stil'),
  ];
}

function einde() {
  const r = staat.ronde;
  const titel = {
    burgers: 'De burgers winnen! 🎉',
    indringers: 'De indringers winnen! 😈',
    blanco: 'Meneer Blanco wint! 👻',
  }[r.uitslag];
  return [
    h('h2', {}, titel),
    h('div', { class: 'kaart woorden' },
      h('div', {}, h('small', {}, 'Burgerwoord'), h('strong', {}, r.woord)),
      h('div', {}, h('small', {}, 'Undercoverwoord'), h('strong', {}, r.anderWoord))),
    h('ul', { class: 'kaart lijst' },
      r.spelers.map((s, i) =>
        h('li', {},
          h('span', {}, `${ROLEMOJI[s.rol]} ${s.naam}`),
          h('small', {}, ROLNAAM[s.rol]),
          h('strong', {}, r.punten[i] ? `+${r.punten[i]}` : '')))),
    knop('Nog een ronde', nieuweRonde, 'primair'),
    knop('Scorebord', () => ga('scores')),
    knop('Spelers of instellingen wijzigen', () => ga('opzet'), 'stil'),
  ];
}

function scores() {
  const rij = Object.entries(staat.scores).sort((a, b) => b[1] - a[1]);
  return [
    h('h2', {}, 'Scorebord'),
    rij.length
      ? h('ol', { class: 'kaart lijst' },
        rij.map(([naam, p]) => h('li', {}, h('span', {}, naam), h('strong', {}, String(p)))))
      : h('p', {}, 'Nog geen punten.'),
    knop('Nieuw spel', () => ga('opzet'), 'primair'),
    knop('Wis scores', () => {
      if (confirm('Alle scores wissen?')) { staat.scores = {}; teken(); }
    }, 'stil', { disabled: !rij.length }),
    knop('Terug', () => ga('start'), 'stil'),
  ];
}

const SCHERMEN = { start, regels, opzet, uitdelen, hints, spiek, stemmen, onthulling, raden, misgok, einde, scores };
const TIJDENS_RONDE = ['uitdelen', 'hints', 'spiek', 'stemmen', 'onthulling', 'raden', 'misgok'];

let vorigBeeld = '';

function teken() {
  if (!SCHERMEN[staat.scherm] || (!staat.ronde && [...TIJDENS_RONDE, 'einde'].includes(staat.scherm))) {
    staat.scherm = 'start';
  }
  const stop = TIJDENS_RONDE.includes(staat.scherm) && knop('Stop ronde', () => {
    if (!confirm('Deze ronde stoppen?')) return;
    staat.ronde = null;
    spieker = null;
    ga('opzet');
  }, 'klein-knop');
  const thema = knop(isDonker() ? '☀️' : '🌙', () => {
    zetThema(isDonker() ? 'light' : 'dark');
    try { localStorage.setItem(THEMASLEUTEL, document.documentElement.dataset.theme); } catch { /* privémodus */ }
    teken();
  }, 'klein-knop thema', { 'aria-label': isDonker() ? 'Licht thema' : 'Donker thema' });

  // Alleen bij een ander scherm animeren, niet bij elke tik.
  const beeld = [staat.scherm, staat.ronde?.beurt, staat.ronde?.zichtbaar].join();
  app.classList.toggle('nieuw', beeld !== vorigBeeld);
  vorigBeeld = beeld;

  const inhoud = [SCHERMEN[staat.scherm]()].flat(2).filter(Boolean);
  app.replaceChildren(h('div', { class: 'balk' }, stop, thema), ...inhoud);
  bewaar();
}

// Na herladen moet de speler zelf weer op de knop tikken.
if (staat.ronde) staat.ronde.zichtbaar = false;
zetThema(document.documentElement.dataset.theme);
teken();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
