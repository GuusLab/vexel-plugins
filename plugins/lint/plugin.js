// Linten en banners: gevouwen lint, boog, hoeklint, vaandel en label met gaatje.
// Eigen werk van GuusLab, MIT-licentie.
'use strict';

// De Nederlandse tekst in de code is de sleutel; Vexel vertaalt het venster en de
// meldingen. Wat in het document of op een canvas komt, gaat door vexel.t().
vexel.vertaling({
  en: {
    'Variant (zaadje)': 'Variant (seed)',
    Annuleren: 'Cancel',
    'Dit document is alleen-lezen: maak een kopie om hierin te tekenen.': 'This document is read-only: make a copy to draw in it.',
    'Dat is te veel in één keer ({0} vormen, {1} punten). Kies minder of grotere elementen.':
    'That is too much at once ({0} shapes, {1} points). Choose fewer or larger elements.',
    'Dat lukte niet. Probeer het nog eens.': 'That did not work. Please try again.',
    'Gevouwen lint met omgevouwen uiteinden': 'Folded ribbon with folded ends',
    'Gebogen lint (boog)': 'Curved ribbon (arc)',
    'Hoeklint, schuin over een hoek': 'Corner ribbon, diagonally across a corner',
    'Vaandel aan een stok': 'Pennant on a pole',
    'Label met gaatje': 'Tag with a hole',
    'FEESTELIJKE OPENING': 'GRAND OPENING',
    Rood: 'Red',
    Blauw: 'Blue',
    Groen: 'Green',
    Goud: 'Gold',
    Paars: 'Purple',
    Zwart: 'Black',
    Tekst: 'Text',
    'Uiteinde links': 'Left end',
    'Uiteinde rechts': 'Right end',
    'Vouw links': 'Left fold',
    'Vouw rechts': 'Right fold',
    Band: 'Band',
    'Omslag boven': 'Top wrap',
    'Omslag zijkant': 'Side wrap',
    Stok: 'Pole',
    Knoppen: 'Knobs',
    Koord: 'Cord',
    Omslag: 'Hem',
    Doek: 'Cloth',
    Label: 'Tag',
    Versterking: 'Reinforcement',
    Touwtje: 'String',
    Lint: 'Ribbon',
    'Gevouwen lint': 'Folded ribbon',
    'Gebogen lint': 'Curved ribbon',
    Hoeklint: 'Corner ribbon',
    Vaandel: 'Pennant',
    'Zwaluwstaart (V-inkeping)': 'Swallowtail (V-notch)',
    Punt: 'Pointed',
    Recht: 'Straight',
    Rechtsboven: 'Top right',
    Linksboven: 'Top left',
    Rechtsonder: 'Bottom right',
    Linksonder: 'Bottom left',
    'Het tekengebied': 'The artboard',
    'De selectie': 'The selection',
    'De selectie (niets geselecteerd)': 'The selection (nothing selected)',
    'omslag over de rand': 'wrap over the edge',
    Normaal: 'Regular',
    Vet: 'Bold',
    'Extra vet': 'Extra bold',
    Lintkleur: 'Ribbon colour',
    Tekstkleur: 'Text colour',
    'Breedte · hoogte': 'Width · height',
    'Breedte · lengte': 'Width · length',
    Bandbreedte: 'Band width',
    Uiteinden: 'Ends',
    Kromming: 'Curvature',
    Hoek: 'Corner',
    'Over de hoek van': 'Corner of',
    'Afstand tot hoek': 'From corner',
    'Lint maken': 'Make Ribbon',
    Vorm: 'Shape',
    'Tekst en kleur': 'Text and colour',
    Grootte: 'Size',
    'Kleur · tekst': 'Colour · text',
    'Selecteer eerst een vlak voor het hoeklint, of kies het tekengebied.': 'Select a shape for the corner ribbon first, or choose the artboard.',
    '{0} van {1}, over de hoek van de selectie.': '{0}, {1}, across the corner of the selection.',
    '{0} van {1}, over de hoek van het tekengebied.': '{0}, {1}, across the corner of the artboard.',
    '{0} van {1}, midden op het tekengebied.': '{0}, {1}, centred on the artboard.',
    'Lint gemaakt.': 'Ribbon made.',
  },
});

// ---- algemene hulpjes -------------------------------------------------------

function maak(tag, opties = {}, ...kinderen) {
  const el = document.createElement(tag);
  for (const [sleutel, waarde] of Object.entries(opties)) {
    if (sleutel === 'klasse') el.className = waarde;
    else if (sleutel === 'tekst') el.textContent = waarde;
    else if (sleutel === 'stijl') Object.assign(el.style, waarde);
    else if (sleutel.startsWith('bij')) el.addEventListener(sleutel.slice(3).toLowerCase(), waarde);
    else el.setAttribute(sleutel, String(waarde));
  }
  for (const kind of kinderen) if (kind) el.append(kind);
  return el;
}

const leesGetal = (veld, terugval) => {
  const n = Number(String(veld.value).replace(',', '.'));
  return Number.isFinite(n) ? n : terugval;
};
const begrens = (n, min, max) => Math.min(max, Math.max(min, n));
const getal = (n, cijfers = 1) => n.toLocaleString(vexel.locale, { maximumFractionDigits: cijfers });
const css = (naam, terugval) => getComputedStyle(document.documentElement).getPropertyValue(naam).trim() || terugval;
const PT_NAAR_MM = 25.4 / 72;
const mmVan = (pt, cijfers = 0) => getal(pt * PT_NAAR_MM, cijfers);
const graden = (g) => (g * Math.PI) / 180;

// ---- willekeur met een zaadje ----------------------------------------------

