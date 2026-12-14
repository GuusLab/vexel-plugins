# Korrel

Maak een spikkel- of stippeltextuur van echte vectorstippen, zoals de korrel
van stippeldruk of een gespetterde inkttextuur. Met een verloop van dicht
naar ijl geef je een vlak diepte, schaduw of een handgemaakt gevoel, en
omdat het vectoren zijn, blijft het scherp op elke maat.

## Gebruik

1. Selecteer eventueel het vlak waar de korrel in moet komen. Zonder selectie
   komt de korrel over het tekengebied, tot in de afloop.
2. Kies **Plugins › Korrel…**.
3. Stel de **dichtheid** in (stippen per vierkante centimeter op het dichtste
   punt) en de **stipgrootte** (van klein tot groot, in millimeter).
4. Kies de **vorm**: **korrelig** (onregelmatige spikkels) of **rond**.
5. Kies bij **Richting** waar het dicht en waar het ijl moet zijn, en met
   **Sterkte** hoe sterk het verloop is. In het ijle deel worden de stippen
   ook iets kleiner.
6. Kies een **kleur** en klik **Korrel maken**.

Onder het voorbeeld zie je een strook van 6 cm op ongeveer ware grootte.

De stippen komen samen in een paar samengestelde paden (hooguit 1000
stippen per pad) in een groep "Korrel", zodat je ze in één keer een andere
kleur of dekking geeft. Er komen hooguit 12 000 stippen in één keer; kiest
je meer, dan wordt het netjes beperkt en zie je dat in de samenvatting. In
een CMYK-document krijgt de kleur een CMYK-waarde, anders RGB. Je laatste
instellingen worden onthouden.

## Tips

- Leg een korrel in een donkerdere tint van dezelfde kleur over een vlak voor
  een zachte schaduw.
- Een witte korrel met de richting **Dicht aan de rand** over een donkere foto
  of vlak geeft een mooie vignet.
- Wil je een fijnere textuur over een groot vlak, maak de korrel dan in een
  paar delen, of kies grotere stippen.

## Rechten

- **Selectie lezen** (`selectie.lezen`): om het kader van je selectie te
  weten, zodat de korrel precies in dat vlak komt. Je selectie verandert niet.
- **Document wijzigen** (`document.schrijven`): om de stippen te tekenen.

## Licentie

MIT, eigen werk van GuusLab.

## In English

Makes a speckled or stippled texture of real vector dots that fades from dense to
sparse.

Select an area if you want to fill one (otherwise the artboard and its bleed are
filled) and choose **Plugins › Make Grain…**. Set the **Density** in dots per
square centimetre, the **Dot size** and the **Shape** (grainy or round), and use
**Direction** and **Strength** for the gradient. **New Grain** gives another
variation. Click **Make Grain**. At most 12,000 dots are made at once.

Permissions: read the selection (to know its frame) and change the document (to
draw the dots).
