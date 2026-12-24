// Een ronde past volledig in de link: er is geen server nodig.
// Het deel na '#' wordt door de browser nooit naar de website gestuurd.
import { ROL } from './game.js';

const LETTER = { [ROL.BURGER]: 'b', [ROL.UNDERCOVER]: 'u', [ROL.BLANCO]: 'm' };
const ROL_VAN = { b: ROL.BURGER, u: ROL.UNDERCOVER, m: ROL.BLANCO };

export const nieuweCode = (rng = Math.random) =>
  Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(rng() * 24)]).join('');

/** Base64url, zodat namen en woorden niet in één oogopslag te lezen zijn. */
export function codeerRonde({ code, spelers, woord, anderWoord }) {
  const tekst = JSON.stringify([
    code, spelers.map((s) => s.naam), spelers.map((s) => LETTER[s.rol]).join(''), woord, anderWoord,
  ]);
  const bytes = String.fromCharCode(...new TextEncoder().encode(tekst));
  return btoa(bytes).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

/** Geeft null bij een kapotte of onvolledige link. */
export function decodeerRonde(data) {
  try {
    const bytes = atob(data.replaceAll('-', '+').replaceAll('_', '/'));
    const tekst = new TextDecoder().decode(Uint8Array.from(bytes, (c) => c.charCodeAt(0)));
    const [code, namen, rollen, woord, anderWoord] = JSON.parse(tekst);
    if (![code, woord, anderWoord].every((t) => typeof t === 'string')) return null;
    if (!Array.isArray(namen) || !namen.length || namen.length !== rollen.length) return null;
    if (!namen.every((n) => typeof n === 'string') || ![...rollen].every((r) => r in ROL_VAN)) return null;
    const spelers = namen.map((naam, i) => {
      const rol = ROL_VAN[rollen[i]];
      return { naam, rol, woord: rol === ROL.BURGER ? woord : rol === ROL.UNDERCOVER ? anderWoord : null };
    });
    return { code, spelers };
  } catch {
    return null;
  }
}
