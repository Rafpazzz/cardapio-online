#!/usr/bin/env node
/**
 * Gera modelos 3D (.glb) estilizados dos pratos de teste, sem nenhuma dependência.
 *
 *   node imagens-teste/ferramentas/gerar-modelos.js
 *
 * Os modelos são montados com formas simples (caixas, cilindros e esferas) e cores sólidas: servem para
 * demonstrar o visualizador 3D/AR do MVP, não são escaneamentos reais dos pratos. Para um resultado
 * realista, substitua por modelos escaneados (veja o LEIA-ME.md desta pasta).
 *
 * Saída: imagens-teste/modelos/*.glb  (a geração é determinística: sempre o mesmo resultado)
 */
const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------- aleatório determinístico
function aleatorio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- formas básicas (espaço local)
function caixa() {
  const p = [], n = [], i = [];
  const faces = [
    { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] },
    { n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0] }, { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] },
    { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
  ];
  for (const f of faces) {
    const base = p.length / 3;
    for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      for (let k = 0; k < 3; k++) p.push(0.5 * (f.n[k] + su * f.u[k] + sv * f.v[k]));
      n.push(...f.n);
    }
    i.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  return { p, n, i };
}

/** Tronco de cone/cilindro ao longo de Y (de -0.5 a 0.5 de altura), com tampas. */
function cilindro(raioTopo, raioBase, seg = 28) {
  const p = [], n = [], i = [];
  const h = 1;
  for (let s = 0; s <= seg; s++) {
    const a = (s / seg) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
    const nl = Math.hypot(h, raioBase - raioTopo);
    const nv = [(c * h) / nl, (raioBase - raioTopo) / nl, (sn * h) / nl];
    p.push(c * raioBase, -0.5, sn * raioBase); n.push(...nv);
    p.push(c * raioTopo, 0.5, sn * raioTopo); n.push(...nv);
  }
  for (let s = 0; s < seg; s++) {
    const a = s * 2;
    i.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  for (const [y, r, ny] of [[0.5, raioTopo, 1], [-0.5, raioBase, -1]]) {
    const centro = p.length / 3;
    p.push(0, y, 0); n.push(0, ny, 0);
    for (let s = 0; s <= seg; s++) {
      const a = (s / seg) * Math.PI * 2;
      p.push(Math.cos(a) * r, y, Math.sin(a) * r); n.push(0, ny, 0);
    }
    for (let s = 0; s < seg; s++) {
      if (ny > 0) i.push(centro, centro + s + 2, centro + s + 1);
      else i.push(centro, centro + s + 1, centro + s + 2);
    }
  }
  return { p, n, i };
}

/** Esfera de raio 1 (use a escala para virar elipsoide). */
function esfera(seg = 20, aneis = 12) {
  const p = [], n = [], i = [];
  for (let r = 0; r <= aneis; r++) {
    const phi = (r / aneis) * Math.PI;
    for (let s = 0; s <= seg; s++) {
      const th = (s / seg) * Math.PI * 2;
      const x = Math.sin(phi) * Math.cos(th), y = Math.cos(phi), z = Math.sin(phi) * Math.sin(th);
      p.push(x, y, z); n.push(x, y, z);
    }
  }
  for (let r = 0; r < aneis; r++) {
    for (let s = 0; s < seg; s++) {
      const a = r * (seg + 1) + s, b = a + seg + 1;
      i.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  return { p, n, i };
}

// ---------------------------------------------------------------- cena: junta formas por material
class Cena {
  constructor() { this.materiais = new Map(); this.formas = { caixa: caixa(), esfera: esfera() }; }

  material(nome, cor, rugosidade = 0.7, metal = 0) { this.materiais.set(nome, { cor, rugosidade, metal, p: [], n: [], i: [] }); return nome; }

  /** Acrescenta uma forma, com escala, rotação (rad, ordem Z·Y·X) e posição. */
  add(material, forma, { pos = [0, 0, 0], rot = [0, 0, 0], esc = [1, 1, 1] } = {}) {
    const m = this.materiais.get(material);
    const g = typeof forma === 'string' ? this.formas[forma] : forma;
    const [rx, ry, rz] = rot;
    const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry), cz = Math.cos(rz), sz = Math.sin(rz);
    const gira = ([x, y, z]) => {
      let a = y * cx - z * sx, b = y * sx + z * cx; y = a; z = b; // X
      a = x * cy + z * sy; b = -x * sy + z * cy; x = a; z = b; // Y
      a = x * cz - y * sz; b = x * sz + y * cz; x = a; y = b; // Z
      return [x, y, z];
    };
    const base = m.p.length / 3;
    for (let k = 0; k < g.p.length; k += 3) {
      const v = gira([g.p[k] * esc[0], g.p[k + 1] * esc[1], g.p[k + 2] * esc[2]]);
      m.p.push(v[0] + pos[0], v[1] + pos[1], v[2] + pos[2]);
      const nv = gira([g.n[k] / esc[0], g.n[k + 1] / esc[1], g.n[k + 2] / esc[2]]);
      const l = Math.hypot(...nv) || 1;
      m.n.push(nv[0] / l, nv[1] / l, nv[2] / l);
    }
    for (const idx of g.i) m.i.push(base + idx);
  }
}

// ---------------------------------------------------------------- escrita do .glb
/**
 * Põe o modelo no tamanho real (em metros, que é a unidade do glTF e do AR), centrado em X/Z e com a base em y = 0,
 * para o prato aparecer sobre a mesa do cliente no tamanho certo. `medidas` informa a largura OU a altura real.
 */
function ajustarAoTamanhoReal(cena, { largura, altura }) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (const [, m] of cena.materiais) {
    for (let k = 0; k < m.p.length; k += 3) for (let c = 0; c < 3; c++) { min[c] = Math.min(min[c], m.p[k + c]); max[c] = Math.max(max[c], m.p[k + c]); }
  }
  const fator = largura ? largura / Math.max(max[0] - min[0], max[2] - min[2]) : altura / (max[1] - min[1]);
  const centro = [(min[0] + max[0]) / 2, min[1], (min[2] + max[2]) / 2];
  for (const [, m] of cena.materiais) {
    for (let k = 0; k < m.p.length; k += 3) for (let c = 0; c < 3; c++) m.p[k + c] = (m.p[k + c] - centro[c]) * fator;
  }
}

function escreverGlb(cena, arquivo, medidas) {
  ajustarAoTamanhoReal(cena, medidas);
  const partes = [];
  let deslocamento = 0;
  const bufferViews = [], accessors = [], primitivas = [], materiais = [];

  const empurra = (buffer, alvo) => {
    const pad = (4 - (buffer.length % 4)) % 4;
    const b = pad ? Buffer.concat([buffer, Buffer.alloc(pad)]) : buffer;
    bufferViews.push({ buffer: 0, byteOffset: deslocamento, byteLength: buffer.length, target: alvo });
    partes.push(b);
    deslocamento += b.length;
    return bufferViews.length - 1;
  };

  for (const [, m] of cena.materiais) {
    if (m.i.length === 0) continue;
    const pos = new Float32Array(m.p), nor = new Float32Array(m.n);
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let k = 0; k < pos.length; k += 3) for (let c = 0; c < 3; c++) { min[c] = Math.min(min[c], pos[k + c]); max[c] = Math.max(max[c], pos[k + c]); }
    const grande = m.p.length / 3 > 65535;
    const idx = grande ? new Uint32Array(m.i) : new Uint16Array(m.i);

    const aPos = accessors.push({ bufferView: empurra(Buffer.from(pos.buffer), 34962), componentType: 5126, count: pos.length / 3, type: 'VEC3', min, max }) - 1;
    const aNor = accessors.push({ bufferView: empurra(Buffer.from(nor.buffer), 34962), componentType: 5126, count: nor.length / 3, type: 'VEC3' }) - 1;
    const aIdx = accessors.push({ bufferView: empurra(Buffer.from(idx.buffer), 34963), componentType: grande ? 5125 : 5123, count: idx.length, type: 'SCALAR' }) - 1;
    materiais.push({ pbrMetallicRoughness: { baseColorFactor: [...m.cor, 1], metallicFactor: m.metal, roughnessFactor: m.rugosidade } });
    primitivas.push({ attributes: { POSITION: aPos, NORMAL: aNor }, indices: aIdx, material: materiais.length - 1 });
  }

  const gltf = {
    asset: { version: '2.0', generator: 'gerar-modelos.js (cardapio-online, modelos de teste)' },
    scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0 }], meshes: [{ primitives: primitivas }],
    materials: materiais, accessors, bufferViews, buffers: [{ byteLength: deslocamento }],
  };
  let json = Buffer.from(JSON.stringify(gltf));
  json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
  const bin = Buffer.concat(partes);

  const total = 12 + 8 + json.length + 8 + bin.length;
  const cab = Buffer.alloc(12); cab.writeUInt32LE(0x46546c67, 0); cab.writeUInt32LE(2, 4); cab.writeUInt32LE(total, 8);
  const cj = Buffer.alloc(8); cj.writeUInt32LE(json.length, 0); cj.writeUInt32LE(0x4e4f534a, 4);
  const cb = Buffer.alloc(8); cb.writeUInt32LE(bin.length, 0); cb.writeUInt32LE(0x004e4942, 4);
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  fs.writeFileSync(arquivo, Buffer.concat([cab, cj, json, cb, bin]));
  return total;
}

