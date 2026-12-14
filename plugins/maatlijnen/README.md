# Maatlijnen

Zet maatvoering bij je selectie: een maatlijn voor de breedte en de hoogte, met
hulplijnen naar het object en een maatlabel in millimeter, centimeter of inch.
Handig voor een technische tekening, een proefopdruk voor de klant of een
uitleg bij een stansvorm of verpakking.

## Gebruik

1. Selecteer een of meer objecten.
2. Kies **Plugins › Maatlijnen…**. Bovenin zie je hoeveel objecten er
   geselecteerd zijn; heb je de selectie intussen veranderd, klik dan
   **Opnieuw lezen**.
3. Kies wat je wilt:
   - **Maatvoeren**: breedte en hoogte, alleen de breedte of alleen de hoogte.
   - **Voor**: elk object een eigen maatvoering, of één maatvoering om de hele
     selectie heen.
   - **Breedtemaat** boven of onder, **hoogtemaat** links of rechts.
   - **Eenheid** en het aantal **decimalen** (met een Nederlandse komma), en of
     de eenheid achter het getal komt.
   - **Afstand** van de maatlijn tot het object, **kleur**, **lijndikte** en
     **lettergrootte**.
   - **Einden**: gevulde pijlpunten of schuine streepjes.
4. Het voorbeeld laat zien hoe het eruit komt te zien. Klik **Maatlijnen maken**.

Alles komt in één groep **Maatlijnen**, met per object een groep zoals
**Maat 60,0 × 40,0 mm**. Daarin staat per maat een groep (**Maatlijn breedte**,
**Maatlijn hoogte**) met de **Hulplijnen**, de **Maatlijn**, de **Pijlpunten** of
**Streepjes** en het **Label**. Eén keer ongedaan maken haalt alles weer weg. Je
laatste instellingen worden onthouden.

De hulplijnen beginnen 1 mm van het object en lopen 1,5 mm door voorbij de
maatlijn. Het label staat in een onderbreking van de maatlijn; is de maat
daarvoor te kort, dan komen de pijlpunten buiten de hulplijnen en het label
naast de maatlijn. Alle labels staan horizontaal, zodat je ze zonder de tekening
te draaien kunt lezen.

In een CMYK-document krijgen de maatlijnen een CMYK-kleur (bijvoorbeeld 100%
magenta), anders RGB.

## Tips

- Gebruik een kleur die niet in je ontwerp voorkomt, dan haal je de maatlijnen
  er voor het drukken makkelijk weer uit.
- Kies **De hele selectie** voor de buitenmaat van een ontwerp dat uit veel
  losse delen bestaat.
- De maat is die van het kader van het object, zonder de lijndikte.

## Rechten

- **Selectie lezen** (`selectie.lezen`): om de plaats en maat van de
  geselecteerde objecten te weten.
- **Document wijzigen** (`document.schrijven`): om de maatlijnen te tekenen.

Maatlijnen verandert je objecten niet en bewaart alleen zijn eigen instellingen.

## Licentie

MIT, eigen werk van GuusLab.

## In English

Add dimension lines for the width and height of the selected objects, with
extension lines and a label in millimetres, centimetres or inches.

1. Select one or more objects and choose **Plugins › Dimension Lines…**. If you
   change the selection later, click **Read Again**.
2. Choose what to **Measure**, **For** each object or the whole selection, the
   positions, **Unit**, **Decimals**, **Offset**, **Colour** and **Ends**.
3. Click **Make Dimension Lines**. Everything goes into one group.

Permissions: read the selection (`selectie.lezen`), to know the position and
size of your objects; edit the document (`document.schrijven`), to draw the lines.
