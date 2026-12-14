#!/usr/bin/env node
// Controleert de Engelse vertaling in een plugin (vexel.vertaling, API 1.3).
//
//   node tools/taal.mjs                 alle plugins: klopt het woordenboek?
//   node tools/taal.mjs plugins/<id>    ook: welke teksten staan er nog niet in?
//
// De lijst met teksten is een hulpmiddel, geen oordeel: id's, sleutels en css
// horen er niet in, en die herkent dit script niet altijd.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { ROOT, poetsCode } from './valideer.mjs';

const gaten = (s) => [...new Set(String(s).match(/\{\d\}/g) || [])].sort().join('');

/** Het woordenboek dat plugin.js aan vexel.vertaling geeft, of null. */
export function woordenboek(code) {
  let boek = null;
  const klaar = new Error('klaar');
  const vexel = { vertaling(t) { boek = t?.en ?? null; throw klaar; }, taal: 'en', locale: 'en-GB', t: (s) => s, opCommando() {} };
  try { vm.runInNewContext(code, { vexel, window: { vexel } }, { timeout: 2000 }); } catch (e) { if (e !== klaar && boek === null) return null; }
  return boek && JSON.parse(JSON.stringify(boek));
}

/** Wat er niet klopt aan een woordenboek. */
export function fouten(boek) {
  if (!boek) return ['geen vexel.vertaling({ en: { … } }) bovenaan plugin.js'];
  const uit = [];
  for (const [nl, en] of Object.entries(boek)) {
    if (typeof en !== 'string' || !en.trim()) uit.push(`lege vertaling: ${JSON.stringify(nl)}`);
    else if (gaten(nl) !== gaten(en)) uit.push(`de gaten verschillen: ${JSON.stringify(nl)} → ${JSON.stringify(en)}`);
    if (nl !== nl.trim()) uit.push(`spaties aan het begin of eind: ${JSON.stringify(nl)}`);
  }
  return uit;
}

/** Alle teksten in de code; ${…} in een template wordt een gat. */
export function teksten(code) {
  const schoon = poetsCode(code).code;
  const uit = [];
  const lees = (i) => { // i staat op het aanhalingsteken; geeft de plek erna
    const q = schoon[i];
    let s = '', gat = 0, j = i + 1;
    for (; j < code.length && schoon[j] !== q; j++) {
      if (q === '`' && schoon[j] === '$' && schoon[j + 1] === '{') {
        let diep = 1; j += 2;
        while (j < code.length && diep) {
          if (schoon[j] === '{') diep++;
          else if (schoon[j] === '}') { diep--; if (!diep) break; }
          else if ('\'"`'.includes(schoon[j])) { j = lees(j); continue; }
          j++;
        }
        s += `{${gat++}}`;
      } else s += code[j] === '\\' ? (code[++j] === 'n' ? '\n' : code[j]) : code[j];
    }
    uit.push({ tekst: s.trim(), regel: code.slice(0, i).split('\n').length });
    return j + 1;
  };
  for (let i = 0; i < code.length;) i = '\'"`'.includes(schoon[i]) ? lees(i) : i + 1;
  return uit;
}

/** Teksten die op een zin of een label lijken en niet in het woordenboek staan. */
export function ontbreekt(code, boek) {
  const bekend = new Set(Object.entries(boek || {}).flatMap(([a, b]) => [a, b].map((x) => x.replace(/\{\d\}/g, '{}'))));
  const gezien = new Set();
  return teksten(code).filter(({ tekst }) => {
    const k = tekst.replace(/\{\d\}/g, '{}');
    if (bekend.has(k) || gezien.has(k)) return false;
    gezien.add(k);
    const kaal = k.replace(/\{\}/g, ' ');
    if (!/[A-Za-zÀ-ÿ]{2}/.test(kaal) || /^(use strict$|Escape$|Enter$|Arrow|knop |#|--|rgba?\(|var\(|https?:|\.|M ?\d)/.test(tekst) || /[;{}]\s*[a-z-]+:|^[a-z-]+:\s/.test(kaal)) return false;
    return /^[A-ZÀ-Ý]/.test(kaal.trim()) || /[a-zà-ÿ]\s+[a-zà-ÿ]/i.test(kaal) || tekst !== k && /\s/.test(tekst);
  });
}

if (resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  const een = process.argv[2];
  const mappen = een ? [resolve(een)] : readdirSync(join(ROOT, 'plugins')).map((d) => join(ROOT, 'plugins', d)).filter((d) => existsSync(join(d, 'plugin.js')));
  let mis = 0;
  for (const map of mappen) {
    const code = readFileSync(join(map, 'plugin.js'), 'utf8'), boek = woordenboek(code), lijst = fouten(boek);
    for (const f of lijst) console.log(`${basename(map)}: ${f}`);
    if (lijst.length) mis++;
    if (een) {
      const rest = ontbreekt(code, boek);
      for (const r of rest) console.log(`  regel ${r.regel}: ${JSON.stringify(r.tekst)}`);
      console.log(`${Object.keys(boek || {}).length} vertalingen, ${rest.length} teksten om naar te kijken`);
    }
  }
  console.log(mis ? `${mis} plugins kloppen niet` : `${mappen.length} in orde`);
  process.exit(mis ? 1 : 0);
}