// ---------------------------------------------------------------- os pratos
const PI = Math.PI;

function prato(cena, mat, y = 0) {
  cena.add(mat, cilindro(0.95, 0.68, 40), { pos: [0, y, 0], esc: [1, 0.07, 1] });
  cena.add(mat, cilindro(0.62, 0.62, 40), { pos: [0, y + 0.036, 0], esc: [1, 0.012, 1] });
}

function pratoFeito() {
  const r = aleatorio(11), c = new Cena();
  const porcelana = c.material('porcelana', [0.9, 0.91, 0.9], 0.25);
  const arroz = c.material('arroz', [1, 0.97, 0.82], 0.9);
  const feijao = c.material('feijao', [0.26, 0.12, 0.06], 0.6);
  const feijaoClaro = c.material('feijaoClaro', [0.4, 0.2, 0.09], 0.5);
  const carne = c.material('carne', [0.55, 0.3, 0.14], 0.8);
  const grelha = c.material('grelha', [0.27, 0.13, 0.06], 0.8);
  const fritaA = c.material('fritaA', [0.96, 0.76, 0.27], 0.7);
  const fritaB = c.material('fritaB', [0.88, 0.62, 0.2], 0.7);
  const folha = c.material('folha', [0.2, 0.6, 0.2], 0.7);
  const tomate = c.material('tomate', [0.85, 0.15, 0.1], 0.5);
  const cenoura = c.material('cenoura', [0.95, 0.5, 0.1], 0.6);

  prato(c, porcelana);
  c.add(arroz, 'esfera', { pos: [-0.12, 0.05, 0.12], esc: [0.34, 0.2, 0.3] });
  for (let k = 0; k < 26; k++) { // grãos de arroz
    const a = r() * PI * 2, d = Math.sqrt(r()) * 0.3;
    c.add(arroz, 'esfera', { pos: [-0.12 + Math.cos(a) * d, 0.17 + 0.03 * (1 - d / 0.3), 0.12 + Math.sin(a) * d * 0.88], rot: [r() * 3, r() * 3, r() * 3], esc: [0.045, 0.02, 0.02] });
  }
  c.add(feijao, 'esfera', { pos: [0.3, 0.045, 0.1], esc: [0.3, 0.14, 0.32] });
  for (let k = 0; k < 34; k++) { // grãos de feijão
    const a = r() * PI * 2, d = Math.sqrt(r()) * 0.27;
    c.add(feijaoClaro, 'esfera', { pos: [0.3 + Math.cos(a) * d, 0.12 + 0.02 * (1 - d / 0.27), 0.1 + Math.sin(a) * d * 1.05], esc: [0.04, 0.028, 0.03] });
  }
  c.add(carne, 'caixa', { pos: [0.02, 0.1, -0.38], rot: [0, 0.12, 0], esc: [0.62, 0.09, 0.3] });
  for (let k = -2; k <= 2; k++) c.add(grelha, 'caixa', { pos: [0.02 + k * 0.1, 0.148, -0.38], rot: [0, 0.12 + 0.6, 0], esc: [0.03, 0.01, 0.3] });
  for (let k = 0; k < 9; k++) { // batata frita
    c.add(k % 2 ? fritaA : fritaB, 'caixa', { pos: [-0.62 + r() * 0.1, 0.07 + (k % 3) * 0.045, -0.2 + k * 0.075], rot: [r() * 0.2, 0.5 + r() * 0.5, r() * 0.3], esc: [0.06, 0.05, 0.36] });
  }
  for (let k = 0; k < 7; k++) { // salada: folhas, tomate e cenoura
    c.add(folha, 'esfera', { pos: [-0.2 + k * 0.1, 0.08, 0.6 + (k % 2) * 0.05], rot: [0, r() * 3, 0.2], esc: [0.1, 0.02, 0.075] });
  }
  for (let k = 0; k < 3; k++) c.add(tomate, cilindro(0.5, 0.5, 20), { pos: [-0.05 + k * 0.16, 0.115, 0.6], esc: [0.075, 0.025, 0.075] });
  for (let k = 0; k < 5; k++) c.add(cenoura, 'caixa', { pos: [0.1 + k * 0.045, 0.105, 0.7], rot: [0, r(), 0], esc: [0.03, 0.02, 0.1] });
  return c;
}

