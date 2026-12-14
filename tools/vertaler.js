/* Kopie van editor/editor/taal.js uit Vexel (GuusLab, MIT): de vertaler die
   ook in het venster van een plugin draait. Alleen voor de proefbank. */
/* De taal van de interface.

   Vexel is in het Nederlands geschreven: de Nederlandse tekst in de code is
   zelf de sleutel. Kies je een andere taal, dan laadt dit script een
   woordenboek (editor/taal/<taal>.js) en vertaalt het alles wat in beeld komt:
   tekst, title, aria-label, placeholder en alt, ook wat later verschijnt
   (MutationObserver), plus alert, confirm, prompt en de venstertitel.

   Een gewoon script (geen module) direct na thema.js: het woordenboek staat er
   dan al voordat er iets getekend wordt, en er flitst geen Nederlands.

   Woordenboek: window.VEXEL_TAAL = { vast: { 'Nederlands': 'English' },
   sjablonen: { '{0} objecten geselecteerd': '{0} objects selected' } }.
   In een sjabloon staat {0}, {1} … voor een stuk dat steeds anders is; dat
   stuk wordt zelf ook opgezocht, zodat 'Laag {0}' ook 'Pen' vertaalt. Staat
   het tussen aanhalingstekens, dan is het van de gebruiker en blijft het zoals
   het is ('Kon “Pen” niet openen'), behalve een standaardnaam ('Laag 1').

   Blijft er in een samengestelde tekst een Nederlands stuk over, dan blijft de
   hele tekst Nederlands: half om half is erger, en haal.mjs vindt hem zo.

   Eén woord met twee betekenissen: 'Hoek [rechtzetten]' in het woordenboek,
   en data-taal-context="rechtzetten" op (een ouder van) het element.

   Wat de gebruiker zelf maakt, wordt nooit vertaald: de tekening, invoervelden
   en alles met data-niet-vertalen. Keuze: de cookie 'vexel_taal' (dezelfde als
   de website en de server lezen), anders localStorage 'editor.taal' ('nl' of
   'en'); zonder keuze is het Engels.

   Het woordenboek en.js wordt gemaakt uit scripts/taal/en/*.json; wat er
   ontbreekt vind je met scripts/taal/haal.mjs. */