/** Een reproduceerbare reeks getallen tussen 0 en 1 (mulberry32). */
function willekeur(zaad) {
  let a = (Math.floor(zaad) >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const nieuwZaad = () => 1 + Math.floor(Math.random() * 99998);

// ---- kleuren ----------------------------------------------------------------

function hexNaarRgb(hex) {
  const h = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
  const n = h ? parseInt(h[1], 16) : 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const rgbNaarHex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(begrens(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const geldigHex = (hex) => /^#[0-9a-f]{6}$/i.test(String(hex || ''));

/** Eenvoudige omrekening naar CMYK (procenten), goed genoeg als startpunt voor drukwerk. */
function hexNaarCmyk(hex) {
  const [r, g, b] = hexNaarRgb(hex).map((v) => v / 255);
  const k = 1 - Math.max(r, g, b);
  if (k >= 0.999) return [0, 0, 0, 100];
  const c = (1 - r - k) / (1 - k);
  const m = (1 - g - k) / (1 - k);
  const y = (1 - b - k) / (1 - k);
  return [c, m, y, k].map((v) => Math.round(begrens(v * 100, 0, 100)));
}
function cmykNaarHex(cmyk) {
  const [c, m, y, k] = cmyk.map((v) => v / 100);
  return rgbNaarHex(255 * (1 - c) * (1 - k), 255 * (1 - m) * (1 - k), 255 * (1 - y) * (1 - k));
}
function mengHex(a, b, t) {
  const p = hexNaarRgb(a);
  const q = hexNaarRgb(b);
  return rgbNaarHex(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t);
}
const lichter = (hex, t) => mengHex(hex, '#ffffff', t);
const donkerder = (hex, t) => mengHex(hex, '#000000', t);
/** Helderheid 0 (zwart) tot 1 (wit). */
function helderheid(hex) {
  const [r, g, b] = hexNaarRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}
/** Een kleur voor Vexel: CMYK in een CMYK-document, anders hex. */
const kleurVoor = (hex, cmyk) => (cmyk ? { cmyk: hexNaarCmyk(hex) } : { hex: String(hex).toLowerCase() });
const kleurCss = (k) => (!k ? null : k.hex ? k.hex : k.cmyk ? cmykNaarHex(k.cmyk) : '#888888');

// ---- geometrie --------------------------------------------------------------

const BOOG = 0.5522847498; // handvatlengte voor een kwartcirkel als bezier

/** Een ellips als subpad met vier punten, met de klok mee (y omlaag). */
function cirkelSubpad(cx, cy, rx, ry = rx, andersom = false) {
  const ox = rx * BOOG;
  const oy = ry * BOOG;
  const punten = [
    { x: cx + rx, y: cy, in: { x: cx + rx, y: cy - oy }, uit: { x: cx + rx, y: cy + oy } },
    { x: cx, y: cy + ry, in: { x: cx + ox, y: cy + ry }, uit: { x: cx - ox, y: cy + ry } },
    { x: cx - rx, y: cy, in: { x: cx - rx, y: cy + oy }, uit: { x: cx - rx, y: cy - oy } },
    { x: cx, y: cy - ry, in: { x: cx - ox, y: cy - ry }, uit: { x: cx + ox, y: cy - ry } },
  ];
  return { gesloten: true, punten: andersom ? keerOm(punten) : punten };
}

/** Keert de richting van een rij punten om (in en uit wisselen mee). */
function keerOm(punten) {
  return punten.slice().reverse().map((p) => {
    const q = { x: p.x, y: p.y };
    if (p.uit) q.in = p.uit;
    if (p.in) q.uit = p.in;
    return q;
  });
}

/** Past een functie toe op elk punt en handvat van een lijst subpaden. */
function zetOm(subpaden, f) {
  return subpaden.map((sp) => ({
    gesloten: sp.gesloten,
    punten: sp.punten.map((p) => {
      const q = f(p);
      if (p.in) q.in = f(p.in);
      if (p.uit) q.uit = f(p.uit);
      return q;
    }),
  }));
}

/** Draaien (graden, met de klok mee) en verschuiven, als functie op een punt. */
function draaiVerschuif(hoekGraden, dx, dy, cx = 0, cy = 0) {
  const c = Math.cos(graden(hoekGraden));
  const s = Math.sin(graden(hoekGraden));
  return (p) => ({ x: cx + (p.x - cx) * c - (p.y - cy) * s + dx, y: cy + (p.x - cx) * s + (p.y - cy) * c + dy });
}

/** Rondt alle coördinaten af op 0,01 pt: kleinere bestanden, geen zichtbaar verschil. */
function rond(subpaden) {
  const r = (v) => Math.round(v * 100) / 100;
  return zetOm(subpaden, (p) => ({ x: r(p.x), y: r(p.y) }));
}

/**
 * Bouwt een gesloten omtrek uit stukken. Elk stuk is een rij punten die vloeiend
 * (Catmull-Rom) verbonden wordt, of recht als `recht` aan staat. Tussen twee stukken
 * is een scherpe hoek; het laatste punt van een stuk is het eerste van het volgende.
 */
function omtrekUitStukken(stukken, gesloten = true) {
  const uit = [];
  stukken.forEach((stuk) => {
    const pt = stuk.punten;
    const n = pt.length;
    pt.forEach((p, i) => {
      const q = { x: p.x, y: p.y };
      if (!stuk.recht && n > 2) {
        const a = pt[Math.max(0, i - 1)];
        const b = pt[Math.min(n - 1, i + 1)];
        const dx = (b.x - a.x) / 6;
        const dy = (b.y - a.y) / 6;
        if (i > 0) q.in = { x: p.x - dx * (i === n - 1 ? 2 : 1), y: p.y - dy * (i === n - 1 ? 2 : 1) };
        if (i < n - 1) q.uit = { x: p.x + dx * (i === 0 ? 2 : 1), y: p.y + dy * (i === 0 ? 2 : 1) };
      }
      const vorige = uit[uit.length - 1];
      if (i === 0 && vorige && Math.hypot(vorige.x - q.x, vorige.y - q.y) < 1e-6) {
        if (q.uit) vorige.uit = q.uit;
        return;
      }
      uit.push(q);
    });
  });
  if (gesloten && uit.length > 1) {
    const a = uit[0];
    const z = uit[uit.length - 1];
    if (Math.hypot(a.x - z.x, a.y - z.y) < 1e-6) {
      if (z.in) a.in = z.in;
      uit.pop();
    }
  }
  return { gesloten, punten: uit };
}

/** Telt vormen en punten zoals Vexel dat doet. */
function telVormen(vormen) {
  const t = { n: 0, p: 0, subpaden: 0 };
  const loop = (v) => {
    t.n += 1;
    if (v.soort === 'groep') v.kinderen.forEach(loop);
    if (v.soort === 'pad') {
      t.subpaden = Math.max(t.subpaden, v.subpaden.length);
      for (const sp of v.subpaden) t.p += sp.punten.length;
    }
  };
  vormen.forEach(loop);
  return t;
}

/** Verdeelt subpaden over paden van hooguit `max` subpaden (Vexel kent een grens per pad). */
function inStukken(subpaden, max = 1000) {
  const stukken = [];
  for (let i = 0; i < subpaden.length; i += max) stukken.push(subpaden.slice(i, i + max));
  return stukken;
}

/** Het kader van subpaden, inclusief de bolling van de bezierkrommen. */
function kaderVan(subpaden) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const neem = (x, y) => {
    if (x < x0) x0 = x;
    if (y < y0) y0 = y;
    if (x > x1) x1 = x;
    if (y > y1) y1 = y;
  };
  for (const sp of subpaden) {
    const pt = sp.punten;
    if (!pt.length) continue;
    const eind = sp.gesloten ? pt.length : pt.length - 1;
    neem(pt[0].x, pt[0].y);
    for (let i = 1; i <= eind; i++) {
      const a = pt[i - 1];
      const b = pt[i % pt.length];
      const c1 = a.uit || a;
      const c2 = b.in || b;
      for (let s = 1; s <= 8; s++) {
        const t = s / 8;
        const u = 1 - t;
        neem(u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
          u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y);
      }
    }
  }
  if (!Number.isFinite(x0)) return null;
  return { x: x0, y: y0, b: x1 - x0, h: y1 - y0 };
}

/** Het kader van een lijst vormen (paden, ellipsen, rechthoeken, groepen; tekst ruw geschat). */
function kaderVanVormen(vormen) {
  const k = [];
  const loop = (v) => {
    if (v.soort === 'groep') v.kinderen.forEach(loop);
    else if (v.soort === 'pad') k.push(kaderVan(v.subpaden));
    else if (v.soort === 'rechthoek') k.push({ x: v.x, y: v.y, b: v.b, h: v.h });
    else if (v.soort === 'ellips') k.push({ x: v.cx - v.rx, y: v.cy - v.ry, b: 2 * v.rx, h: 2 * v.ry });
    else if (v.soort === 'tekst') k.push({ x: v.x - v.grootte, y: v.y - v.grootte, b: 2 * v.grootte, h: 1.3 * v.grootte });
  };
  vormen.forEach(loop);
  return verenigKaders(k);
}

function verenigKaders(lijst) {
  const k = lijst.filter((q) => q && Number.isFinite(q.x));
  if (!k.length) return null;
  const x = Math.min(...k.map((q) => q.x));
  const y = Math.min(...k.map((q) => q.y));
  return { x, y, b: Math.max(...k.map((q) => q.x + q.b)) - x, h: Math.max(...k.map((q) => q.y + q.h)) - y };
}

/** Het omsluitende kader van een selectie, of null. */
function selectieKader(items) {
  return verenigKaders((items || []).map((o) => o.kader).filter((q) => q && q.b >= 0 && q.h >= 0));
}

// ---- tekst meten --------------------------------------------------------------

let meetDoek = null;
/** Breedte van een regel tekst in pt bij een gegeven grootte en gewicht (geschat met het venster-lettertype). */
function tekstBreedte(regel, grootte, gewicht = 400, letterafstand = 0) {
  if (!meetDoek) meetDoek = document.createElement('canvas').getContext('2d');
  meetDoek.font = `${gewicht} 100px Inter, system-ui, -apple-system, sans-serif`;
  const b = meetDoek.measureText(regel).width / 100;
  return (b + ([...regel].length * letterafstand) / 1000) * grootte;
}

// ---- tekenen op een canvas (dezelfde vormen als in Vexel) ------------------

function padVan(v) {
  const p = new Path2D();
  if (v.soort === 'rechthoek') p.rect(v.x, v.y, v.b, v.h);
  else if (v.soort === 'ellips') p.ellipse(v.cx, v.cy, v.rx, v.ry, 0, 0, Math.PI * 2);
  else if (v.soort === 'pad') {
    for (const sp of v.subpaden) {
      const pt = sp.punten;
      if (!pt.length) continue;
      p.moveTo(pt[0].x, pt[0].y);
      const eind = sp.gesloten ? pt.length : pt.length - 1;
      for (let i = 1; i <= eind; i++) {
        const a = pt[i - 1];
        const b = pt[i % pt.length];
        const c1 = a.uit || a;
        const c2 = b.in || b;
        p.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, b.x, b.y);
      }
      if (sp.gesloten) p.closePath();
    }
  }
  return p;
}

function tekenVormen(g, vormen, minLijn = 0) {
  for (const v of vormen) {
    if (v.zichtbaar === false) continue;
    if (v.soort === 'groep') {
      tekenVormen(g, v.kinderen, minLijn);
      continue;
    }
    g.globalAlpha = v.dekking === undefined ? 1 : v.dekking;
    if (v.soort === 'tekst') {
      const grootte = v.grootte || 12;
      g.font = `${v.gewicht || 400} ${grootte}px Inter, system-ui, -apple-system, sans-serif`;
      g.textAlign = { midden: 'center', rechts: 'right' }[v.uitlijning] || 'left';
      g.textBaseline = 'alphabetic';
      if ('letterSpacing' in g) g.letterSpacing = `${((v.letterafstand || 0) / 1000) * grootte}px`;
      g.fillStyle = kleurCss(v.vulling) || '#000000';
      g.save();
      if (v.draai) {
        g.translate(v.x, v.y);
        g.rotate(graden(v.draai));
        g.translate(-v.x, -v.y);
      }
      String(v.inhoud).split('\n').forEach((regel, i) => g.fillText(regel, v.x, v.y + i * (v.regelafstand || grootte * 1.2)));
      g.restore();
      if ('letterSpacing' in g) g.letterSpacing = '0px';
      continue;
    }
    const pad = padVan(v);
    const vulling = kleurCss(v.vulling);
    const lijn = kleurCss(v.lijn);
    if (vulling) {
      g.fillStyle = vulling;
      g.fill(pad, v.vulregel === 'evenodd' ? 'evenodd' : 'nonzero');
    }
    if (lijn && v.lijndikte > 0) {
      g.strokeStyle = lijn;
      g.lineWidth = Math.max(v.lijndikte, minLijn);
      g.lineCap = v.lijneinde || 'butt';
      g.lineJoin = v.lijnhoek || 'miter';
      g.setLineDash(v.streep || []);
      g.stroke(pad);
      g.setLineDash([]);
    }
  }
  g.globalAlpha = 1;
}

/** Een canvas met de juiste resolutie voor scherpe lijnen. */
function maakDoek(breedte, hoogte) {
  const doek = maak('canvas', {
    'aria-hidden': 'true',
    stijl: { width: `${breedte}px`, height: `${hoogte}px`, display: 'block', borderRadius: '8px', flex: 'none' },
  });
  const schaal = Math.max(1, Math.min(3, devicePixelRatio || 1));
  doek.width = Math.round(breedte * schaal);
  doek.height = Math.round(hoogte * schaal);
  doek.maat = { b: breedte, h: hoogte, schaal };
  return doek;
}

/**
 * Tekent vormen geschaald in het canvas.
 * kader: het deel van de tekening dat in beeld moet (pt).
 * vel: optioneel het tekengebied, als wit vel met schaduw.
 * onder/boven: extra tekenfuncties (g, f) voor en na de vormen, in pt-coördinaten.
 */
function tekenVoorbeeld(doek, { kader, vormen, vel = null, marge = 16, ondergrond = null, minLijn = 0, onder = null, boven = null, knip = false }) {
  const { b, h, schaal } = doek.maat;
  const g = doek.getContext('2d');
  g.setTransform(schaal, 0, 0, schaal, 0, 0);
  g.clearRect(0, 0, b, h);
  g.fillStyle = ondergrond || css('--bg-2', '#24262c');
  g.fillRect(0, 0, b, h);
  if (!kader || !(kader.b > 0) || !(kader.h > 0)) return null;
  const f = Math.min((b - 2 * marge) / kader.b, (h - 2 * marge) / kader.h);
  const ox = (b - kader.b * f) / 2 - kader.x * f;
  const oy = (h - kader.h * f) / 2 - kader.y * f;
  g.save();
  g.setTransform(schaal * f, 0, 0, schaal * f, schaal * ox, schaal * oy);
  if (vel) {
    g.save();
    g.shadowColor = 'rgba(0, 0, 0, 0.35)';
    g.shadowBlur = 14 * schaal;
    g.shadowOffsetY = 3 * schaal;
    g.fillStyle = '#ffffff';
    g.fillRect(vel.x, vel.y, vel.b, vel.h);
    g.restore();
    if (knip) {
      g.beginPath();
      g.rect(vel.x, vel.y, vel.b, vel.h);
      g.clip();
    }
  }
  if (onder) onder(g, f);
  tekenVormen(g, vormen, minLijn / f);
  if (boven) boven(g, f);
  g.restore();
  return { f, ox, oy };
}

// ---- het venster ------------------------------------------------------------

const STIJL = `
  .venster { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 16px; align-items: start; }
  .venster .links { display: grid; gap: 8px; }
  .venster .rechts { display: grid; gap: 0; min-width: 0; }
  .venster .rij { margin: 0 0 7px; min-height: 26px; }
  .venster .label { min-width: 92px; }
  .venster .kop { margin: 6px 0 8px; font-size: 10.5px; letter-spacing: 0.06em; text-transform: uppercase;
    color: var(--tekst-zacht); opacity: 0.75; }
  .venster .kop:first-child { margin-top: 0; }
  .venster input[type=range] { flex: 1 1 0; width: 0; min-width: 0; margin: 0; }
  .venster .rechts > * { min-width: 0; }
  .venster .rij > .veld { min-width: 0; }
  .venster .rij > select.veld, .venster .rij > textarea.veld, .venster .rij > input[type=text].veld { flex: 1 1 0; width: 0; }
  .venster output { min-width: 40px; text-align: right; font-variant-numeric: tabular-nums; }
  .venster .eenheid { min-width: 22px; }
  .venster .veld.kort { width: 64px; flex: none; }
  .venster .tussen { color: var(--tekst-zacht); }
  .stalen { display: flex; gap: 6px; flex: 1; align-items: center; }
  .stalen input[type=color] { width: 26px; height: 26px; padding: 0; border: 1px solid var(--lijn);
    border-radius: 6px; background: none; cursor: pointer; flex: none; }
  .stalen input[type=color]::-webkit-color-swatch-wrapper { padding: 2px; }
  .stalen input[type=color]::-webkit-color-swatch { border: none; border-radius: 4px; }
  .samenvatting { margin: 0; min-height: 17px; }
  .samenvatting.fout { color: var(--rood, #ff6b6b); }
  .onderbalk { display: flex; align-items: center; gap: 8px; margin-top: 12px; }
  .onderbalk .samenvatting { flex: 1; }
  .variant { display: flex; gap: 6px; align-items: center; flex: 1; }
  .variant .veld { width: 74px; flex: none; }
  .vink { display: flex; align-items: center; gap: 6px; color: var(--tekst); }
  .soorten { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
  .soorten button { min-width: 0; height: 46px; padding: 3px; border: 1px solid var(--lijn); border-radius: 7px;
    background: var(--bg-2); cursor: pointer; display: grid; place-items: center; }
  .soorten button[aria-pressed=true] { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent) inset; }
  .soorten canvas { pointer-events: none; }
`;

/** Een rij met een label links en de velden rechts. */
function rij(labelTekst, ...inhoud) {
  const velden = inhoud.filter((el) => el && ['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(el.tagName));
  const tag = velden.length === 1 ? 'label' : 'div';
  return maak(tag, { klasse: 'rij' }, maak('span', { klasse: 'label', tekst: labelTekst }), ...inhoud);
}

function getalVeld(waarde, min, max, stap, kort = false) {
  return maak('input', { klasse: kort ? 'veld kort' : 'veld', type: 'number', value: waarde, min, max, step: stap, inputmode: 'decimal' });
}

function eenheid(tekst) {
  return maak('span', { klasse: 'uitleg eenheid', tekst });
}

function keuzeVeld(opties, waarde) {
  const veld = maak('select', { klasse: 'veld' }, ...opties.map(([w, t]) => maak('option', { value: w, tekst: t })));
  veld.value = opties.some(([w]) => w === waarde) ? waarde : opties[0][0];
  return veld;
}

/** Een schuif met de waarde ernaast; `opmaak` maakt van het getal een tekst. */
function schuif(waarde, min, max, stap, opmaak = (n) => getal(n)) {
  const invoer = maak('input', { type: 'range', min, max, step: stap, value: waarde });
  const uitkomst = maak('output', { klasse: 'uitleg' });
  const toon = () => {
    uitkomst.textContent = opmaak(Number(invoer.value));
  };
  invoer.addEventListener('input', toon);
  invoer.addEventListener('change', toon);
  toon();
  return { invoer, uitkomst, delen: [invoer, uitkomst], zet: (w) => { invoer.value = String(w); toon(); } };
}

function vinkje(tekst, aan) {
  const invoer = maak('input', { type: 'checkbox' });
  invoer.checked = !!aan;
  return { invoer, blok: maak('label', { klasse: 'vink' }, invoer, maak('span', { tekst })) };
}

function kleurVak(waarde, titel) {
  return maak('input', { type: 'color', value: geldigHex(waarde) ? waarde : '#888888', title: titel });
}

/**
 * Een rij knoppen met een klein plaatje per soort. `tekenIcoon(g, sleutel, b, h)` tekent het plaatje.
 * Geeft { blok, waarde(), zet(w) }.
 */
function soortKiezer(soorten, waarde, tekenIcoon, bijWijziging, kolommen = 4) {
  const blok = maak('div', { klasse: 'soorten', role: 'group', stijl: { gridTemplateColumns: `repeat(${kolommen}, minmax(0, 1fr))` } });
  let gekozen = soorten.some(([s]) => s === waarde) ? waarde : soorten[0][0];
  const knoppen = soorten.map(([sleutel, titel]) => {
    const doek = maakDoek(40, 32);
    const knop = maak('button', { type: 'button', title: titel, 'aria-label': titel, 'aria-pressed': String(sleutel === gekozen) }, doek);
    knop.addEventListener('click', () => {
      gekozen = sleutel;
      knoppen.forEach((k) => k.knop.setAttribute('aria-pressed', String(k.sleutel === gekozen)));
      bijWijziging();
    });
    blok.append(knop);
    return { knop, doek, sleutel };
  });
  const tekenAlle = () => {
    for (const { doek, sleutel } of knoppen) {
      const g = doek.getContext('2d');
      const s = doek.maat.schaal;
      g.setTransform(s, 0, 0, s, 0, 0);
      g.clearRect(0, 0, 40, 32);
      tekenIcoon(g, sleutel, 40, 32);
    }
  };
  tekenAlle();
  return { blok, waarde: () => gekozen, tekenAlle };
}

/** Variant-veld met een knop die een nieuw zaadje kiest. */
function variantKiezer(zaad, knopTekst, bijWijziging) {
  const veld = maak('input', { klasse: 'veld', type: 'number', min: 1, max: 99999, step: 1, value: zaad, title: 'Variant (zaadje)' });
  const knop = maak('button', { klasse: 'knop', type: 'button', tekst: knopTekst });
  knop.addEventListener('click', () => {
    veld.value = String(nieuwZaad());
    bijWijziging();
  });
  return { veld, knop, blok: maak('div', { klasse: 'variant' }, veld, knop), waarde: () => Math.round(begrens(leesGetal(veld, 1), 1, 99999)) };
}

/**
 * Bouwt het standaardvenster: links het voorbeeld (en wat eronder hoort), rechts de velden,
 * onderaan de samenvatting en de knoppen.
 */
function bouwVenster({ links, rechts, maakTekst }) {
  document.head.append(maak('style', { tekst: STIJL }));
  const samenvatting = maak('p', { klasse: 'uitleg samenvatting', 'aria-live': 'polite' });
  const maakKnop = maak('button', { klasse: 'knop primair', type: 'submit', tekst: maakTekst });
  const annuleer = maak('button', { klasse: 'knop', type: 'button', tekst: 'Annuleren', bijClick: () => vexel.sluit() });
  const formulier = maak('form', { novalidate: '' },
    maak('div', { klasse: 'venster' },
      maak('div', { klasse: 'links' }, ...links),
      maak('div', { klasse: 'rechts' }, ...rechts)),
    maak('div', { klasse: 'onderbalk' }, samenvatting, annuleer, maakKnop));
  document.body.append(formulier);
  return { formulier, samenvatting, maakKnop };
}

/** Roept `teken` hooguit één keer per beeldje aan. */
function planner(teken) {
  let gepland = false;
  return () => {
    if (gepland) return;
    gepland = true;
    requestAnimationFrame(() => {
      gepland = false;
      teken();
    });
  };
}

/** Zet de samenvatting en schakelt de maakknop, met een duidelijke reden als het niet kan. */
function toonStatus(venster, doc, tekst, fout) {
  const { samenvatting, maakKnop } = venster;
  const reden = doc.alleenLezen ? 'Dit document is alleen-lezen: maak een kopie om hierin te tekenen.' : fout;
  samenvatting.textContent = reden || tekst;
  samenvatting.classList.toggle('fout', !!reden);
  maakKnop.disabled = !!reden;
}

/** Maakt de vormen in Vexel, bewaart de instellingen en sluit het venster. */
async function maakInVexel(venster, vormen, { instellingen, sleutel = 'instellingen', melding, opties }) {
  const t = telVormen(vormen);
  if (t.n > 5000 || t.p > 50000) {
    vexel.melding(`Dat is te veel in één keer (${getal(t.n, 0)} vormen, ${getal(t.p, 0)} punten). Kies minder of grotere elementen.`, 'let');
    return;
  }
  venster.maakKnop.disabled = true;
  try {
    await vexel.maak(vormen, opties);
    await vexel.bewaar(sleutel, instellingen);
    vexel.melding(melding, 'ok');
    vexel.sluit();
  } catch (fout) {
    venster.maakKnop.disabled = false;
    vexel.melding(fout && fout.message ? fout.message : 'Dat lukte niet. Probeer het nog eens.', 'fout');
  }
}

/** Leest de selectie zonder te struikelen als het recht ontbreekt of er iets misgaat. */
async function leesSelectie() {
  try {
    return (await vexel.selectie()) || [];
  } catch (fout) {
    return [];
  }
}

// ---- bogen ----------------------------------------------------------------------

/** Punten met handvatten langs een cirkelboog van hoek a0 naar a1 (radialen, y omlaag). */
function boogPunten(cx, cy, r, a0, a1) {
  const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 4)));
  const d = (a1 - a0) / n;
  const k = (4 / 3) * Math.tan(d / 4) * r;
  const punten = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + d * i;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    const tx = -Math.sin(a);
    const ty = Math.cos(a);
    const p = { x, y };
    if (i > 0) p.in = { x: x - tx * k, y: y - ty * k };
    if (i < n) p.uit = { x: x + tx * k, y: y + ty * k };
    punten.push(p);
  }
  return punten;
}

/** Voegt rijen punten samen tot één gesloten subpad; gelijke eind- en beginpunten worden één punt. */
function plak(...rijen) {
  const uit = [];
  for (const rij of rijen) {
    for (const [i, p] of rij.entries()) {
      const vorige = uit[uit.length - 1];
      if (i === 0 && vorige && Math.hypot(vorige.x - p.x, vorige.y - p.y) < 1e-6) {
        if (p.uit) vorige.uit = p.uit;
        continue;
      }
      uit.push({ ...p });
    }
  }
  const a = uit[0];
  const z = uit[uit.length - 1];
  if (uit.length > 1 && Math.hypot(a.x - z.x, a.y - z.y) < 1e-6) {
    if (z.in) a.in = z.in;
    uit.pop();
  }
  return { gesloten: true, punten: uit };
}

// ---- instellingen ------------------------------------------------------------

const SOORTEN = [
  ['gevouwen', 'Gevouwen lint met omgevouwen uiteinden'],
  ['boog', 'Gebogen lint (boog)'],
  ['hoek', 'Hoeklint, schuin over een hoek'],
  ['vaandel', 'Vaandel aan een stok'],
  ['label', 'Label met gaatje'],
];

const STANDAARD = {
  soort: 'gevouwen', breedte: 120, hoogte: 18,
  maten: { gevouwen: [120, 18], boog: [120, 18], hoek: [120, 14], vaandel: [60, 90], label: [70, 34] }, uiteinde: 'zwaluw', kromming: 35,
  hoek: 'rb', afstand: 18, plaats: 'tekengebied', omslag: true,
  tekst: vexel.t('FEESTELIJKE OPENING'), tekstgrootte: 100, kleur: '#d6283b', tekstKleur: '#ffffff', gewicht: 800,
};

const PALET = [
  ['#d6283b', 'Rood'], ['#1f5fd1', 'Blauw'], ['#1d8a5b', 'Groen'], ['#e0a526', 'Goud'], ['#7a3bd0', 'Paars'], ['#222428', 'Zwart'],
];

/** Tekstkleur die goed leesbaar is op de lintkleur. */
const leesbaar = (hex) => (helderheid(hex) > 0.62 ? '#1d1d1f' : '#ffffff');

// ---- de vormen -------------------------------------------------------------------

/**
 * Het uiteinde en de vouw aan één kant, in een eigen assenstelsel: `oorsprong` is het midden van
 * het eind van de band, `t` wijst naar buiten langs de band, `n` naar onder (de kant van de vouw).
 */
function uiteinde(oorsprong, t, n, H, w) {
  const d = H * 0.32; // zo ver zakt het uiteinde naar achteren
  const e = H * 0.8; // zichtbare lengte voorbij de band
  const f = d; // breedte van de vouw (45 graden)
  const inkeping = H * 0.38;
  const p = (s, o) => ({ x: oorsprong.x + t.x * s + n.x * o, y: oorsprong.y + t.y * s + n.y * o });
  const punten = [p(-f, -H / 2 + d), p(e, -H / 2 + d)];
  if (w.uiteinde === 'zwaluw') punten.push(p(e - inkeping, d));
  if (w.uiteinde === 'punt') punten.push(p(e + inkeping, d));
  punten.push(p(e, H / 2 + d), p(-f, H / 2 + d));
  return {
    staart: { gesloten: true, punten },
    vouw: { gesloten: true, punten: [p(-f, H / 2), p(0, H / 2), p(-f, H / 2 + d)] },
  };
}

/** Hoe ver een uiteinde voorbij de band steekt. */
const uitsteek = (H, w) => H * 0.8 + (w.uiteinde === 'punt' ? H * 0.38 : 0);

/** Tekst die past: grootte begrensd door de hoogte en de beschikbare lengte. */
function pasTekst(w, regel, lengte, H) {
  const basis = H * 0.5 * (w.tekstgrootte / 100);
  const breed = tekstBreedte(regel, 100, w.gewicht, 40) / 100;
  return Math.max(1, Math.min(basis, (lengte * 0.86) / Math.max(0.01, breed)));
}

function tekstVorm(w, inhoud, x, y, grootte, cmyk, extra = {}) {
  return {
    soort: 'tekst', naam: vexel.t('Tekst'), x, y, inhoud, grootte, gewicht: w.gewicht, letterafstand: 40,
    uitlijning: 'midden', vulling: kleurVoor(w.tekstKleur, cmyk), lijn: null, ...extra,
  };
}

/** Recht of gebogen lint met omgevouwen uiteinden, gecentreerd op (cx, cy). */
function lintVormen(w, cx, cy, cmyk) {
  const H = vexel.mm(w.hoogte);
  const totaal = vexel.mm(w.breedte);
  const Wb = Math.max(H * 1.2, totaal - 2 * uitsteek(H, w));
  const kleur = kleurVoor(w.kleur, cmyk);
  const staartKleur = kleurVoor(donkerder(w.kleur, 0.24), cmyk);
  const vouwKleur = kleurVoor(donkerder(w.kleur, 0.5), cmyk);
  const regel = w.tekst.split('\n').map((r) => r.trim()).filter(Boolean).join(' ');
  let band;
  let einden;
  let tekst = null;
  if (w.soort === 'boog' && w.kromming > 0) {
    const phi = graden(w.kromming * 0.6); // halve openingshoek
    const R = Wb / 2 / Math.sin(phi);
    const C = { x: cx, y: cy - H * 0.1 + R - (R - R * Math.cos(phi)) / 2 };
    const a0 = -Math.PI / 2 - phi;
    const a1 = -Math.PI / 2 + phi;
    band = plak(boogPunten(C.x, C.y, R + H / 2, a0, a1), boogPunten(C.x, C.y, R - H / 2, a1, a0));
    const eind = (a, teken) => ({
      o: { x: C.x + Math.cos(a) * R, y: C.y + Math.sin(a) * R },
      t: { x: -Math.sin(a) * teken, y: Math.cos(a) * teken },
      n: { x: -Math.cos(a), y: -Math.sin(a) },
    });
    einden = [eind(a0, -1), eind(a1, 1)];
    if (regel) {
      const grootte = pasTekst(w, regel, Wb * (phi / Math.sin(phi)), H);
      const rb = R - grootte * 0.36; // basislijn iets onder het midden van de band
      const tekens = [...regel];
      const maten = tekens.map((t) => tekstBreedte(t, grootte, w.gewicht) + (40 / 1000) * grootte);
      const som = maten.reduce((s, b) => s + b, 0);
      let pos = -som / 2;
      const letters = [];
      tekens.forEach((t, i) => {
        const midden = pos + maten[i] / 2;
        pos += maten[i];
        if (t === ' ') return;
        const a = -Math.PI / 2 + midden / R;
        letters.push(tekstVorm(w, t, C.x + Math.cos(a) * rb, C.y + Math.sin(a) * rb, grootte, cmyk,
          { naam: t, letterafstand: 0, draai: Math.round(((a + Math.PI / 2) * 180) / Math.PI * 100) / 100 }));
      });
      if (letters.length) tekst = { soort: 'groep', naam: `${vexel.t('Tekst')} · ${regel.slice(0, 40)}`, kinderen: letters };
    }
  } else {
    band = { gesloten: true, punten: [
      { x: cx - Wb / 2, y: cy - H / 2 }, { x: cx + Wb / 2, y: cy - H / 2 },
      { x: cx + Wb / 2, y: cy + H / 2 }, { x: cx - Wb / 2, y: cy + H / 2 },
    ] };
    einden = [
      { o: { x: cx - Wb / 2, y: cy }, t: { x: -1, y: 0 }, n: { x: 0, y: 1 } },
      { o: { x: cx + Wb / 2, y: cy }, t: { x: 1, y: 0 }, n: { x: 0, y: 1 } },
    ];
    if (regel) {
      const grootte = pasTekst(w, regel, Wb, H);
      tekst = tekstVorm(w, regel, cx, cy + grootte * 0.36, grootte, cmyk);
    }
  }
  const delen = einden.map((e) => uiteinde(e.o, e.t, e.n, H, w));
  const kinderen = [
    { soort: 'pad', naam: vexel.t('Uiteinde links'), subpaden: rond([delen[0].staart]), vulling: staartKleur, lijn: null },
    { soort: 'pad', naam: vexel.t('Uiteinde rechts'), subpaden: rond([delen[1].staart]), vulling: staartKleur, lijn: null },
    { soort: 'pad', naam: vexel.t('Vouw links'), subpaden: rond([delen[0].vouw]), vulling: vouwKleur, lijn: null },
    { soort: 'pad', naam: vexel.t('Vouw rechts'), subpaden: rond([delen[1].vouw]), vulling: vouwKleur, lijn: null },
    { soort: 'pad', naam: vexel.t('Band'), subpaden: rond([band]), vulling: kleur, lijn: null },
  ];
  if (tekst) kinderen.push(tekst);
  return kinderen;
}

/** Hoeklint over de hoek van een kader; in de basisstand rechtsboven, daarna gespiegeld. */
function hoekVormen(w, kader, cmyk) {
  const H = vexel.mm(w.hoogte);
  const a = vexel.mm(w.afstand);
  const Hs = H * Math.SQRT2;
  const t = w.omslag ? Math.min(H * 0.45, vexel.mm(4)) : 0;
  // assenstelsel: hoekpunt in (0, 0), x naar links langs de bovenrand, y omlaag langs de zijrand
  const spiegelX = w.hoek === 'lb' || w.hoek === 'lo';
  const spiegelY = w.hoek === 'ro' || w.hoek === 'lo';
  const hx = spiegelX ? kader.x : kader.x + kader.b;
  const hy = spiegelY ? kader.y + kader.h : kader.y;
  const zet = (p) => ({ x: hx + (spiegelX ? p.x : -p.x), y: hy + (spiegelY ? -p.y : p.y) });
  const sp = (pts) => ({ gesloten: true, punten: pts.map(zet) });
  // de band snijdt de bovenrand tussen a en a + Hs, de zijrand ook
  const band = sp([{ x: a + Hs, y: 0 }, { x: a, y: 0 }, { x: 0, y: a }, { x: 0, y: a + Hs }]);
  const kinderen = [];
  if (t > 0) {
    // de omslag: het lint gaat over de rand naar achteren
    const boven = sp([{ x: a + Hs, y: 0 }, { x: a + Hs + t, y: -t }, { x: a + t, y: -t }, { x: a, y: 0 }]);
    const zij = sp([{ x: 0, y: a }, { x: -t, y: a + t }, { x: -t, y: a + Hs + t }, { x: 0, y: a + Hs }]);
    const omslagKleur = kleurVoor(donkerder(w.kleur, 0.45), cmyk);
    kinderen.push({ soort: 'pad', naam: vexel.t('Omslag boven'), subpaden: rond([boven]), vulling: omslagKleur, lijn: null });
    kinderen.push({ soort: 'pad', naam: vexel.t('Omslag zijkant'), subpaden: rond([zij]), vulling: omslagKleur, lijn: null });
  }
  kinderen.push({ soort: 'pad', naam: vexel.t('Band'), subpaden: rond([band]), vulling: kleurVoor(w.kleur, cmyk), lijn: null });
  const regel = w.tekst.split('\n').map((r) => r.trim()).filter(Boolean).join(' ');
  if (regel) {
    const lengte = Math.SQRT2 * (a + Hs / 2);
    const grootte = pasTekst(w, regel, lengte * 0.92, H);
    const m = zet({ x: (a + Hs / 2) / 2, y: (a + Hs / 2) / 2 });
    const draai = (spiegelX !== spiegelY ? -45 : 45);
    // basislijn iets onder de middenlijn van de band, loodrecht op de leesrichting
    const r = graden(draai);
    const dx = -Math.sin(r) * grootte * 0.36;
    const dy = Math.cos(r) * grootte * 0.36;
    kinderen.push(tekstVorm(w, regel, m.x + dx, m.y + dy, grootte, cmyk, { draai }));
  }
  return kinderen;
}

/** Een vaandel dat aan een stok hangt, bovenkant gecentreerd op (cx, y0). */
function vaandelVormen(w, cx, cy, cmyk) {
  const breedte = vexel.mm(w.breedte);
  const hoogte = vexel.mm(w.hoogte);
  const y0 = cy - hoogte / 2;
  const x0 = cx - breedte / 2;
  const x1 = cx + breedte / 2;
  const y1 = y0 + hoogte;
  const inkeping = breedte * 0.32;
  const stokH = Math.max(vexel.mm(1.5), breedte * 0.06);
  const lap = [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }];
  if (w.uiteinde === 'zwaluw') lap.push({ x: cx, y: y1 - inkeping });
  if (w.uiteinde === 'punt') lap.push({ x: cx, y: y1 + inkeping * 0.8 });
  lap.push({ x: x0, y: y1 });
  const stok = { soort: 'pad', naam: vexel.t('Stok'), subpaden: rond([plak(
    boogPunten(x0 - stokH * 1.6, y0, stokH / 2, Math.PI / 2, Math.PI * 1.5),
    boogPunten(x1 + stokH * 1.6, y0, stokH / 2, -Math.PI / 2, Math.PI / 2),
  )]), vulling: kleurVoor(donkerder(w.kleur, 0.55), cmyk), lijn: null };
  const knoppen = { soort: 'pad', naam: vexel.t('Knoppen'), subpaden: rond([
    cirkelSubpad(x0 - stokH * 1.6, y0, stokH * 0.85), cirkelSubpad(x1 + stokH * 1.6, y0, stokH * 0.85),
  ]), vulling: kleurVoor(donkerder(w.kleur, 0.55), cmyk), lijn: null };
  const koord = { soort: 'pad', naam: vexel.t('Koord'), subpaden: rond([{ gesloten: false, punten: [
    { x: x0 - stokH * 0.4, y: y0 }, { x: cx, y: y0 - breedte * 0.36 }, { x: x1 + stokH * 0.4, y: y0 },
  ] }]), vulling: null, lijn: kleurVoor(donkerder(w.kleur, 0.55), cmyk), lijndikte: Math.max(0.5, stokH * 0.22), lijnhoek: 'round', lijneinde: 'round' };
  const omslag = { soort: 'rechthoek', naam: vexel.t('Omslag'), x: x0, y: y0 + stokH / 2, b: breedte, h: stokH * 0.9,
    vulling: kleurVoor(donkerder(w.kleur, 0.26), cmyk), lijn: null };
  const kinderen = [koord, { soort: 'pad', naam: vexel.t('Doek'), subpaden: rond([{ gesloten: true, punten: lap }]), vulling: kleurVoor(w.kleur, cmyk), lijn: null },
    omslag, stok, knoppen];
  const regels = w.tekst.split('\n').map((r) => r.trim()).filter(Boolean).slice(0, 4);
  if (regels.length) {
    const vrij = hoogte - inkeping - stokH * 2;
    const grootte = Math.min(...regels.map((r) => pasTekst(w, r, breedte * 0.95, breedte * 0.8)), (vrij / regels.length) * 0.75);
    const regelafstand = grootte * 1.15;
    const midden = y0 + stokH * 1.4 + vrij * 0.42;
    kinderen.push(tekstVorm(w, regels.join('\n'), cx, midden - ((regels.length - 1) * regelafstand) / 2 + grootte * 0.36, grootte, cmyk,
      { regelafstand }));
  }
  return kinderen;
}