function lasanha() {
  const r = aleatorio(23), c = new Cena();
  const porcelana = c.material('porcelana', [0.9, 0.91, 0.9], 0.25);
  const massa = c.material('massa', [0.96, 0.85, 0.52], 0.8);
  const molho = c.material('molho', [0.62, 0.14, 0.07], 0.6);
  const queijo = c.material('queijo', [0.99, 0.9, 0.55], 0.6);
  const dourado = c.material('dourado', [0.72, 0.4, 0.13], 0.7);
  const manjericao = c.material('manjericao', [0.15, 0.55, 0.18], 0.6);

  prato(c, porcelana);
  let y = 0.045;
  for (let camada = 0; camada < 3; camada++) {
    const sobra = (r() - 0.5) * 0.03;
    c.add(massa, 'caixa', { pos: [sobra, y + 0.03, 0], rot: [0, (r() - 0.5) * 0.04, 0], esc: [0.96, 0.06, 0.58] });
    y += 0.06;
    c.add(molho, 'caixa', { pos: [-sobra, y + 0.03, 0.01], esc: [0.99, 0.06, 0.6] }); // o molho "escorre" pelas bordas
    y += 0.06;
  }
  c.add(massa, 'caixa', { pos: [0, y + 0.03, 0], esc: [0.96, 0.06, 0.58] });
  y += 0.06;
  c.add(queijo, 'caixa', { pos: [0, y + 0.02, 0], esc: [0.98, 0.04, 0.6] });
  y += 0.04;
  for (let k = 0; k < 9; k++) {
    c.add(dourado, 'caixa', { pos: [(r() - 0.5) * 0.8, y + 0.006, (r() - 0.5) * 0.45], rot: [0, r() * 3, 0], esc: [0.1 + r() * 0.12, 0.014, 0.08 + r() * 0.1] });
  }
  for (let k = 0; k < 3; k++) c.add(manjericao, 'esfera', { pos: [-0.2 + k * 0.22, y + 0.03, (k % 2) * 0.1 - 0.05], rot: [0.3, k, 0.25], esc: [0.1, 0.014, 0.065] });
  return c;
}

