import { CATEGORIEEN } from './words.js';
import {
  ROL, MIN_SPELERS, MAX_SPELERS, maxIndringers, begrensAantallen, zetAantal, kiesPaar,
  maakRonde, spreekvolgorde, uitslagNaStemmen, goedGeraden, puntenVoor,
} from './game.js';
import { nieuweCode, codeerRonde, decodeerRonde } from './delen.js';
import { qrcode } from './qrcode.js';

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
  eigenTelefoons: false,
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
    knop('📱 Eén telefoon doorgeven', () => kiesStand(false), 'primair'),
    knop('📲 Iedereen op eigen telefoon', () => kiesStand(true), 'primair'),
    knop('Spelregels', () => ga('regels')),
    heeftScores && knop('Scorebord', () => ga('scores')),
  ];
}

function kiesStand(eigenTelefoons) {
  staat.eigenTelefoons = eigenTelefoons;
  ga('opzet');
}

function regels() {
  return [
    h('h2', {}, 'Spelregels'),
    h('div', { class: 'kaart tekst' },
      h('p', {}, 'Speel met 3 tot 30 mensen. Geef één telefoon door, of laat iedereen een QR-code scannen en op de eigen telefoon de rol en het woord bekijken.'),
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

  const teller = (label, sleutel, uitleg) => {
    const waarde = staat[sleutel];
    const pas = (d) => () => { Object.assign(staat, zetAantal(n, staat, sleutel, waarde + d)); teken(); };
    return h('div', { class: 'teller' },
      h('div', {}, h('strong', {}, label), h('small', {}, uitleg)),
      knop('−', pas(-1), 'rond', { disabled: waarde === 0, 'aria-label': `Minder: ${label}` }),
      h('output', {}, String(waarde)),
      knop('+', pas(1), 'rond', { disabled: waarde >= max, 'aria-label': `Meer: ${label}` }));
  };

  const fout = h('p', { class: 'fout', role: 'alert' });

  return [
    h('h2', {}, 'Wie doet er mee?'),
    h('p', { class: 'klein' }, staat.eigenTelefoons ? '📲 Iedereen op eigen telefoon' : '📱 Eén telefoon doorgeven'),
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
    code: nieuweCode(),
    ...maakRonde(namenSchoon(), begrensAantallen(staat.namen.length, staat.undercovers, staat.blancos), paar),
    beurt: 0, zichtbaar: false, volgorde: [], verdacht: [], teRaden: [], uitslag: null, punten: null,
  };
  if (!staat.eigenTelefoons) return ga('uitdelen');
  staat.ronde.volgorde = spreekvolgorde(staat.ronde.spelers);
  ga('delen');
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

function qrPlaatje(tekst) {
  const qr = qrcode(0, 'L');
  qr.addData(tekst);
  qr.make();
  const n = qr.getModuleCount();
  const cel = 8;
  const rand = 4 * cel;
  const canvas = h('canvas', {
    class: 'qr', width: n * cel + 2 * rand, height: n * cel + 2 * rand,
    role: 'img', 'aria-label': 'QR-code om mee te doen', 'data-link': tekst,
  });
  const c = canvas.getContext('2d');
  c.fillStyle = '#fff';
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.fillStyle = '#000';
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) if (qr.isDark(y, x)) c.fillRect(rand + x * cel, rand + y * cel, cel, cel);
  }
  return canvas;
}

function delen() {
  const r = staat.ronde;
  const link = `${location.origin}${location.pathname}#s=${codeerRonde(r)}`;
  const deelknop = knop('Link delen', async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'Imposter', url: link });
      else {
        await navigator.clipboard.writeText(link);
        deelknop.textContent = 'Link gekopieerd ✓';
      }
    } catch { /* delen geannuleerd */ }
  });
  return [
    h('h2', {}, 'Scan en doe mee'),
    h('p', {}, 'Iedereen scant deze code met de camera en tikt op de eigen naam.'),
    h('div', { class: 'kaart qrkaart' }, qrPlaatje(link), h('p', { class: 'klein' }, `Ronde ${r.code}`)),
    deelknop,
    knop('Mijn woord op deze telefoon', () => { r.terug = 'delen'; ga('spiek'); }),
    knop('Iedereen klaar, naar de hints', () => ga('hints'), 'primair'),
  ];
}

// ---------- Meespelen via een gedeelde link ----------

const GASTSLEUTEL = 'imposter-nl-gast';
let gast = null;

function leesLink() {
  const data = location.hash.startsWith('#s=') ? location.hash.slice(3) : null;
  if (data == null) { gast = null; return; }
  const ronde = decodeerRonde(data);
  gast = { ronde, ik: null, zichtbaar: false };
  // Na herladen blijft dezelfde naam gekozen.
  try {
    const eerder = JSON.parse(localStorage.getItem(GASTSLEUTEL));
    if (ronde && eerder?.data === data) gast.ik = eerder.ik;
  } catch { /* privémodus */ }
}

function kiesGast(ik) {
  gast.ik = ik;
  gast.zichtbaar = false;
  try {
    localStorage.setItem(GASTSLEUTEL, JSON.stringify({ data: location.hash.slice(3), ik }));
  } catch { /* privémodus */ }
  teken();
}

