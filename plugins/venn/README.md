# Venn-diagram

Maak een Venn-diagram met twee, drie of vier verzamelingen. Elke overlap is
een echt eigen vlak (de doorsnede is uitgerekend), met een gemengde kleur
zoals bij overdruk, en in elk vlak kan een tekst. Voor een presentatie,
een jaarverslag, een lesbrief of een poster.

## Gebruik

1. Kies **Plugins › Venn-diagram…**.
2. Typ bij **Verzamelingen** twee tot vier namen, één per regel. Bij vier
   namen worden het vier gedraaide ellipsen, zodat alle vijftien combinaties
   een eigen vlak krijgen.
3. Typ bij **Teksten in de vlakken** per regel welk vlak en welke tekst:

   ```
   1+2: Passie
   1+3: Beroep
   Wat je graag doet + Waar vraag naar is: Roeping
   alle: Jouw plek
   1: Alleen in de eerste
   ```

   Gebruik de nummers of de namen van de verzamelingen, met `+` of `&`
   ertussen. `alle` (of `midden`) is het vlak waar alles overlapt. Dezelfde
   sleutel twee keer geeft twee regels in hetzelfde vlak.
4. Kies de **kleuren**, de **weergave** en de **kleurkracht**:
   - **Overlap mengen**: elk vlak is een eigen vorm met een vaste kleur. In
     een CMYK-document worden de tinten gestapeld zoals inkt (overdruk), in
     RGB vermenigvuldigd.
   - **Doorzichtig**: elke verzameling is één hele vorm met dekking; de
     mengkleuren ontstaan op het scherm.
5. Stel de **doorsnede**, de **overlap** (bij twee of drie), de **randen**
   (geen, in de kleur of wit), de lettergrootte en de plek van de **namen**
   (buiten of in het vlak) in.
6. Klik **Venn-diagram maken**.

Het diagram komt midden op het tekengebied als groep **Venn-diagram**, met
daarin **Vlakken** (bijvoorbeeld "Alleen Drukwerk" en "Drukwerk + Web") of
**Verzamelingen**, eventueel **Randen**, en **Teksten**. In een CMYK-document
is alles CMYK, anders RGB. Je laatste invoer en instellingen worden
onthouden.

## Tips

- Een tekst komt op het ruimste punt van zijn vlak en wordt kleiner gemaakt
  (tot 60%) als hij anders niet past. Past hij dan nog niet, dan waarschuwt
  de samenvatting: maak de tekst korter of het diagram groter.
- Op donkere mengkleuren wordt de tekst wit.
- Met **Overlap mengen** kun je elk vlak na het maken apart een andere
  kleur geven: het zijn gewone paden.
- Bij vier verzamelingen is het midden klein; houd die tekst kort.

## Rechten

- **Document wijzigen** (`document.schrijven`): om het diagram te tekenen.

Venn-diagram leest je selectie niet en bewaart alleen zijn eigen
instellingen.

## Licentie

MIT, eigen werk van GuusLab.

## In English

Make a Venn diagram with two to four sets. Every overlap is a real separate
shape with a blended colour, and each area can hold text.

1. Choose **Plugins › Make Venn Diagram…** and type the **Sets**, one per line.
2. Under **Text in the areas**, write one line per area, such as `1+2: Passion`.
   Use numbers or set names with `+`, `&` or `and`; `all` (or `centre`) is the
   area where everything overlaps. The Dutch words work too.
3. Choose the **Colours**, **Display**, **Diameter**, **Overlap**, **Outlines**
   and where the **Names** go, then click **Make Venn Diagram**.

Permission: edit the document (`document.schrijven`), to draw the diagram.