function fritas() {
  const r = aleatorio(5), c = new Cena();
  const copo = c.material('copo', [0.82, 0.1, 0.1], 0.5);
  const faixa = c.material('faixa', [0.97, 0.97, 0.95], 0.5);
  const frita = [
    c.material('fritaA', [0.98, 0.8, 0.28], 0.7),
    c.material('fritaB', [0.92, 0.68, 0.22], 0.7),
    c.material('fritaC', [0.99, 0.86, 0.42], 0.7),
  ];
  const raio = (y) => 0.3 + (0.15 * (y + 0.35)) / 0.7; // raio do copo na altura y (y de -0.35 a 0.35)
  c.add(copo, cilindro(0.45, 0.3, 36), { pos: [0, 0, 0], esc: [1, 0.7, 1] });
  c.add(faixa, cilindro(raio(0.12) + 0.006, raio(-0.08) + 0.006, 36), { pos: [0, 0.02, 0], esc: [1, 0.2, 1] });
  for (let k = 0; k < 44; k++) {
    const a = r() * PI * 2, d = Math.sqrt(r()) * 0.34;
    const inclina = (d / 0.34) * 0.35;
    c.add(frita[k % 3], 'caixa', {
      pos: [Math.cos(a) * d, 0.5 + r() * 0.12, Math.sin(a) * d],
      rot: [Math.sin(a) * inclina + (r() - 0.5) * 0.12, r() * PI, -Math.cos(a) * inclina + (r() - 0.5) * 0.12],
      esc: [0.062, 0.62 + r() * 0.12, 0.062],
    });
  }
  return c;
}

