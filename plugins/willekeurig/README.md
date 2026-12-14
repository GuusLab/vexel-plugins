# Willekeurig

Geef elk geselecteerd object een eigen kleine afwijking in plek, draaiing,
grootte, dekking of kleur. Zo krijgt een strak rijtje confetti, sterretjes,
blaadjes of stippen in één klik een losse, met de hand gemaakte uitstraling.

## Gebruik

1. Selecteer de objecten die je wilt variëren.
2. Kies **Plugins › Willekeurig…**.
3. Zet aan wat er mag variëren, en hoeveel:
   - **Positie**: hooguit zoveel mm naar links, rechts, boven of onder.
   - **Draaiing**: hooguit zoveel graden de ene of de andere kant op.
   - **Grootte**: hooguit zoveel procent groter of kleiner.
   - **Dekking**: een dekking tussen de twee getallen.
   - **Kleur**: een kleur uit een palet. Kies **Kleuren uit de selectie** (de
     vulkleuren die al in je selectie zitten, door elkaar) of **Tinten van één
     kleur** (een kleur uit de selectie of een eigen kleur, in vijf tinten).
4. Het voorbeeld laat de oude plekken gestippeld zien en de variant in kleur.
5. Klik **Opnieuw** om meteen een andere variant in je werk te zetten. Het
   venster blijft open, dus je kunt blijven klikken tot je hem mooi vindt.
6. Klik **Toepassen** om de variant te houden en het venster te sluiten.

Elke variant heeft een nummer, het **zaadje**. Hetzelfde zaadje met dezelfde
instellingen geeft altijd dezelfde variant van dezelfde objecten (ook als je ze
in een andere volgorde selecteert). Vul je, zolang het venster open is, een
eerder nummer in en klik je **Toepassen**, dan krijg je die variant terug. Open
je het venster later opnieuw, dan gaat een variant uit van hoe alles op dat
moment staat.

Elke klik is één stap in Vexel. **Opnieuw** gaat steeds uit van hoe alles stond
toen je het venster opende: de afwijkingen stapelen dus niet op. Met ongedaan
maken in Vexel ga je stap voor stap terug naar eerdere varianten. Verander je
intussen zelf iets aan de selectie, dan gaat de volgende variant uit van hoe
het dan staat.

## Tips

- Begin klein: 2 tot 3 mm en 10 tot 15 graden zien er vaak al heel natuurlijk uit.
- Ook in de plek, draaiing en grootte blijft elk object een eigen reeks volgen:
  zet je de kleur erbij aan, dan blijven de plekken van die variant hetzelfde.
- Groepen krijgen geen andere kleur, want dan zou alles in de groep dezelfde
  kleur worden. Plek, draaiing, grootte en dekking werken wel op groepen.
- Een verloop als vulling wordt bij **Kleur** vervangen door een egale kleur.
- In een CMYK-document zijn de tinten echte CMYK-tinten (de waarden naar
  rato). Een eigen kleur wordt in een CMYK-document omgerekend en is dus een
  benadering.
- Grootte schaalt de lijndikte niet mee.

## Rechten

- **Selectie lezen** (`selectie.lezen`): om te zien welke objecten je hebt
  geselecteerd, waar ze staan en welke kleur en dekking ze hebben.
- **Document wijzigen** (`document.schrijven`): om die objecten te verplaatsen,
  te draaien, te schalen en een andere kleur of dekking te geven. Er wordt
  niets nieuws getekend en niets weggehaald.

## Licentie

MIT, eigen werk van GuusLab.

## In English

**Randomise** gives each selected object its own small variation in position,
rotation, size, opacity or colour.

Select the objects and choose **Plugins › Randomise…**. Turn on the properties you
want to vary and set how far they may go. **Try Another** applies the next variant
straight away, one undo step each time; **Apply** applies the variant and closes
the window. The same **Seed** gives the same variation again, as long as the
objects are the same.

Permissions: *read the selection* (`selectie.lezen`), for the position, size and
fill of the objects, and *edit the document* (`document.schrijven`), to change them.