/** Label met een punt aan de linkerkant en een gaatje, gecentreerd op (cx, cy). */
function labelVormen(w, cx, cy, cmyk) {
  const B = vexel.mm(w.breedte);
  const H = Math.min(vexel.mm(w.hoogte), B * 0.9);
  const x0 = cx - B / 2;
  const x1 = cx + B / 2;
  const y0 = cy - H / 2;
  const y1 = cy + H / 2;
  const punt = H * 0.42;
  const r = Math.min(H * 0.12, vexel.mm(6));
  const hr = H * 0.1; // straal van het gaatje
  const hx = x0 + punt * 0.95;
  const k = r * BOOG;
  const vorm = { gesloten: true, punten: [
    { x: x0, y: cy }, { x: x0 + punt, y: y0 },
    { x: x1 - r, y: y0, uit: { x: x1 - r + k, y: y0 } }, { x: x1, y: y0 + r, in: { x: x1, y: y0 + r - k } },
    { x: x1, y: y1 - r, uit: { x: x1, y: y1 - r + k } }, { x: x1 - r, y: y1, in: { x: x1 - r + k, y: y1 } },
    { x: x0 + punt, y: y1 },
  ] };
  const gat = cirkelSubpad(hx, cy, hr, hr, true);
  const kinderen = [
    { soort: 'pad', naam: vexel.t('Label'), subpaden: rond([vorm, gat]), vulregel: 'evenodd', vulling: kleurVoor(w.kleur, cmyk), lijn: null },
    { soort: 'pad', naam: vexel.t('Versterking'), subpaden: rond([cirkelSubpad(hx, cy, hr * 1.75), cirkelSubpad(hx, cy, hr, hr, true)]), vulregel: 'evenodd',
      vulling: kleurVoor(donkerder(w.kleur, 0.3), cmyk), lijn: null },
    { soort: 'pad', naam: vexel.t('Touwtje'), subpaden: rond([{ gesloten: false, punten: [
      { x: hx, y: cy, uit: { x: hx - H * 0.5, y: cy - H * 0.15 } },
      { x: x0 - H * 0.55, y: y0 - H * 0.35, in: { x: x0 - H * 0.1, y: y0 + H * 0.25 } },
    ] }]), vulling: null, lijn: kleurVoor(donkerder(w.kleur, 0.55), cmyk), lijndikte: Math.max(0.5, H * 0.025), lijneinde: 'round' },
  ];
  const regels = w.tekst.split('\n').map((q) => q.trim()).filter(Boolean).slice(0, 3);
  if (regels.length) {
    const vakB = x1 - (hx + hr * 2.2) - r;
    const tx = hx + hr * 2.2 + vakB / 2;
    const grootte = Math.min(...regels.map((q) => pasTekst(w, q, vakB, H * 0.85)), (H * 0.62) / regels.length);
    const regelafstand = grootte * 1.15;
    kinderen.push(tekstVorm(w, regels.join('\n'), tx, cy - ((regels.length - 1) * regelafstand) / 2 + grootte * 0.36, grootte, cmyk, { regelafstand }));
  }
  return kinderen;
}

