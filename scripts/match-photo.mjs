// Decides which product or service a photo belongs to, from its folder and file name.
// When a name is unclear it returns null, so the photo is listed instead of guessed.

// Other names people use for the same item.
const aliases = {
  'shade-nets': ['shade net', 'agro net', 'green net'],
  'honey-comb-cooling-pad': ['cooling pad', 'cellulose pad', 'honeycomb', 'honey comb', 'evaporative pad'],
  'industrial-exhaust-fan': ['exhaust fan', 'exhaust'],
  'axial-fan': ['circulation fan', 'air circulator', 'axial'],
  'uv-polyhouse-film': ['uv film', 'polyhouse film', 'polyhouse sheet', 'poly house sheet', 'uv sheet', 'greenhouse film', 'greenhouse sheet', 'polyfilm'],
  'mulch-films': ['mulching', 'mulch sheet', 'mulch'],
  'bio-degradable-mulch-film': ['bio degradable mulch', 'biodegradable film', 'degradable mulch', 'bio mulch'],
  'insect-proof-net': ['insect net', 'insect proof', 'anti insect net'],
  'crop-supporting-net': ['crop support', 'support net', 'creeper net', 'trellis net'],
  'anti-hail-net': ['hail net', 'anti hail'],
  'shade-net-stitching-rope': ['stitching rope', 'stitching thread', 'net rope', 'net thread', 'shade net rope', 'shade net thread'],
  'banana-bunch-cover': ['banana cover', 'bunch cover', 'banana skirting bag', 'skirting bag', 'banana bag'],
  'fruit-cover': ['fruit bag', 'fruit cover'],
  'aluminum-channel': ['aluminum profile', 'c channel', 'channel'],
  'zig-zag-spring': ['spring', 'spring wire'],
  fasteners: ['fastener'],
  'sheet-fixing-tape': ['fixing tape', 'repair tape', 'poly tape'],
  'seedling-tray': ['pro tray', 'nursery tray', 'cell tray', 'germination tray'],
  'hydroponics-tray': ['hydroponic tray', 'nft', 'nft channel'],
  'hydroponics-accessories': ['hydroponic accessory', 'hydroponic accessorie', 'net cup', 'net pot'],
  'coco-peat': ['cocopit', 'coco pith', 'coir pith', 'coir peat', 'coco block'],
  'vermi-bed': ['vermi compost bed', 'vermi bag'],
  'azolla-beds': ['azolla'],
  'pond-liners': ['pond liner', 'pond sheet', 'farm pond', 'geomembrane'],
  'plastic-pots': ['pot'],
  'decorative-grow-bag': ['decorative bag', 'fancy grow bag'],
  'bw-grow-bags': ['bw grow bag', 'white grow bag'],
  'rectangular-poly-bag-bw': ['rectangular bag', 'rectangular grow bag', 'bw poly bag', 'poly bag bw', 'grow slab'],
  'nursery-bags': ['nursery bag', 'poly bag', 'nursery cover'],
  'hdpe-grow-bag-roll': ['grow bag roll'],
  'hdpe-grow-bags': ['green grow bag', 'grow bag'],
  'mist-chamber-sheet': ['mist sheet'],
  'greenhouse-accessories': ['polyhouse accessorie', 'polyhouse accessory', 'greenhouse accessory'],
  fogger: ['mister', 'fogging'],
  dripper: ['drip', 'drip irrigation'],
  'polyhouse-construction': ['polyhouse', 'poly house'],
  'poly-carbonate-solar-dryer': ['polycarbonate dryer', 'polycarbonate solar dryer'],
  'hydroponics-setup': ['hydroponic setup', 'hydroponic system'],
}

// If one of these is left over, the name is about a product we did not recognise.
const goods = new Set(['fan', 'net', 'bag', 'rope', 'film', 'sheet', 'tray', 'pad', 'cover', 'tape', 'pipe', 'light', 'pump', 'motor', 'clip'])

const squash = (w) => w.join('')

export function words(text) {
  return text
    .toLowerCase()
    .replace(/\b(black|b)\s*([/&_+-]|and)?\s*(white|w)\b/g, ' bw ')
    .replace(/alumin(i?)um/g, 'aluminum')
    .replace(/azola/g, 'azolla')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w) => (w.length > 3 && !w.endsWith('ss') ? w.replace(/s$/, '') : w))
}

/** Where the phrase sits as whole words, joined or spaced: "cocopeat" and "coco peat" are the same. */
function findTogether(text, phrase) {
  const target = squash(phrase)
  for (let i = 0; i < text.length; i++) {
    let joined = ''
    for (let j = i; j < text.length && joined.length < target.length; j++) {
      joined += text[j]
      if (joined === target) return { from: i, to: j }
    }
  }
  return null
}

function best(text, targets) {
  let found = null
  for (const target of targets)
    for (const name of [target.slug.replaceAll('-', ' '), ...(aliases[target.slug] ?? [])]) {
      const phrase = words(name)
      const together = findTogether(text, phrase)
      if (!together && !phrase.every((w) => text.includes(w))) continue
      const key = squash(phrase)
      // Names written together beat the same words scattered about.
      const score = key.length + (together ? 0.5 : 0)
      if (!found || score > found.score) found = { target, key, score, together }
    }
  return found
}

function match(name, targets) {
  const text = words(name)
  const product = best(text, targets.filter((t) => t.kind === 'products'))
  const service = best(text, targets.filter((t) => t.kind === 'services'))
  if (service?.together && (!product || service.key.includes(product.key))) {
    const rest = text.filter((_, i) => i < service.together.from || i > service.together.to)
    if (product || !rest.some((w) => goods.has(w))) return service.target
    return null
  }
  return product?.target ?? null
}

/** File name first, then file name with its folder, then each folder outwards. */
export function matchPath(relative, targets) {
  const [file, ...folders] = relative.replace(/\.[^.]+$/, '').split(/[\\/]/).reverse()
  const tries = [file, ...(folders.length ? [`${folders[0]} ${file}`] : []), ...folders]
  for (const name of tries) {
    const target = match(name, targets)
    if (target) return target
  }
  return null
}
