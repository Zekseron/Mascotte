'use strict';
// Verifica completa della mappa delle parti, animazione per animazione.
// Uso, dalla radice del progetto:   node tools/parts-audit.cjs luma|rosso [--all]
// Per ogni animazione scrive in work/previews/<id>/audit/<animazione>.png tutte le celle usate, su tre righe:
// originale, parti in falsi colori (nero = nessuna parte), prova di colore con la stessa funzione della mascotte.
// Segnala i fotogrammi sospetti: dentro un'animazione la quota di ogni parte sulla figura cambia poco da un fotogramma
// all'altro, quindi una quota lontana dalla mediana dell'animazione indica di solito una zona assegnata male.
// I sospetti hanno il bordo rosso e finiscono in work/previews/<id>/audit/REPORT.md con cella, parte e scarto.
// Senza --all le immagini si scrivono solo per le animazioni con almeno un sospetto.
// Correggere poi con regole in tools/parts-map.cjs o con riquadri in parts-fix.json, rigenerare e rilanciare.
const fs = require('node:fs');
const path = require('node:path');
const { computeMap, createCanvas } = require('./parts-map.cjs');

const ROOT = path.join(__dirname, '..');
const PALETTE = [[230, 60, 60], [250, 200, 170], [240, 200, 0], [0, 140, 160], [120, 70, 30], [255, 255, 230], [40, 200, 80], [180, 120, 255]];
const DEMO = { capelli: '#3a2448', pelle: '#f4e6e6', giacca: '#232026', salopette: '#43264a', cuoio: '#262325', colletto: '#ece6ee', occhi: '#7a2f8a', pelo: '#3b3a40', strisce: '#232227', pancia: '#cfcbd6', rosa: '#b07ab8' };

// Celle "col:riga" di ogni animazione (anche le pose sedute di «perch»), nell'ordine di prima comparsa.
function animationCells(pack) {
  const groups = new Map();
  const add = (name, anim) => {
    if (!anim || !Array.isArray(anim.frames)) return;
    const cells = groups.get(name) || [];
    anim.frames.forEach((col, k) => {
      const row = Array.isArray(anim.frameRows) ? anim.frameRows[k] : anim.row;
      const key = `${col}:${row}`;
      if (Number.isInteger(col) && Number.isInteger(row) && !cells.includes(key)) cells.push(key);
    });
    groups.set(name, cells);
  };
  for (const [name, anim] of Object.entries(pack.animations || {})) add(name, anim);
  add('perch', pack.perch?.animation); add('perch-singing', pack.perch?.singing);
  for (const [name, anim] of Object.entries(pack.perch?.states || {})) add('perch-' + name, anim);
  return groups;
}

// Quota di ogni parte sui pixel opachi della cella, più la quota senza parte.
function cellShares(result, key) {
  const { config, sheet, map, W, fw, fh } = result, [col, row] = key.split(':').map(Number);
  const counts = new Array(config.parts.length + 1).fill(0); let opaque = 0;
  for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) {
    const i = (row * fh + y) * W + col * fw + x;
    if (sheet[i * 4 + 3] <= 20) continue;
    opaque++; counts[map[i]]++;
  }
  return { opaque, shares: counts.map(n => opaque ? n / opaque : 0) };
}