function bouwVormen(w, doc, selKader, cmyk) {
  const cx = doc.tekengebied.b / 2;
  const cy = doc.tekengebied.h / 2;
  let kinderen;
  if (w.soort === 'hoek') {
    const kader = w.plaats === 'selectie' && selKader ? selKader : { x: 0, y: 0, b: doc.tekengebied.b, h: doc.tekengebied.h };
    kinderen = hoekVormen(w, kader, cmyk);
  } else if (w.soort === 'vaandel') kinderen = vaandelVormen(w, cx, cy, cmyk);
  else if (w.soort === 'label') kinderen = labelVormen(w, cx, cy, cmyk);
  else kinderen = lintVormen(w, cx, cy, cmyk);
  const kort = w.tekst.split('\n').map((r) => r.trim()).filter(Boolean).join(' ').slice(0, 40);
  const naam = vexel.t({ gevouwen: 'Lint', boog: 'Gebogen lint', hoek: 'Hoeklint', vaandel: 'Vaandel', label: 'Label' }[w.soort]);
  return [{ soort: 'groep', naam: kort ? `${naam} · ${kort}` : naam, kinderen }];
}

// ---- de plaatjes op de soortknoppen ------------------------------------------------

function tekenSoortIcoon(g, soort, b, h) {
  const w = { ...STANDAARD, soort, tekst: '', kleur: css('--accent', '#5aa2ff'), breedte: { vaandel: 7, label: 11 }[soort] || 12.5,
    hoogte: { vaandel: 10, label: 6 }[soort] || 3.2, afstand: 2.2, hoek: 'rb', omslag: true, kromming: 45 };
  const doc = { tekengebied: { b: vexel.mm(14), h: vexel.mm(11) } };
  const vormen = bouwVormen(w, doc, null, false);
  const k = soort === 'hoek' ? { x: 0, y: 0, b: doc.tekengebied.b, h: doc.tekengebied.h } : kaderVanVormen(vormen);
  const f = Math.min((b - 8) / k.b, (h - 8) / k.h);
  g.save();
  g.translate(b / 2 - (k.x + k.b / 2) * f, h / 2 - (k.y + k.h / 2) * f);
  g.scale(f, f);
  if (soort === 'hoek') {
    g.fillStyle = '#f4f6fa';
    g.fillRect(0, 0, k.b, k.h);
  }
  tekenVormen(g, vormen);
  g.restore();
}

