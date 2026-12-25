import { readFileSync, statSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTTextureWebP, KHRMaterialsUnlit, KHRMaterialsEmissiveStrength } from '@gltf-transform/extensions'
import { weld, simplify, meshopt, prune, dedup } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'
await MeshoptEncoder.ready; await MeshoptSimplifier.ready
const [out, ...only] = process.argv.slice(2)
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const settings = {
  Horz: { ratio: 0.42, error: 0.0016, big: 2048, small: 512 },
  Mirh: { ratio: 0.36, error: 0.0016, big: 2048, small: 384 },
  Zor: { ratio: 0.5, error: 0.0008, big: 1024, small: 512 },
}
async function pack(name) {
  const set = settings[name], j = JSON.parse(readFileSync(`../raw/${name}.json`, 'utf8')), bin = readFileSync(`../raw/${name}.bin`)
  const doc = new Document(); doc.createExtension(EXTTextureWebP).setRequired(true); const buffer = doc.createBuffer(), scene = doc.createScene(name)
  const unlitExt = doc.createExtension(KHRMaterialsUnlit), strengthExt = doc.createExtension(KHRMaterialsEmissiveStrength)
  const pictures = new Map(), materials = new Map()
  async function picture(file) {
    if (pictures.has(file)) return pictures.get(file)
    const src = /^MirhStorm/.test(file) ? sharp(`../raw/${file}.png`).flatten({ background: '#000' }) : sharp(`../raw/${file}.png`).removeAlpha(), meta = await src.metadata()
    const big = /Colors$|Glow$|Picture/.test(file) && /^(HorzColors|HorzGlow|MirhGround|Zor(Deep|Rooms|Belt))/.test(file)
    const limit = big ? set.big : /Atlas/.test(file) ? 1024 : set.small
    const data = await src.resize({ width: Math.min(limit, meta.width), height: Math.min(limit, meta.height), fit: 'inside', withoutEnlargement: true }).webp({ quality: big ? 72 : 76, effort: 6 }).toBuffer()
    const t = doc.createTexture(file).setImage(new Uint8Array(data)).setMimeType('image/webp')
    pictures.set(file, t); return t
  }
  const repeat = (info, wrap) => { const w = (x) => (x === 'Clamp' ? 33071 : 10497), [u, v] = (wrap || 'Repeat Repeat').split(' '); info?.setWrapS(w(u)).setWrapT(w(v)) }
  async function material(key) {
    if (materials.has(key)) return materials.get(key)
    const s = j.materials[key], m = doc.createMaterial(key), glow = /_EMISSION/.test(s.keywords), em = (s._EmissionColor || [0, 0, 0, 0]).map((v) => (/^MirhStorm/.test(key) ? v * 0.85 : v)), power = Math.max(em[0], em[1], em[2], 1e-6)
    const base = s._BaseColor, black = base[0] + base[1] + base[2] < 0.02
    m.setDoubleSided(s._Cull === 0)
    if (s._Surface === 1 && s._Blend === 0) { // a dark see-through sheet
      m.setBaseColorFactor([0, lin(base[1]), lin(base[2]), base[3]]).setAlphaMode('BLEND').setExtension('KHR_materials_unlit', unlitExt.createUnlit()).setExtras({ order: s.queue })
    } else if (black && glow) { // only light, no surface
      m.setBaseColorFactor([em[0] / power, em[1] / power, em[2] / power, 1]).setExtension('KHR_materials_unlit', unlitExt.createUnlit())
      if (s._EmissionMap) { m.setBaseColorTexture(await picture(s._EmissionMap)); repeat(m.getBaseColorTextureInfo(), s._EmissionMap_wrap) }
      if (s._Surface === 1) m.setAlphaMode('BLEND')
      m.setExtras({ power, order: s.queue, ...(s._Surface === 1 ? { add: 1 } : {}) })
    } else {
      const bare = !s._BaseMap || /^Grime/.test(s._BaseMap)
      const dirt = bare && s._BaseMap ? 0.8 : 1
      m.setBaseColorFactor([lin(base[0]) * dirt, lin(base[1]) * dirt, lin(base[2]) * dirt, 1]).setMetallicFactor(s._Metallic).setRoughnessFactor(s._Smoothness === 1 ? 0.8 : 1 - s._Smoothness * 0.75)
      if (!bare) { m.setBaseColorTexture(await picture(s._BaseMap)); repeat(m.getBaseColorTextureInfo(), s._BaseMap_wrap) }
      if (glow) {
        m.setEmissiveFactor([em[0] / power, em[1] / power, em[2] / power]).setExtension('KHR_materials_emissive_strength', strengthExt.createEmissiveStrength().setEmissiveStrength(power))
        if (s._EmissionMap) { m.setEmissiveTexture(await picture(s._EmissionMap)); repeat(m.getEmissiveTextureInfo(), s._EmissionMap_wrap) }
      }
    }
    materials.set(key, m); return m
  }
  // group: Globe turns, Scan is Zor's line of light, Rest stands still
  const groups = new Map()
  for (const p of j.parts) {
    if (/Bolt|SkullAwake/.test(p.name)) continue
    const g = p.globe ? 'Globe' : /Scan Line/.test(p.name) ? 'Scan' : 'Rest', k = `${g}|${p.mat}`
    if (!groups.has(k)) groups.set(k, { g, mat: p.mat, parts: [] })
    groups.get(k).parts.push(p)
  }
  // The globe's place, mirrored in x.
  const M = j.globe.map((v, i) => v * ((i % 4 === 0 ? -1 : 1) * (Math.floor(i / 4) === 0 ? -1 : 1)))
  const nodes = {}
  for (const n of ['Globe', 'Scan', 'Rest']) { nodes[n] = doc.createNode(n); if (n !== 'Rest') nodes[n].setMatrix(M) }
  const inv = (m, x, y, z, w) => { // the globe has no scale, so turning back is easy
    if (w) { x -= m[12]; y -= m[13]; z -= m[14] }
    return [m[0] * x + m[1] * y + m[2] * z, m[4] * x + m[5] * y + m[6] * z, m[8] * x + m[9] * y + m[10] * z]
  }
  let scan = null
  for (const { g, mat, parts } of groups.values()) {
    const points = parts.reduce((a, p) => a + p.points, 0), count = parts.reduce((a, p) => a + p.index, 0)
    const pos = new Float32Array(points * 3), nor = new Float32Array(points * 3), uv = new Float32Array(points * 2), idx = new Uint32Array(count)
    let a = 0, b = 0
    for (const p of parts) {
      const f = (off, len) => new Float32Array(bin.buffer.slice(bin.byteOffset + off, bin.byteOffset + off + len * 4))
      pos.set(f(p.at, p.points * 3), a * 3); nor.set(f(p.at + p.points * 12, p.points * 3), a * 3); uv.set(f(p.at + p.points * 24, p.points * 2), a * 2)
      const at = p.at + p.points * 32
      for (let i = 0; i < p.index; i++) idx[b + i] = bin.readInt32LE(at + i * 4) + a
      a += p.points; b += p.index
    }
    if (g === 'Scan') {
      for (let i = 0; i < points; i++) { pos.set(inv(M, pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], 1), i * 3); nor.set(inv(M, nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2], 0), i * 3) }
      scan ??= { x: [Infinity, -Infinity], z: [Infinity, -Infinity] }
      for (let i = 0; i < points; i++) for (const [k, o] of [['x', 0], ['z', 2]]) { scan[k][0] = Math.min(scan[k][0], pos[i * 3 + o]); scan[k][1] = Math.max(scan[k][1], pos[i * 3 + o]) }
    }
    const m = await material(mat)
    const prim = doc.createPrimitive().setMaterial(m).setIndices(doc.createAccessor().setType('SCALAR').setArray(idx).setBuffer(buffer))
      .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(pos).setBuffer(buffer))
    if (!m.getExtension('KHR_materials_unlit')) prim.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(nor).setBuffer(buffer))
    if (m.getBaseColorTexture() || m.getEmissiveTexture()) prim.setAttribute('TEXCOORD_0', doc.createAccessor().setType('VEC2').setArray(uv).setBuffer(buffer))
    nodes[g].addChild(doc.createNode(mat).setMesh(doc.createMesh(mat).addPrimitive(prim)))
  }
  for (const n of Object.values(nodes)) if (n.listChildren().length) scene.addChild(n)
  if (scan) console.log(name, 'scan bounds', JSON.stringify(scan))
  const tris = () => doc.getRoot().listMeshes().reduce((s, m) => s + m.listPrimitives()[0].getIndices().getCount() / 3, 0)
  const before = tris()
  await doc.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: set.ratio, error: set.error }), dedup(), prune(), meshopt({ encoder: MeshoptEncoder, level: 'high' }))
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
  const file = `${out}/planet-${name.toLowerCase()}.glb`
  await io.write(file, doc)
  const pics = [...pictures.values()].reduce((s, t) => s + (t.getImage()?.byteLength || 0), 0)
  console.log(name, 'triangles', before, '->', tris(), 'draws', groups.size, 'KB', Math.round(statSync(file).size / 1024), 'of which pictures', Math.round(pics / 1024), 'ext', doc.getRoot().listExtensionsUsed().map((e) => e.extensionName).join(' '))
}
await Promise.all((only.length ? only : ['Horz', 'Mirh', 'Zor']).map(pack))