function macacheiraFrita() {
  const r = aleatorio(7), c = new Cena();
  const porcelana = c.material('porcelana', [0.9, 0.91, 0.9], 0.25);
  const pau = [c.material('macA', [0.95, 0.7, 0.24], 0.7), c.material('macB', [0.88, 0.6, 0.18], 0.7), c.material('macC', [0.98, 0.78, 0.36], 0.7)];
  const molho = c.material('molho', [0.9, 0.45, 0.4], 0.5);
  const potinho = c.material('potinho', [0.4, 0.55, 0.75], 0.3);

  prato(c, porcelana);
  let n = 0;
  for (let camada = 0; camada < 4; camada++) {
    const qtd = 7 - camada;
    for (let k = 0; k < qtd; k++) {
      const giro = camada % 2 ? PI / 2 : 0;
      const deslocamento = (k - (qtd - 1) / 2) * 0.17;
      c.add(pau[n++ % 3], 'caixa', {
        pos: camada % 2 ? [-0.1 + (r() - 0.5) * 0.08, 0.1 + camada * 0.08 + r() * 0.01, deslocamento] : [-0.1 + deslocamento, 0.1 + camada * 0.08 + r() * 0.01, (r() - 0.5) * 0.08],
        rot: [0, giro + (r() - 0.5) * 0.3, (r() - 0.5) * 0.1],
        esc: [0.11 + r() * 0.02, 0.085, 0.62 + r() * 0.1],
      });
    }
  }
  c.add(potinho, cilindro(0.5, 0.36, 28), { pos: [0.66, 0.1, 0.5], esc: [0.3, 0.14, 0.3] });
  c.add(molho, cilindro(0.5, 0.5, 28), { pos: [0.66, 0.165, 0.5], esc: [0.26, 0.01, 0.26] });
  return c;
}

const saida = path.resolve(__dirname, '..', 'modelos');
// tamanho real aproximado de cada item (metros): prato raso ~26 cm; copo de fritas ~15 cm de altura
const modelos = {
  'macacheira-frita.glb': [macacheiraFrita, { largura: 0.22 }],
  'fritas.glb': [fritas, { altura: 0.15 }],
  'lasanha-bolonhesa.glb': [lasanha, { largura: 0.24 }],
  'prato-feito.glb': [pratoFeito, { largura: 0.27 }],
};
for (const [arquivo, [montar, medidas]] of Object.entries(modelos)) {
  const bytes = escreverGlb(montar(), path.join(saida, arquivo), medidas);
  console.log(`${arquivo.padEnd(24)} ${(bytes / 1024).toFixed(0)} KB`);
}