const median = values => { const s = [...values].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

// Scarto assoluto rispetto alla mediana; soglia relativa per le parti grandi, assoluta per quelle piccole (occhi, colletto).
function suspects(result, cells) {
  const data = cells.map(key => ({ key, ...cellShares(result, key) })).filter(cell => cell.opaque);
  if (data.length < 3) return { data, flagged: [] };
  const parts = result.config.parts, flagged = [];
  for (let k = 1; k <= parts.length; k++) {
    const med = median(data.map(cell => cell.shares[k]));
    for (const cell of data) {
      const diff = cell.shares[k] - med;
      if (Math.abs(diff) > Math.max(0.03, med * 0.45)) flagged.push({ key: cell.key, part: parts[k - 1], share: cell.shares[k], median: med, diff });
    }
  }
  return { data, flagged };
}

function drawCell(result, key, mode, transforms, Recolor) {
  const { sheet, map, W, fw, fh } = result, [col, row] = key.split(':').map(Number);
  const canvas = createCanvas(fw, fh), ctx = canvas.getContext('2d'), img = ctx.createImageData(fw, fh), parts = new Uint8ClampedArray(fw * fh * 4);
  for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) {
    const i = (row * fh + y) * W + col * fw + x, o = (y * fw + x) * 4, alpha = sheet[i * 4 + 3];
    if (mode === 'parts') {
      if (!alpha) continue;
      const [r, g, b] = map[i] ? PALETTE[map[i] - 1] : [0, 0, 0];
      img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b; img.data[o + 3] = alpha;
    } else {
      for (let c = 0; c < 4; c++) img.data[o + c] = sheet[i * 4 + c];
      parts[o] = map[i];
    }
  }
  if (mode === 'recolor') Recolor.apply(img.data, parts, transforms);
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function writeSheet(file, result, cells, flaggedKeys, transforms, Recolor) {
  const { fw, fh } = result, scale = fw > 100 ? 0.4 : 4, tw = Math.round(fw * scale), th = Math.round(fh * scale), label = 18;
  const perRow = Math.min(cells.length, 12), blocks = Math.ceil(cells.length / perRow);
  const out = createCanvas(perRow * tw, blocks * (th * 3 + label + 8)), ctx = out.getContext('2d');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, out.width, out.height);
  ctx.imageSmoothingEnabled = scale < 1; ctx.font = '12px sans-serif';
  cells.forEach((key, k) => {
    const x0 = (k % perRow) * tw, y0 = Math.floor(k / perRow) * (th * 3 + label + 8);
    ctx.fillStyle = flaggedKeys.has(key) ? '#d00000' : '#555555'; ctx.fillText(key, x0 + 4, y0 + 13);
    ['original', 'parts', 'recolor'].forEach((mode, m) => ctx.drawImage(drawCell(result, key, mode, transforms, Recolor), x0, y0 + label + m * th, tw, th));
    if (flaggedKeys.has(key)) { ctx.strokeStyle = '#d00000'; ctx.lineWidth = 3; ctx.strokeRect(x0 + 1.5, y0 + label + 1.5, tw - 3, th * 3 - 3); }
  });
  fs.writeFileSync(file, out.toBuffer('image/png'));
}

async function main() {
  const id = process.argv[2], all = process.argv.includes('--all');
  const result = await computeMap(id);
  const Recolor = require(path.join(ROOT, 'windows', 'renderer', 'recolor.js'));
  const pack = JSON.parse(fs.readFileSync(path.join(ROOT, result.config.dir, 'character.json'), 'utf8'));
  const list = pack.parts?.list || [];
  const transforms = Recolor.prepare(result.config.parts.map(part => { const item = list.find(entry => entry.id === part); return item && DEMO[part] ? { base: item.color, target: DEMO[part] } : null; }));
  const folder = path.join(ROOT, 'work', 'previews', id, 'audit'); fs.rmSync(folder, { recursive: true, force: true }); fs.mkdirSync(folder, { recursive: true });
  const lines = [`# Verifica delle parti — ${id}`, '', `Soglia: scarto dalla mediana dell'animazione > max(3 punti, 45% della mediana). Legenda falsi colori: ${result.config.parts.map((part, k) => `${part} rgb(${PALETTE[k]})`).join(', ')}; nero = nessuna parte.`, ''];
  let total = 0;
  for (const [name, cells] of animationCells(pack)) {
    const { flagged } = suspects(result, cells), keys = new Set(flagged.map(item => item.key));
    if (flagged.length || all) writeSheet(path.join(folder, `${name}.png`), result, cells, keys, transforms, Recolor);
    if (!flagged.length) continue;
    total += keys.size;
    lines.push(`## ${name} — ${keys.size} su ${cells.length} fotogrammi`, '', '| cella | parte | quota | mediana |', '| --- | --- | --- | --- |');
    for (const item of flagged) lines.push(`| ${item.key} | ${item.part} | ${(item.share * 100).toFixed(1)}% | ${(item.median * 100).toFixed(1)}% |`);
    lines.push('');
  }
  fs.writeFileSync(path.join(folder, 'REPORT.md'), lines.join('\n'));
  console.log(`${id}: ${total} fotogrammi sospetti. Rapporto e immagini in ${path.relative(ROOT, folder)}`);
}

if (require.main === module) main().catch(error => { console.error(error); process.exit(1); });
module.exports = { animationCells, cellShares, suspects };