function verlaatGast() {
  history.replaceState(null, '', location.pathname);
  gast = null;
  ga('start');
}

function meedoen() {
  const { ronde, ik, zichtbaar } = gast;
  if (!ronde) {
    return [
      h('h2', {}, 'Deze link werkt niet'),
      h('p', {}, 'Scan de QR-code opnieuw.'),
      knop('Naar het spel', verlaatGast, 'primair'),
    ];
  }
  const speler = ronde.spelers[ik];
  if (!speler) {
    return [
      h('h2', {}, 'Wie ben jij?'),
      h('p', {}, `Ronde ${ronde.code}. Tik op je eigen naam.`),
      h('div', { class: 'namen' },
        ronde.spelers.map((s, i) => knop(s.naam, () => {
          if (confirm(`Ben jij echt ${s.naam}?`)) kiesGast(i);
        }))),
      knop('Zelf een spel starten', verlaatGast, 'stil'),
    ];
  }
  return [
    h('p', { class: 'voortgang' }, `${speler.naam} · ronde ${ronde.code}`),
    h('div', { class: 'kaart groot' },
      zichtbaar ? geheim(speler) : h('p', { class: 'klein' }, 'Houd je scherm voor jezelf.')),
    knop(zichtbaar ? 'Verberg' : 'Toon mijn rol en woord', () => { gast.zichtbaar = !zichtbaar; teken(); }, 'primair'),
    h('p', { class: 'klein voortgang' }, 'Scan bij een nieuwe ronde de nieuwe QR-code.'),
    knop('Niet jij?', () => { if (confirm('Een andere naam kiezen?')) kiesGast(null); }, 'stil'),
  ];
}

function hints() {
  const r = staat.ronde;
  return [
    h('h2', {}, 'Hintronde'),
    h('p', {}, 'Iedereen geeft één hint over zijn of haar woord. Volg deze volgorde:'),
    h('ol', { class: 'kaart volgorde' }, r.volgorde.map((i) => h('li', {}, r.spelers[i].naam))),
    knop('Naar de stemming', () => ga('stemmen'), 'primair'),
    knop('Woord vergeten?', () => { r.terug = 'hints'; ga('spiek'); }, 'stil'),
    staat.eigenTelefoons && knop('QR-code opnieuw tonen', () => ga('delen'), 'stil'),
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
      knop('Verberg', () => { spieker = null; ga(r.terug || 'hints'); }, 'primair'),
    ];
  }
  return [
    h('h2', {}, 'Wie ben je?'),
    h('p', {}, 'Neem de telefoon en tik op je eigen naam. Niet spieken bij een ander!'),
    h('div', { class: 'namen' },
      r.spelers.map((s, i) => knop(s.naam, () => {
        if (confirm(`Ben jij echt ${s.naam}?`)) { spieker = i; teken(); }
      }))),
    knop('Terug', () => ga(r.terug || 'hints'), 'stil'),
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

const SCHERMEN = { start, regels, opzet, uitdelen, delen, hints, spiek, stemmen, onthulling, raden, misgok, einde, scores };
const TIJDENS_RONDE = ['uitdelen', 'delen', 'hints', 'spiek', 'stemmen', 'onthulling', 'raden', 'misgok'];

let vorigBeeld = '';

function toon(balk, inhoud, beeld) {
  // Alleen bij een ander scherm animeren, niet bij elke tik.
  app.classList.toggle('nieuw', beeld !== vorigBeeld);
  vorigBeeld = beeld;
  app.replaceChildren(h('div', { class: 'balk' }, balk), ...[inhoud].flat(2).filter(Boolean));
}

function themaKnop() {
  return knop(isDonker() ? '☀️' : '🌙', () => {
    zetThema(isDonker() ? 'light' : 'dark');
    try { localStorage.setItem(THEMASLEUTEL, document.documentElement.dataset.theme); } catch { /* privémodus */ }
    teken();
  }, 'klein-knop thema', { 'aria-label': isDonker() ? 'Licht thema' : 'Donker thema' });
}

function teken() {
  // Een gast raakt het opgeslagen spel op deze telefoon niet aan.
  if (gast) return toon([themaKnop()], meedoen(), ['gast', gast.ik, gast.zichtbaar].join());
  if (!SCHERMEN[staat.scherm] || (!staat.ronde && [...TIJDENS_RONDE, 'einde'].includes(staat.scherm))) {
    staat.scherm = 'start';
  }
  const stop = TIJDENS_RONDE.includes(staat.scherm) && knop('Stop ronde', () => {
    if (!confirm('Deze ronde stoppen?')) return;
    staat.ronde = null;
    spieker = null;
    ga('opzet');
  }, 'klein-knop');
  const beeld = [staat.scherm, staat.ronde?.beurt, staat.ronde?.zichtbaar].join();
  toon([stop, themaKnop()].filter(Boolean), SCHERMEN[staat.scherm](), beeld);
  bewaar();
}

// Na herladen moet de speler zelf weer op de knop tikken.
if (staat.ronde) staat.ronde.zichtbaar = false;
zetThema(document.documentElement.dataset.theme);
leesLink();
teken();
// Een nieuwe QR-code openen in hetzelfde tabblad wisselt alleen het deel na '#'.
window.addEventListener('hashchange', () => { leesLink(); teken(); });

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
