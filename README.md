# Imposter

Nederlandstalig feestspel voor 3 tot 30 spelers op één telefoon of ieder op de eigen telefoon. De burgers krijgen
hetzelfde woord, de undercover krijgt een woord dat erop lijkt,
en (optioneel) krijgt Meneer Blanco niets. Na één hintronde wijst de groep in één keer alle
indringers aan.

Iedereen ziet naast het woord ook de eigen rol.

Bij **eigen telefoons** scant iedereen een QR-code en tikt op de eigen naam. De hele
ronde zit in de link, dus er is geen server nodig; wie wil valsspelen, kan dat.
QR-codes komen van [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).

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
