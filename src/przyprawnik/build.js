/**
 * Przyprawnik australijski: trzy samodzielne strony poza nawigacją waralenda.com.
 * Wywoływane z głównego build.js. Nie używa partials, system.css ani system.js.
 */
import { cpSync, copyFileSync, existsSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { SPICES } from './content/spices.js';
import { ATLAS, FAMILIAR, SOURCES } from './content/atlas.js';
import { RECIPES, EXPERIMENTS, KINDS } from './content/recipes.js';
import { landingPage, atlasPage, recipesPage } from './templates.js';

const HERE = dirname(fileURLToPath(import.meta.url));

/** Literówka w id ma zatrzymać build, a nie trafić na stronę. */
function validate() {
  const errors = [];
  const need = (ok, msg) => { if (!ok) errors.push(msg); };
  const spices = new Set(SPICES.map(s => s.id));
  const entries = [...ATLAS, ...FAMILIAR];
  const entryIds = new Set(entries.map(e => e.id));

  for (const s of SPICES) {
    if (s.entry) need(entryIds.has(s.id), `brak hasła atlasu: ${s.id}`);
    for (const p of s.packet || []) if (p.id) need(entryIds.has(p.id), `${s.id}: nieznany składnik ${p.id}`);
  }
  for (const e of entries) {
    for (const k of e.sources) need(SOURCES[k], `${e.id}: nieznane źródło ${k}`);
    if (e.image) for (const w of [320, 640, 960]) need(existsSync(join(HERE, 'assets/img', `${e.image}-${w}.webp`)), `${e.id}: brak ${e.image}-${w}.webp`);
  }
  const seen = new Set(spices);
  for (const r of [...RECIPES, ...EXPERIMENTS]) {
    need(!seen.has(r.id), `powtórzone id: ${r.id}`); seen.add(r.id);
    for (const s of [r.spice, ...(r.also || [])]) need(spices.has(s), `${r.id}: nieznana przyprawa ${s}`);
    if (r.steps) need(KINDS[r.kind], `${r.id}: nieznany rodzaj ${r.kind}`);
  }
  if (errors.length) throw new Error(`Przyprawnik:\n  ${errors.join('\n  ')}`);
}

export function buildPrzyprawnik(dist) {
  validate();
  const assets = join(dist, 'przyprawnik-assets');
  cpSync(join(HERE, 'assets'), assets, { recursive: true });
  copyFileSync(join(HERE, 'przyprawnik.css'), join(assets, 'przyprawnik.css'));
  for (const [file, html] of [['przyprawnik', landingPage()], ['skladniki', atlasPage()], ['przepisy', recipesPage()]]) {
    writeFileSync(join(dist, `${file}.html`), html);
    console.log(`  ✓ ${file}.html (przyprawnik)`);
  }
}
