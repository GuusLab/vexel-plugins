# Stippelen

Maak van een foto een stippeltekening: duizenden ronde stippen die dicht op
elkaar staan waar de foto donker is en uitwaaieren in het licht. De stippen
liggen gelijkmatig verdeeld, zonder rijtjes of klontjes, zoals een tekenaar
ze met de hand zet. Het resultaat zijn echte vectoren in één drukkleur: scherp
op elk formaat, mooi voor affiches, etiketten, menukaarten en zeefdruk.

## Gebruik

1. Plaats een foto (**Bestand › Plaatsen**) en selecteer hem.
2. Kies **Plugins › Stippelen…**. Links zie je meteen de stippeltekening; de
   stippen schuiven zichtbaar op hun plek.
3. Stel bij **Stippen** in hoeveel het er worden (500 tot 12 000) en kies de
   **Stipgrootte** in millimeter. De plugin begint met een grootte waarbij de
   stippen elkaar in het donkerste deel net niet raken.
4. **Variatie** laat de stippen in het licht kleiner worden dan in het donker
   (0 % is overal even groot). **Gelijkmatig** is het aantal rondes dat de
   stippen netjes worden verdeeld; 0 is puur toeval.
5. Niet tevreden met de verdeling? Klik **Andere variant**: dezelfde
   instellingen, andere stippen. De variant wordt onthouden.
6. Kies de **Kleur** en stel **Helderheid**, **Contrast** en **Lichte tonen**
   bij (hoger maakt de lichte delen leger). Met **Witte stippen op een vlak in
   de kleur** krijg je een negatief: witte stippen op een gekleurd vlak.
7. Houd **Voor/na** ingedrukt (of de toets O) om de foto te zien, en zet de
   **Loep** aan (toets L) om de stippen van dichtbij te bekijken.
8. Klik **Stippelen**.

De stippeltekening komt als één groep precies over de foto, met de stippen in
een paar samengestelde paden (hooguit 1000 stippen per pad) en een onzichtbaar
**Kader** zo groot als de foto, zodat de groep op de millimeter klopt. Wat
buiten de foto zou vallen, wordt afgeknipt. Zijn er meer foto's geselecteerd,
dan krijgt elke foto zijn eigen stippeltekening.

In een CMYK-document krijgen de stippen een CMYK-kleur, anders RGB.
Doorzichtige delen van een foto krijgen geen stippen.

## Tips

- De foto blijft gewoon onder de stippels staan. Verberg hem in het
  lagenpaneel of zet de groep ernaast om het resultaat goed te zien.
- Een foto met een duidelijk onderwerp en een rustige achtergrond werkt het
  best. Verhoog het **Contrast** als het beeld vlak blijft.
- Meer stippen geeft meer detail, maar het verdelen duurt langer (12 000
  stippen ongeveer vier seconden).
- Stippen kleiner dan 0,05 mm laat de plugin weg: die drukken niet.
- Bij **Witte stippen op een vlak** is het vlak een rechthoek over de hele
  foto, ook over doorzichtige hoeken.

## Rechten

- **Selectie lezen** (`selectie.lezen`): om de geselecteerde foto en zijn
  plek te vinden.
- **Foto's lezen** (`beeld.lezen`): om de pixels van de foto te lezen. De foto
  zelf verandert niet.
- **Document wijzigen** (`document.schrijven`): om de stippen te tekenen.

Stippelen bewaart alleen zijn eigen instellingen.

## Licentie

MIT, eigen werk van GuusLab.

## In English

Stippling turns a photo into a drawing of evenly spaced vector dots that sit closer
together where the photo is dark. Select one or more photos and choose **Plugins ›
Stippling…**. Set **Dots**, **Dot size**, **Variation** and **Evenness**, then
**Colour**, **Brightness**, **Contrast** and **Light tones**. Hold **Before/After** to
see the photo and use **Loupe** to zoom in. Click **Stipple**; the photo itself stays.

Permissions: reading the selection (`selectie.lezen`) and its photos (`beeld.lezen`),
to measure light and dark, and changing the document (`document.schrijven`), to draw
the dots. It stores only its own settings.
