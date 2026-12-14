# Perspectiefraster

Teken een perspectiefraster met 1, 2 of 3 verdwijnpunten als dunne
hulplijnen over je tekengebied, en zet een plat ontwerp (een gevel, een logo,
een bord) op een vlak in dat perspectief. Ideaal voor verpakkings- en
gevelschetsen, signing in een straatbeeld of een etalage-impressie.

## Gebruik

### Raster

1. Kies **Plugins › Perspectiefraster › Perspectiefraster…**.
2. Kies **1, 2 of 3 verdwijnpunten**.
3. Stel de **horizon** in (millimeter vanaf de bovenkant) en de plek van de
   verdwijnpunten (millimeter vanaf links; buiten het tekengebied mag, dat is
   bij 2 punten zelfs gebruikelijk). Bij 3 punten ligt het derde punt ver
   onder (kikvorsperspectief: boven) de horizon.
4. Kies het aantal **stralen** per verdwijnpunt, en bij 2 punten het aantal
   **verticalen**, bij 1 punt het aantal **dieptelijnen** op de vloer.
5. Stel de dikte, dekking en kleuren in en klik **Raster maken**.

Het raster komt achteraan in de groep "Perspectiefraster", met aparte paden
voor de horizon, de stralen per verdwijnpunt, de verticalen en de
verdwijnpunten zelf. Zet de groep op slot of verberg hem in het lagenpaneel
als je hem even niet wilt zien.

### Vlak in perspectief

1. Selecteer een of meer platte paden (bijvoorbeeld een gevel met ramen, of een
   logo dat je eerst naar paden hebt omgezet).
2. Kies **Plugins › Perspectiefraster › Vlak in perspectief…**.
3. Kies het **vlak**: een wand naar verdwijnpunt 1 of 2, een vloer of plafond
   naar verdwijnpunt 1, of een vloer tussen beide punten.
4. Stel de **diepte** in. De rand van je selectie die het verst van het
   verdwijnpunt ligt blijft staan; de rest wijkt naar achteren.
5. Klik **In perspectief zetten**.

Je krijgt nieuwe paden in perspectief (met dezelfde kleuren en lijnen); het
origineel blijft staan. De verdwijnpunten zijn dezelfde als die van het
raster: ze worden samen onthouden.

## Tips

- Maak eerst het raster, dan weet je precies waar de verdwijnpunten liggen.
- Twee gevels naast elkaar, de linker op "wand naar verdwijnpunt 1" en de
  rechter op "wand naar verdwijnpunt 2", geven samen de hoek van een gebouw.
- Rechte lijnen blijven recht; bochten worden in kleine stukjes netjes
  meevervormd.
- Tekst moet eerst naar paden omgezet worden voordat hij in perspectief kan.

## Rechten

- **Selectie lezen** (`selectie.lezen`): voor Vlak in perspectief, om de vorm
  en kleuren van je geselecteerde paden te lezen.
- **Document wijzigen** (`document.schrijven`): om het raster en de nieuwe paden
  te tekenen.

Perspectiefraster verandert je selectie niet en bewaart alleen zijn eigen
instellingen.

## Licentie

MIT, eigen werk van GuusLab.

## In English

Draws a perspective grid with 1, 2 or 3 vanishing points, and places flat paths on
a plane in that perspective.

**Perspective Grid…**: choose the **Type**, set the **Horizon** and the vanishing
points in millimetres (outside the artboard is fine) and click **Make Grid**. The
grid goes to the back, in one group. **Plane in Perspective…**: select flat paths,
choose a wall, floor or ceiling under **On**, set the **Depth** and click **Put in
Perspective**. The original is kept. Convert text to paths first.

Permissions: read the selection (the paths to place on the plane) and change the
document (to draw the grid and the new paths).