// ---- het venster ------------------------------------------------------------

async function toonVenster() {
  const doc = await vexel.document();
  const cmyk = doc.kleurruimte === 'cmyk';
  const sel = (await leesSelectie()).filter((o) => o.kader && o.kader.b > 0 && o.kader.h > 0);
  const selKader = selectieKader(sel);
  const w0 = { ...STANDAARD, ...((await vexel.haal('instellingen')) || {}) };
  const maten = { ...STANDAARD.maten, ...(w0.maten || {}) };
  if (maten[w0.soort]) [w0.breedte, w0.hoogte] = maten[w0.soort];
  let vorigeSoort = w0.soort;
  if (selKader) w0.plaats = 'selectie';

  const plan = planner(() => teken());
  const doek = maakDoek(260, 230);
  const soort = soortKiezer(SOORTEN, w0.soort, tekenSoortIcoon, plan, 5);
  const breedte = getalVeld(w0.breedte, 10, 2000, 1, true);
  const hoogte = getalVeld(w0.hoogte, 2, 500, 0.5, true);
  const uiteindeVeld = keuzeVeld([['zwaluw', 'Zwaluwstaart (V-inkeping)'], ['punt', 'Punt'], ['recht', 'Recht']], w0.uiteinde);
  const kromming = schuif(w0.kromming, 5, 100, 5, (n) => `${n}%`);
  const hoek = keuzeVeld([['rb', 'Rechtsboven'], ['lb', 'Linksboven'], ['ro', 'Rechtsonder'], ['lo', 'Linksonder']], w0.hoek);
  const afstand = getalVeld(w0.afstand, 0, 500, 1, true);
  const plaats = keuzeVeld([['tekengebied', 'Het tekengebied'], ['selectie', selKader ? 'De selectie' : 'De selectie (niets geselecteerd)']], w0.plaats);
  const omslag = vinkje('omslag over de rand', w0.omslag);
  const tekst = maak('textarea', { klasse: 'veld', rows: 2, maxlength: 120, spellcheck: 'false',
    stijl: { height: '44px', padding: '4px 8px', resize: 'none', lineHeight: '1.3', flex: '1' } });
  tekst.value = w0.tekst;
  const tekstgrootte = schuif(w0.tekstgrootte, 30, 100, 5, (n) => `${n}%`);
  const gewicht = keuzeVeld([['500', 'Normaal'], ['700', 'Vet'], ['800', 'Extra vet']], String(w0.gewicht));
  const kleur = kleurVak(w0.kleur, 'Lintkleur');
  const tekstKleur = kleurVak(w0.tekstKleur, 'Tekstkleur');
  const stalen = PALET.map(([hex, naam]) => maak('button', {
    type: 'button', title: naam, 'aria-label': naam, klasse: 'staal',
    stijl: { width: '18px', height: '18px', borderRadius: '50%', border: '1px solid var(--lijn)', background: hex, cursor: 'pointer', padding: '0' },
    bijClick: () => { kleur.value = hex; tekstKleur.value = leesbaar(hex); plan(); },
  }));

  const rijen = {
    maat: rij('Breedte · hoogte', breedte, maak('span', { klasse: 'tussen', tekst: '·' }), hoogte, eenheid('mm')),
    uiteinde: rij('Uiteinden', uiteindeVeld),
    kromming: rij('Kromming', ...kromming.delen),
    hoek: rij('Hoek', hoek),
    plaats: rij('Over de hoek van', plaats),
    afstand: rij('Afstand tot hoek', afstand, eenheid('mm'), omslag.blok),
  };
  const venster = bouwVenster({
    maakTekst: 'Lint maken',
    links: [doek, soort.blok],
    rechts: [
      maak('div', { klasse: 'kop', tekst: 'Vorm' }),
      rijen.maat, rijen.uiteinde, rijen.kromming, rijen.hoek, rijen.plaats, rijen.afstand,
      maak('div', { klasse: 'kop', tekst: 'Tekst en kleur' }),
      rij('Tekst', tekst),
      rij('Grootte', ...tekstgrootte.delen, gewicht),
      rij('Kleur · tekst', maak('div', { klasse: 'stalen' }, kleur, tekstKleur, ...stalen)),
    ],
  });
  const maatLabel = rijen.maat.querySelector('.label');

  const waarden = () => ({
    soort: soort.waarde(),
    breedte: begrens(leesGetal(breedte, 120), 10, 2000),
    hoogte: begrens(leesGetal(hoogte, 18), 2, 500),
    uiteinde: uiteindeVeld.value,
    kromming: begrens(leesGetal(kromming.invoer, 35), 5, 100),
    hoek: hoek.value,
    afstand: begrens(leesGetal(afstand, 18), 0, 500),
    plaats: plaats.value,
    omslag: omslag.invoer.checked,
    tekst: tekst.value.slice(0, 120),
    tekstgrootte: begrens(leesGetal(tekstgrootte.invoer, 100), 30, 100),
    gewicht: Number(gewicht.value) || 800,
    kleur: kleur.value,
    tekstKleur: tekstKleur.value,
    maten,
  });

  function teken() {
    if (soort.waarde() !== vorigeSoort) {
      // elke soort onthoudt zijn eigen maat
      vorigeSoort = soort.waarde();
      [breedte.value, hoogte.value] = maten[vorigeSoort].map(String);
    }
    const w = waarden();
    const s = w.soort;
    maten[s] = [w.breedte, w.hoogte];
    rijen.uiteinde.style.display = s === 'gevouwen' || s === 'boog' || s === 'vaandel' ? '' : 'none';
    rijen.kromming.style.display = s === 'boog' ? '' : 'none';
    rijen.hoek.style.display = rijen.plaats.style.display = rijen.afstand.style.display = s === 'hoek' ? '' : 'none';
    maatLabel.textContent = s === 'hoek' ? 'Bandbreedte' : s === 'vaandel' ? 'Breedte · lengte' : 'Breedte · hoogte';
    breedte.style.display = s === 'hoek' ? 'none' : '';
    rijen.maat.querySelector('.tussen').style.display = s === 'hoek' ? 'none' : '';
    let fout = null;
    if (s === 'hoek' && w.plaats === 'selectie' && !selKader) fout = 'Selecteer eerst een vlak voor het hoeklint, of kies het tekengebied.';
    const vormen = fout ? [] : bouwVormen(w, doc, selKader, false);
    let kader = kaderVanVormen(vormen);
    let vel = null;
    if (s === 'hoek' && !fout) {
      const k = w.plaats === 'selectie' && selKader ? selKader : { x: 0, y: 0, b: doc.tekengebied.b, h: doc.tekengebied.h };
      const zijde = Math.min(Math.max(kader.b, kader.h) * 1.7, Math.max(k.b, k.h));
      const rechts = w.hoek === 'rb' || w.hoek === 'ro';
      const onder = w.hoek === 'ro' || w.hoek === 'lo';
      vel = k;
      kader = { x: rechts ? k.x + k.b - zijde : k.x - zijde * 0.08, y: onder ? k.y + k.h - zijde : k.y - zijde * 0.08, b: zijde * 1.08, h: zijde * 1.08 };
    } else if (kader) {
      const r = Math.max(kader.b, kader.h * 1.15) * 0.56;
      kader = { x: kader.x + kader.b / 2 - r, y: kader.y + kader.h / 2 - r * 0.88, b: 2 * r, h: 1.76 * r };
    }
    tekenVoorbeeld(doek, { kader, vormen, vel, ondergrond: s === 'hoek' ? '#cfd5df' : '#eef1f5', marge: 10 });
    const naam = { gevouwen: 'Gevouwen lint', boog: 'Gebogen lint', hoek: 'Hoeklint', vaandel: 'Vaandel', label: 'Label' }[s];
    const k2 = kaderVanVormen(vormen);
    const maat = k2 ? `${mmVan(k2.b)} × ${mmVan(k2.h)} mm` : '';
    const waar = s === 'hoek' ? (w.plaats === 'selectie' ? 'over de hoek van de selectie' : 'over de hoek van het tekengebied') : 'midden op het tekengebied';
    toonStatus(venster, doc, `${naam} van ${maat}, ${waar}.`, fout);
  }

  venster.formulier.addEventListener('input', plan);
  venster.formulier.addEventListener('change', plan);
  venster.formulier.addEventListener('submit', (gebeurtenis) => {
    gebeurtenis.preventDefault();
    if (venster.maakKnop.disabled) return;
    const w = waarden();
    maakInVexel(venster, bouwVormen(w, doc, selKader, cmyk), { instellingen: w, melding: 'Lint gemaakt.' });
  });

  teken();
  tekst.focus();
}

vexel.opCommando('maken', toonVenster);
