# Folder-indeling

Deel het tekengebied (het open, platte formaat) in voor een vouwfolder: je
krijgt de vouwlijnen, vouwtekens buiten het tekengebied en per paneel een
benoemd hulpvlak met de paneelbreedte. Zo weet je meteen welke tekst op welk
paneel hoort en of het binnenklappende paneel smal genoeg is.

## Gebruik

1. Maak het tekengebied zo groot als het open formaat (bijvoorbeeld A4 liggend
   voor een drieluik van 99 × 210 mm).
2. Kies **Plugins › Folder-indeling…**.
3. Kies de **vouwsoort**:
   - **Tweeluik**: één vouw in het midden.
   - **Drieluik wikkelvouw**: drie panelen; het paneel dat naar binnen klapt,
     is smaller (standaard 2 mm, instelbaar bij **Klap smaller**). Op de
     buitenkant zit het smalle paneel links, op de binnenkant rechts.
   - **Zigzag (leporello)**: 3 tot 8 even brede panelen.
   - **Kruisvouw**: één vouw over de breedte en één over de lengte. De bovenste
     twee panelen van de buitenkant staan na het vouwen rechtop, dus die zet je
     op hun kop.
   - **Altaarvouw**: twee flappen klappen naar het midden. Elke flap is een
     stukje korter dan de helft van het middenpaneel (standaard 1 mm,
     instelbaar bij **Flap korter**), zodat ze niet tegen elkaar aan lopen.
4. Kies de **zijde** (buitenkant of binnenkant). Maak voor de andere zijde
   gewoon nog een indeling op het tweede tekengebied of de achterkant; de
   panelen staan dan gespiegeld, precies achter hun tegenhanger.
5. Kies of de vouwen verticaal of horizontaal lopen (automatisch: over de lange
   kant), hoe ver buiten het tekengebied de **vouwtekens** beginnen (houd ze
   buiten de afloop, standaard 3 mm) en of je de panelen met namen wilt.
6. Lees onderin de paneelbreedtes na en klik **Indeling maken**.

Het resultaat is één groep, bijvoorbeeld *Folder drieluik wikkelvouw –
buitenkant*, met daarin:

- **Panelen (hulpvlakken)**: lichte vlakken met de naam van het paneel
  (*Paneel 1 – voorkant*, *Paneel 3 – binnenklap*, …) en de breedte in mm. De
  nummers volgen de leesvolgorde.
- **Vouwlijnen (niet drukken)**: oranje streeplijnen op de vouwen.
- **Vouwtekens**: korte lijntjes van 5 mm buiten het tekengebied, in
  registratiekleur, zodat de afwerker ze op elk vel terugziet.

Je laatste instellingen worden onthouden.

## Tips

- Gooi de panelen en de vouwlijnen weg (of zet ze op een niet-afdrukkende laag)
  voordat je de PDF maakt; de vouwtekens laat je staan.
- Snijtekens maak je met de gewone snijtekens van je programma; deze plugin
  maakt alleen vouwtekens.
- Op dik papier (vanaf ongeveer 170 g/m²) moet er gerild worden; geef de
  vouwlijnen dan door aan de afwerking.

## Rechten

- **Document wijzigen** (`document.schrijven`): om de panelen, vouwlijnen en
  vouwtekens te tekenen.

Folder-indeling leest je selectie niet en bewaart alleen zijn eigen
instellingen.

## Licentie

MIT, eigen werk van GuusLab.

## In English

Leaflet Layout divides the artboard for a folded leaflet, with fold lines, fold
marks and named panels. Choose a **Fold type** (single fold, tri-fold, zigzag,
cross fold or gate fold) and the **Side** you are designing, set the number of
**Panels** or the **Flap reduction** where it applies, and click **Make
Layout**. The panels and fold lines are guides in their own groups: hide or
delete them before printing.

Permission: *change the document* (`document.schrijven`), to draw the layout.
The plugin does not read your selection and stores only its own settings.
