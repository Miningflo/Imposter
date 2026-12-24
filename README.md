# Imposter

Nederlandstalig feestspel voor 3 tot 30 spelers op één telefoon. De burgers krijgen
hetzelfde woord, de undercover krijgt een woord dat erop lijkt **zonder dat te weten**,
en (optioneel) krijgt Meneer Blanco niets. Na één hintronde wijst de groep in één keer alle
indringers aan.

Spelen: <https://miningflo.github.io/Imposter/>

## Ontwikkelen

Geen build nodig.

```sh
python3 -m http.server   # open http://localhost:8000
npm test
```

Woorden toevoegen kan in `js/words.js`.

## Publiceren

Elke push naar `master` test en publiceert het spel via `.github/workflows/pages.yml`.
Zet hiervoor eenmalig **Settings → Pages → Source** op **GitHub Actions**.
