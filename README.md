# Imposter

Nederlandstalig feestspel voor 3 tot 30 spelers op één telefoon. De burgers krijgen
hetzelfde woord, de undercover krijgt een woord dat erop lijkt,
en (optioneel) krijgt Meneer Blanco niets. Na één hintronde wijst de groep in één keer alle
indringers aan.

Iedereen ziet naast het woord ook de eigen rol.

Spelen: <https://miningflo.github.io/Imposter/>

## Ontwikkelen

Geen build nodig.

```sh
python3 -m http.server   # open http://localhost:8000
npm test
```

Woorden toevoegen kan in `js/words.js`.

## Publiceren

GitHub Pages publiceert rechtstreeks vanaf de root van `master`
(**Settings → Pages → Deploy from a branch**). Elke push naar `master` komt dus online.
De tests draaien via `.github/workflows/test.yml`.