(() => {
  const SLEUTEL = 'editor.taal';
  const TALEN = { nl: 'Nederlands', en: 'English' };
  /* In de sandbox van een plugin (server/src/plugins.rs) zijn er geen cookies en
     geen woordenboek van Vexel: de taal staat daar in data-plugin-taal op <html>
     en de plugin geeft zijn eigen woordenboek (vexel.vertaling in runtime.js). */
  const plugin = document.documentElement.dataset?.pluginTaal;
  let gekozen = plugin || null;
  if (!plugin) try { gekozen = /(?:^|;\s*)vexel_taal=(nl|en)/.exec(document.cookie)?.[1] ?? JSON.parse(localStorage.getItem(SLEUTEL)); } catch { /* privévenster */ }
  // standaard Engels; Nederlands kies je zelf (Weergave > Uiterlijk > Taal)
  const taal = gekozen in TALEN ? gekozen : 'en';

  window.vexelTaal = {
    taal, TALEN, gekozen,
    /** Voor Intl en toLocaleString. */
    locale: taal === 'nl' ? 'nl-NL' : 'en-GB',
    /** Het decimaalteken: ',' of '.'. */
    komma: taal === 'nl' ? ',' : '.',
    /** Onthoudt de taal voor heel Vexel; wordt actief na herladen. */
    onthoud(t) {
      try { localStorage.setItem(SLEUTEL, JSON.stringify(t)); } catch { /* privévenster */ }
      document.cookie = `vexel_taal=${t}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
    },
    t: (s) => s,
  };
  if (taal === 'nl') return;

  if (!plugin) document.documentElement.lang = taal;
  const pad = (document.currentScript?.src || '').replace(/taal\.js(\?.*)?$/, '');
  // synchroon, zodat het woordenboek er is voordat de modules iets bouwen
  if (!plugin) document.write(`<script src="${pad}taal/${taal}.js"><\/script>`);

  const GAT = /\{(\d)\}/;
  const AANHAAL = { '“': '”', '„': '”', '‘': '’', '«': '»', '"': '"', "'": "'" };
  const woorden = (s) => s.toLowerCase().match(/[a-zà-ÿ]+/g) || [];

  let vast = new Map(), klaar = false;
  let uitkomsten = new Set(); // elke vertaling: wie die nog eens aanbiedt krijgt hem zo terug
  const verband = new Map();  // 'Hoek' -> Map { rechtzetten: 'Angle' }
  // sjablonen op hun eerste of laatste woord, en de paar die geen van beide hebben
  const opBegin = new Map(), opEind = new Map(), overig = [];

  function laad() {
    if (klaar) return true;
    const w = window.VEXEL_TAAL;
    if (!w) return false;
    vast = new Map(Object.entries(w.vast || {}));
    uitkomsten = new Set(vast.values());
    for (const [k, v] of vast) {
      const m = /^(.+) \[([^\]]+)\]$/.exec(k);
      if (m) { if (!verband.has(m[1])) verband.set(m[1], new Map()); verband.get(m[1]).set(m[2], v); }
    }
    const bij = (kaart, k, p) => { if (kaart.has(k)) kaart.get(k).push(p); else kaart.set(k, [p]); };
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    let nr = 0;
    for (const [nl, ander] of Object.entries(w.sjablonen || {})) {
      const delen = nl.split(GAT), tekst = delen.filter((d, i) => !(i % 2));
      // het vaste deel moet er wel echt zijn: een sjabloon van alleen gaten past op alles
      const letters = tekst.join('').replace(/\s/g, '').length;
      if (letters < 2) continue;
      let re = '';
      const volg = [], citaat = [];
      delen.forEach((d, i) => {
        if (!(i % 2)) { re += esc(d); return; }
        const open = delen[i - 1].slice(-1), dicht = AANHAAL[open];
        const eigen = !!dicht && delen[i + 1][0] === dicht;
        // een naam mag een apostrof hebben (foto's), maar niet het teken waar hij tussen staat
        re += !eigen ? '([^\\n]*?)' : dicht === "'" || dicht === '’' ? `((?:[^\\n${dicht}]|${dicht}(?=[a-zà-ÿ]))*)` : `([^\\n${dicht}]*)`;
        volg.push(+d); citaat.push(eigen);
      });
      const p = { nr: nr++, re: new RegExp('^' + re + '$'), volg, citaat, ander: ander.split(GAT), los: letters < 6 && !tekst[0] && volg.length > 1, woorden: woorden(tekst.join(' ')).length };
      const begin = /^(\S+)\s/.exec(tekst[0])?.[1], eind = /\s(\S+)$/.exec(tekst.at(-1))?.[1];
      if (begin) bij(opBegin, begin, p); else if (eind) bij(opEind, eind, p);
      else { p.stuk = tekst.reduce((a, b) => (b.length > a.length ? b : a)); overig.push(p); }
    }
    klaar = true;
    return true;
  }

  /* De sjablonen die op deze tekst kunnen passen, het nauwste eerst (zo
     schrijft bouw.mjs ze weg). */
  function kandidaten(s) {
    const a = opBegin.get(/^\S+/.exec(s)[0]), b = opEind.get(/\S+$/.exec(s)[0]), c = overig.filter((p) => s.includes(p.stuk));
    if (!b && !c.length) return a || [];
    return [...(a || []), ...(b || []), ...c].sort((x, y) => x.nr - y.nr);
  }

  /* Nederlands herkennen: woorden die wel in de sleutels staan en nooit in een
     vertaling. Pas opgebouwd als er iets overblijft om te beoordelen. */
  let nlWoorden = null;
  function nederlands(s) {
    if (!nlWoorden) {
      const w = window.VEXEL_TAAL, ander = new Set();
      nlWoorden = new Set('de het een en van voor met niet naar bij dit deze dat zijn wordt worden kan je jij jouw ook nog geen als dan om uit aan maar meer wel er door onder zonder'.split(' '));
      for (const o of [w.vast || {}, w.sjablonen || {}]) for (const [k, v] of Object.entries(o)) { for (const x of woorden(k)) nlWoorden.add(x); for (const x of woorden(v)) ander.add(x); }
      for (const x of ander) nlWoorden.delete(x);
      for (const x of nlWoorden) if (x.length < 2) nlWoorden.delete(x);
    }
    return woorden(s).filter((x) => nlWoorden.has(x)).length;
  }
  const kleinNl = (s) => { const m = /^[a-zà-ÿ]+/.exec(s); return !!m && nederlands(m[0]) > 0; };
  const BESTAND = /^[^\n:]+\.[a-z][a-z0-9]{1,5}$/i;
  /* Een stuk dat niet te vertalen was: een gemiste tekst, of iets van de gebruiker? */
  const gemist = (s) => !BESTAND.test(s) && (kleinNl(s) || nederlands(s) > 1);

  /* Alleen cijfers, tekens en maten ('12,5 × 30 mm', '66,7%'): dat verandert bij
     elke muisbeweging en heeft geen taal. */
  const MAAT = /^(?:[\s\d.,:;%×x+\-–−/()[\]·•…'"’#@&*=<>|^~°±$€£¥¢©®™✓✕›‹»«→←↑↓⌘⇧⌥⌃⌫⏎␣↩⇥]|(?<![A-Za-zÀ-ÿ])(?:mm|cm|m|px|pt|pc|inch|in|dpi|ppi|lpi|[kKMG]B|MP|ms|s|K)(?![A-Za-zÀ-ÿ]))*$/;

  /* Twee generaties: wat een tijd niet meer gevraagd is valt er vanzelf uit.
     Teksten met een getal apart, anders duwen die de rest eruit. */
  const maakCache = (max) => {
    let jong = new Map(), oud = new Map();
    const zet = (k, v) => { if (jong.size >= max) { oud = jong; jong = new Map(); } jong.set(k, v); };
    return { zet, haal(k) { let v = jong.get(k); if (v === undefined && (v = oud.get(k)) !== undefined) zet(k, v); return v; } };
  };
  const tekst = maakCache(3000), wissel = maakCache(300);

  /* De vertaling van één tekst zonder witruimte eromheen, of null. */
  function zoek(s) {
    const v = vast.get(s);
    if (v !== undefined) return v;
    if (s.length > 1500 || MAAT.test(s) || uitkomsten.has(s)) return null;
    const cache = /\d/.test(s) ? wissel : tekst;
    const c = cache.haal(s);
    if (c !== undefined) return c;
    const uit = opSjabloon(s) ?? metHaakjes(s) ?? inStukken(s);
    cache.zet(s, uit);
    if (uit != null && uit !== s && !vast.has(uit)) cache.zet(uit, null);
    return uit;
  }

  /* 'Laag 1', 'Naamloos-2': door Vexel bedacht, dus ook als naam te vertalen. */
  const standaardnaam = (s) => (/^(?:Naamloos|[A-ZÀ-Ý][a-zà-ÿ]+(?: [a-zà-ÿ]+)*[ -]\d+)$/.test(s) ? zoek(s) : null);

  /* Een stuk van een tekst. Een bestandsnaam is van de gebruiker: 'Laag rood.pdf'. */
  const zoekStuk = (s) => (BESTAND.test(s) ? vast.get(s) ?? null : zoek(s));

  function opSjabloon(s) {
    sjabloon: for (const p of kandidaten(s)) {
      const m = p.re.exec(s);
      if (!m) continue;
      const gaten = {};
      for (let i = 0; i < p.volg.length; i++) {
        const rauw = m[i + 1], stuk = rauw.trim();
        if (p.volg[i] in gaten) { if (m[p.volg.indexOf(p.volg[i]) + 1] !== rauw) continue sjabloon; continue; }
        const x = p.citaat[i] ? standaardnaam(stuk) ?? stuk : stuk && zoekStuk(stuk);
        // een los gat mag een naam van de gebruiker vangen, geen halve Nederlandse zin
        if (x == null && !BESTAND.test(stuk)) {
          if (kleinNl(stuk) || /[.!?;:]\s/.test(stuk) && nederlands(stuk) || nederlands(stuk) > Math.min(p.woorden, 3)) continue sjabloon;
          // '{0} van {1}': '3 van 10' wel, 'Jan van Dam' niet
          if (p.los && !MAAT.test(stuk) && !uitkomsten.has(stuk)) continue sjabloon;
        }
        gaten[p.volg[i]] = rauw.replace(stuk, () => x ?? stuk);
      }
      return p.ander.map((d, i) => (i % 2 ? gaten[d] ?? '' : d)).join('');
    }
    return null;
  }

  // een naam met iets erachter: 'Pen (P)', 'Sluiten (Ctrl+W)'
  function metHaakjes(s) {
    const m = /^(.+?)(\s+)\(([^()]*)\)$/.exec(s);
    const naam = m && zoek(m[1]);
    if (naam == null) return null;
    const x = zoek(m[3]);
    return x == null && gemist(m[3]) ? null : `${naam}${m[2]}(${x ?? m[3]})`;
  }

  /* Samengestelde tekst: de stukken apart, van grof naar fijn ('Verenigen —
     Alles samen', 'A5 · 3 lagen'). [scheiding, wat mag er onvertaald blijven] */
  const eigenNaam = (s) => !gemist(s), niets = (s) => MAAT.test(s) || uitkomsten.has(s) || !nederlands(s) && !/^[a-zà-ÿ]/.test(s);
  const SCHEIDING = [
    [/(\s*\n\s*)/, eigenNaam], [/(\s+—\s+)/, eigenNaam], [/(\s+›\s+)/, eigenNaam],
    // losse gegevens achter elkaar: daar mag een naam van de gebruiker tussen staan
    [/(\s+·\s+)/, (s) => BESTAND.test(s) || !kleinNl(s)],
    [/((?<=[.!?…])\s+(?=[A-ZÀ-Ý“"'‘\d]))/, (s) => !nederlands(s)],
    [/(;\s+)/, eigenNaam], [/(:\s+)/, eigenNaam], [/(\s+\+\s+)/, niets], [/(,\s+)/, niets],
  ];
  function inStukken(s) {
    if (s.length > 600) return null;
    for (const [scheid, mag] of SCHEIDING) {
      const stukken = s.split(scheid);
      if (stukken.length < 2) continue;
      let iets = false, goed = true;
      const uit = stukken.map((d, i) => {
        const kern = d.trim();
        if (i % 2 || !kern || !goed) return d;
        const x = zoekStuk(kern);
        if (x != null) { iets = true; return d.replace(kern, () => x); }
        if (!mag(kern)) goed = false;
        return d;
      });
      if (iets && goed) return uit.join('');
    }
    return null;
  }

  /** Vertaal één tekst; witruimte eromheen blijft staan. Wat al vertaald is
      komt ongewijzigd terug. */
  function t(s) {
    if (typeof s !== 'string' || !s || !laad()) return s;
    const kern = s.trim();
    if (!kern) return s;
    let v = zoek(kern);
    if (v == null && /\s\s|[\n\t]/.test(kern)) v = zoek(kern.replace(/\s+/g, ' '));
    return v == null ? s : s.replace(kern, () => v);
  }
  window.vexelTaal.t = t;
  /** Een woordenboek van een plugin: { vast, sjablonen }. Wat er al staat gaat mee. */
  if (plugin) window.vexelTaal.woordenboek = (w) => {
    window.VEXEL_TAAL = w;
    laad();
    boom(document.documentElement);
  };
  /* Deze tekst is af: in de goede taal, met een naam van de gebruiker erin
     ('Laag 2 rood.pdf opened'). In beeld gaat hij er dan niet nog eens
     doorheen; anders werd het 'Layer 2 rood.pdf opened'. */
  window.vexelTaal.af = (s) => {
    const kern = typeof s === 'string' ? s.trim() : '';
    if (kern && laad() && !vast.has(kern)) (/\d/.test(kern) ? wissel : tekst).zet(kern, null);
    return s;
  };

  const ATTR = ['title', 'aria-label', 'placeholder', 'alt', 'aria-description', 'aria-valuetext', 'aria-roledescription', 'label', 'data-leeg'];
  // van de gebruiker, met alles erop en eraan; en waar alleen de inhoud van de gebruiker is
  // (tekst in een SVG is een stuk tekening: miniaturen, voorvertoningen; alleen wat over het vel zweeft is van ons)
  const VAN_JOU = '#ed-wereld, #ed-tgnamen, [data-niet-vertalen], text:not(#ed-scherm text)', INHOUD = '[contenteditable], textarea, script, style, code, pre, head > title';
  const NIET = `${VAN_JOU}, ${INHOUD}`;

  /* t(), maar dan met het verband van de plek erbij. */
  function tBij(s, el) {
    const keuzes = verband.size && verband.get(s.trim());
    if (keuzes) { const v = keuzes.get(el.closest?.('[data-taal-context]')?.getAttribute('data-taal-context')); if (v !== undefined) return s.replace(s.trim(), () => v); }
    return t(s);
  }
  function tekstNode(n) {
    if (MAAT.test(n.data)) return;
    const p = n.parentNode;
    if (!p || p.nodeType === 1 && p.closest(NIET)) return;
    const v = tBij(n.data, p);
    if (v === n.data) return;
    // zonder value is de tekst zelf de waarde, en daar rekent de code op
    if (p.localName === 'option' && !p.hasAttribute('value')) p.setAttribute('value', p.text);
    n.data = v;
  }
  function attr(el, a) {
    const w = el.getAttribute(a);
    if (!w) return;
    const v = tBij(w, el);
    if (v !== w) el.setAttribute(a, v);
  }
  function attrs(el) {
    for (const a of ATTR) attr(el, a);
    if (el.localName === 'input' && (el.type === 'button' || el.type === 'submit') && el.value) { const v = t(el.value); if (v !== el.value) el.value = v; }
  }
  function boom(root) {
    if (root.nodeType === 3) return tekstNode(root);
    if (root.nodeType === 1) {
      if (root.closest(VAN_JOU)) return;
      attrs(root);
      if (root.closest(INHOUD)) return;
    } else if (root.nodeType !== 9 && root.nodeType !== 11) return;
    const w = (root.ownerDocument || root).createTreeWalker(root, 5 /* elementen en tekst */, {
      acceptNode(n) {
        if (n.nodeType !== 1 || !n.matches(NIET)) return 1;
        if (!n.matches(VAN_JOU)) attrs(n);
        return 2; // en alles eronder overslaan
      },
    });
    for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeType === 3 ? tekstNode(n) : attrs(n);
  }

  const kijker = new MutationObserver((lijst) => {
    if (!laad()) return;
    let vorig = null, weg = false; // veel wijzigingen in de tekening hebben dezelfde ouder
    for (const m of lijst) {
      if (m.type === 'characterData') { tekstNode(m.target); continue; }
      if (m.type === 'attributes') { if (!m.target.closest(VAN_JOU)) attr(m.target, m.attributeName); continue; }
      if (!m.addedNodes.length) continue;
      if (m.target !== vorig) { vorig = m.target; weg = vorig.nodeType === 1 && !!vorig.closest(NIET); }
      if (!weg) m.addedNodes.forEach(boom);
    }
    // wat hier net geschreven is hoeft niet nog eens langs
    kijker.takeRecords();
  });
  const volg = (root) => kijker.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  volg(document.documentElement);

  // een eigen schaduwboom of een leeg nieuw venster ziet de kijker niet vanzelf
  const schaduw = window.Element?.prototype.attachShadow;
  if (schaduw) window.Element.prototype.attachShadow = function attachShadow(opties) { const r = schaduw.call(this, opties); if (!this.closest(NIET)) volg(r); return r; };
  const openVenster = window.open;
  if (openVenster) window.open = function open(url, ...rest) {
    const w = openVenster.call(window, url, ...rest);
    if (!url) try { volg(w.document); } catch { /* tegengehouden */ }
    return w;
  };

  // meldingen van de browser zelf
  for (const f of ['alert', 'confirm', 'prompt']) {
    const orig = window[f].bind(window);
    window[f] = (bericht, ...rest) => orig(t(String(bericht ?? '')), ...rest);
  }

  /* De venstertitel: '<naam van het project>* — Vexel'. De naam is van de gebruiker. */
  function venstertitel(s) {
    const m = /^(.+?)(\*?) — (Vexel.*)$/.exec(s);
    return m ? `${standaardnaam(m[1]) ?? m[1]}${m[2]} — ${t(m[3])}` : t(s);
  }
  const titel = Object.getOwnPropertyDescriptor(Document.prototype, 'title');
  Object.defineProperty(document, 'title', { configurable: true, get() { return titel.get.call(this); }, set(v) { v = String(v); titel.set.call(this, laad() ? venstertitel(v) : v); } });

  document.addEventListener('DOMContentLoaded', () => { if (laad()) { boom(document.body); document.title = document.title; } });
})();
