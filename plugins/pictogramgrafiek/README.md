# Pictogramgrafiek

Laat een cijfer zien als rij pictogrammen: "8 van de 10" als acht gekleurde
poppetjes en twee grijze. Halve waarden (6,5) vullen een pictogram voor de
helft. Kies uit poppetje, huis, hart, ster, druppel, boom, rondje en blokje, of
gebruik je eigen vorm. Voor infographics, jaarverslagen, folders en posters.

## Gebruik

1. Wil je je eigen vorm als pictogram? Selecteer dan eerst één pad (of
   samengesteld pad), bijvoorbeeld een logo-element of een eigen tekening.
2. Kies **Plugins › Pictogramgrafiek…**.
3. Typ de waarden, één rij per regel:

   ```
   Leest elke dag: 8 van de 10
   Leest weleens een boek: 6,5 van de 10
   Koopt boeken online: 30%
   Tevreden: 7
   ```

   `8 van de 10` (of `8/10`) bepaalt ook het aantal pictogrammen in die rij.
   Een getal of percentage zonder aantal gebruikt het **standaardaantal**.
4. Kies het **pictogram**. Had je een pad geselecteerd, dan staat
   **Eigen vorm** al klaar.
5. Stel in hoeveel pictogrammen er **per regel** komen (bijvoorbeeld 10 voor
   een vak van 10 × 10 bij 100 stuks), de **hoogte** van een pictogram, de
   **tussenruimte** en de lettergrootte.
6. Kies de **kleuren**, of elke rij een eigen kleur krijgt, de kleur van de
   lege pictogrammen (lichtgrijs of een lichte tint), waar de **labels** staan
   en of de **waarde** erbij komt.
7. Typ eventueel een **legenda** (bijvoorbeeld "1 pictogram = 1000 inwoners");
   leeg laten betekent geen legenda.
8. Klik **Grafiek maken**.

De grafiek komt midden op het tekengebied als groep **Pictogramgrafiek**, met
per rij een groep met het label, de waarde, **Gevuld** (alle gekleurde
pictogrammen als één samengesteld pad) en **Leeg** (de rest). Zo kun je een
hele rij in één keer een andere kleur geven. In een CMYK-document is alles
CMYK, anders RGB. Je laatste invoer en instellingen worden onthouden.

## Tips

- Een gedeeltelijk gevuld pictogram is van links af gevuld: bij 6,5 is het
  zevende pictogram half gekleurd. Dat deel is netjes uitgeknipt (bochten
  worden daar korte rechte stukjes); het lege pictogram ligt er heel onder.
- Een eigen vorm houdt zijn gaten (zoals in een letter of een ring).
- Hooguit 1500 pictogrammen per grafiek. Voor 100 stuks in een vak: zet
  **Per regel** op 10.
- Is het geheel groter dan het tekengebied, dan wordt het verkleind en zegt
  de samenvatting dat.

## Rechten

- **Selectie lezen** (`selectie.lezen`): om je eigen vorm als pictogram te
  gebruiken. Er wordt alleen naar de geselecteerde paden gekeken; ze worden
  niet veranderd.
- **Document wijzigen** (`document.schrijven`): om de grafiek te tekenen.

## Licentie

MIT, eigen werk van GuusLab.

## In English

**Pictogram Chart** shows figures such as "8 out of 10" as rows of partly filled
pictograms, with labels and a legend.

Choose **Plugins › Make Pictogram Chart…** and type one line per row under
**Values**: `Readers: 8 out of 10`, `Readers: 8/10`, `Readers: 8` (of the **Default
count**) or `Readers: 80%`. The Dutch `8 van de 10` works too, and decimals may use
a point or a comma. Pick a **Pictogram**, or select your own path before opening
the window, set sizes and colours and click **Make Chart**.

Permissions: *read the selection* (`selectie.lezen`), to use a selected path as the
pictogram, and *edit the document* (`document.schrijven`), to draw the chart.
