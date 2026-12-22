export type CatalogueType = { name: string; description?: string; specs?: string }

export type CatalogueProduct = {
  slug: string
  name: string
  description: string
  types: CatalogueType[]
}

/**
 * Every product and type offered on the quotation page. Names and descriptions
 * match the product pages; tests/quotation.spec.ts checks that they stay in step.
 */
export const catalogue: CatalogueProduct[] = [
  {
    slug: 'shade-nets',
    name: 'Shade Nets',
    description: 'High-quality shade nets for various agricultural applications',
    types: [
      { name: '35% Shade', description: 'Light protection, ideal for nurseries and delicate plants', specs: 'GSM: 130, Width: 3m' },
      { name: '50% Shade', description: 'Balanced protection for most agricultural applications', specs: 'GSM: 130, Width: 3m' },
      { name: '75% Shade', description: 'High protection for sensitive crops and extreme climates', specs: 'GSM: 130, Width: 3m' },
      { name: '90% Shade', description: 'Maximum protection for very sensitive plants and storage' },
    ],
  },
  {
    slug: 'mulch-films',
    name: 'Mulch Films',
    description: 'Premium mulch films for better crop yield and weed control',
    types: [
      { name: 'Black Mulch', description: 'Controls weed growth and maintains soil moisture. Perfect for most crops.', specs: 'Thickness: 25 micron, Width: 1.2m' },
      { name: 'Silver Mulch', description: 'Reflects light to improve plant growth and repels insects naturally.', specs: 'Thickness: 25 micron, Width: 1.2m' },
      { name: 'Transparent Mulch', description: 'Allows light penetration while protecting soil and conserving moisture.' },
    ],
  },
  {
    slug: 'greenhouse-accessories',
    name: 'Greenhouse Accessories',
    description: 'Essential accessories for greenhouse construction and maintenance',
    types: [
      { name: 'Clips' },
      { name: 'Springs' },
      { name: 'Profiles' },
      { name: 'Fasteners' },
    ],
  },
  {
    slug: 'pond-liners',
    name: 'Pond Liners',
    description: 'Durable pond liners for water storage and management',
    types: [
      { name: 'HDPE Liners' },
      { name: 'LDPE Liners' },
      { name: 'Geomembranes' },
    ],
  },
  {
    slug: 'banana-bunch-cover',
    name: 'Banana Bunch Cover',
    description: 'Protective covers for banana bunches to ensure quality fruit development',
    types: [
      { name: 'Blue Cover', description: 'Standard blue covers for banana bunch protection with UV resistance' },
      { name: 'White Cover', description: 'Reflective white covers that provide cooling effect for bananas' },
      { name: 'Perforated Cover', description: 'Breathable perforated covers allowing air circulation' },
    ],
  },
  {
    slug: 'fruit-cover',
    name: 'Fruit Cover',
    description: 'Specialized covers for protecting various fruits during growth',
    types: [
      { name: 'Paper Bags', description: 'Biodegradable paper bags for organic fruit protection' },
      { name: 'Non-Woven Covers', description: 'Breathable non-woven fabric covers for delicate fruits' },
      { name: 'Mesh Covers', description: 'Fine mesh covers protecting against insects and birds' },
    ],
  },
  {
    slug: 'insect-proof-net',
    name: 'Insect Proof Net',
    description: 'Fine mesh nets providing protection against insects and pests',
    types: [
      { name: '40 Mesh', description: 'Coarse mesh for protection against larger insects and birds' },
      { name: '50 Mesh', description: 'Medium mesh ideal for most common agricultural pests' },
      { name: '80 Mesh', description: 'Fine mesh for maximum protection against small insects like aphids' },
    ],
  },
  {
    slug: 'crop-supporting-net',
    name: 'Crop Supporting Net',
    description: 'Strong support nets for climbing crops and heavy fruits',
    types: [
      { name: 'Climbing Support', description: 'Vertical support nets for climbing plants like beans and peas' },
      { name: 'Fruit Support', description: 'Heavy-duty nets to support weight of melons and large fruits' },
      { name: 'Vine Training', description: 'Training nets for grape vines and other climbing crops' },
    ],
  },
  {
    slug: 'hdpe-grow-bags',
    name: 'HDPE Grow Bags',
    description: 'Durable HDPE grow bags for container gardening and nursery applications',
    types: [
      { name: 'Standard Type', description: 'Standard HDPE grow bags suitable for most container gardening needs' },
      { name: 'Heavy Duty', description: 'Reinforced heavy-duty bags for larger plants and extended use' },
      { name: 'UV Stabilized', description: 'UV-protected bags for outdoor use and long-term durability' },
    ],
  },
  {
    slug: 'nursery-bags',
    name: 'Nursery Bags',
    description: 'Professional nursery bags for seedlings and plant propagation',
    types: [
      { name: 'Small Size', description: 'Compact nursery bags ideal for seedlings and small plants' },
      { name: 'Medium Size', description: 'Medium-sized bags perfect for saplings and growing plants' },
      { name: 'Large Size', description: 'Large capacity bags for mature plants and extended growth' },
    ],
  },
  {
    slug: 'bw-grow-bags',
    name: 'B/W Grow Bags',
    description: 'Black and white grow bags for optimal temperature control',
    types: [
      { name: 'Standard B/W', description: 'Standard black and white bags for temperature regulation' },
      { name: 'Heavy Duty B/W', description: 'Reinforced black and white bags for demanding applications' },
      { name: 'Premium B/W', description: 'Premium quality B/W bags with enhanced durability' },
    ],
  },
  {
    slug: 'hdpe-grow-bag-roll',
    name: 'HDPE Grow Bag Roll',
    description: 'HDPE grow bag rolls for custom sizing and bulk applications',
    types: [
      { name: 'Standard Width', description: 'Standard width HDPE rolls for general-purpose applications' },
      { name: 'Medium Thickness', description: 'Medium thickness rolls balancing strength and flexibility' },
      { name: 'Heavy Gauge', description: 'Heavy gauge rolls for maximum durability and strength' },
    ],
  },
  {
    slug: 'fasteners',
    name: 'Fasteners',
    description: 'High-quality fasteners for greenhouse construction and maintenance',
    types: [
      { name: 'Clips', description: 'Secure clips for fastening greenhouse covering materials' },
      { name: 'Bolts', description: 'Heavy-duty bolts for structural greenhouse assembly' },
      { name: 'Screws', description: 'Corrosion-resistant screws for greenhouse applications' },
    ],
  },
  {
    slug: 'aluminum-channel',
    name: 'Aluminum Channel',
    description: 'Durable aluminum channels for greenhouse structural framework',
    types: [
      { name: 'Standard Profile', description: 'Standard aluminum profiles for general greenhouse framework' },
      { name: 'Heavy Duty', description: 'Reinforced heavy-duty channels for large greenhouse structures' },
      { name: 'Custom Length', description: 'Custom-cut aluminum channels for specific project requirements' },
    ],
  },
  {
    slug: 'zig-zag-spring',
    name: 'Zig Zag Spring',
    description: 'Spring accessories for secure shade net and film installation',
    types: [
      { name: 'Standard Spring', description: 'Standard zig-zag springs for regular shade net installation' },
      { name: 'Heavy Duty Spring', description: 'Heavy-duty springs for high-tension applications' },
      { name: 'Galvanized Spring', description: 'Corrosion-resistant galvanized springs for long-term use' },
    ],
  },
  {
    slug: 'axial-fan',
    name: 'Axial Fan',
    description: 'Efficient axial fans for greenhouse ventilation and air circulation',
    types: [
      { name: 'Small Capacity', description: 'Compact axial fans for small to medium greenhouse spaces' },
      { name: 'Medium Capacity', description: 'Medium capacity fans for optimal air circulation' },
      { name: 'Large Capacity', description: 'High-capacity fans for large commercial greenhouses' },
    ],
  },
  {
    slug: 'industrial-exhaust-fan',
    name: 'Industrial Exhaust Fan',
    description: 'Heavy-duty exhaust fans for large-scale agricultural and industrial use',
    types: [
      { name: 'Standard Duty', description: 'Standard industrial exhaust fans for general applications' },
      { name: 'Heavy Duty', description: 'Heavy-duty fans for continuous operation in demanding environments' },
      { name: 'High Capacity', description: 'High-capacity exhaust systems for large-scale facilities' },
    ],
  },
  {
    slug: 'honey-comb-cooling-pad',
    name: 'Honey-comb Cooling Pad',
    description: 'Evaporative cooling pads for efficient greenhouse temperature control',
    types: [
      { name: 'Standard Thickness', description: 'Standard thickness cooling pads for regular greenhouse cooling' },
      { name: 'Premium Quality', description: 'Premium quality pads with enhanced cooling efficiency' },
      { name: 'Heavy Duty', description: 'Heavy-duty pads for intensive cooling requirements' },
    ],
  },
  {
    slug: 'fogger',
    name: 'Fogger',
    description: 'High-quality fogging systems for greenhouse humidity and cooling control',
    types: [
      { name: 'Low Pressure', description: 'Low pressure fogging systems ideal for small greenhouse applications' },
      { name: 'Medium Pressure', description: 'Medium pressure foggers for balanced humidity and cooling control' },
      { name: 'High Pressure', description: 'High pressure fogging systems for maximum cooling efficiency' },
    ],
  },
  {
    slug: 'dripper',
    name: 'Dripper',
    description: 'Precision drip irrigation systems for efficient water delivery',
    types: [
      { name: 'Inline Dripper', description: 'Inline drippers for uniform water distribution in drip lines' },
      { name: 'Adjustable Dripper', description: 'Adjustable flow drippers for customized irrigation control' },
      { name: 'Pressure Compensating', description: 'Pressure compensating drippers for consistent flow across terrain' },
    ],
  },
  {
    slug: 'mist-chamber-sheet',
    name: 'Mist Chamber Sheet',
    description: 'Specialized sheets for mist propagation chambers and nurseries',
    types: [
      { name: 'Standard Grade', description: 'Standard grade sheets suitable for general mist chamber applications' },
      { name: 'UV Stabilized', description: 'UV stabilized sheets for extended outdoor durability' },
      { name: 'Heavy Duty', description: 'Heavy-duty sheets for intensive propagation chamber use' },
    ],
  },
  {
    slug: 'shade-net-stitching-rope',
    name: 'Shade Net Stitching Rope',
    description: 'Durable ropes for shade net installation and stitching applications',
    types: [
      { name: 'Standard Strength', description: 'Standard strength ropes for regular shade net stitching applications' },
      { name: 'Heavy Duty', description: 'Heavy-duty ropes for high-tension shade net installations' },
      { name: 'UV Resistant', description: 'UV resistant ropes for long-lasting outdoor performance' },
    ],
  },
  {
    slug: 'sheet-fixing-tape',
    name: 'Sheet Fixing Tape',
    description: 'Strong adhesive tapes for securing greenhouse sheets and films',
    types: [
      { name: 'Standard Width', description: 'Standard width tapes for general sheet fixing applications' },
      { name: 'Heavy Duty', description: 'Heavy-duty tapes with strong adhesion for demanding conditions' },
      { name: 'Weather Resistant', description: 'Weather resistant tapes for all-season outdoor use' },
    ],
  },
  {
    slug: 'hydroponics-tray',
    name: 'Hydroponics Tray',
    description: 'Professional trays for hydroponic growing systems and setups',
    types: [
      { name: 'Small Size', description: 'Compact trays suitable for small-scale hydroponic setups' },
      { name: 'Medium Size', description: 'Medium-sized trays for standard hydroponic growing systems' },
      { name: 'Large Size', description: 'Large capacity trays for commercial hydroponic operations' },
    ],
  },
  {
    slug: 'hydroponics-accessories',
    name: 'Hydroponics Accessories',
    description: 'Essential accessories for complete hydroponic system setup',
    types: [
      { name: 'Growing Cups', description: 'Net cups and growing containers for hydroponic plant support' },
      { name: 'Support Frames', description: 'Structural frames and stands for hydroponic system setup' },
      { name: 'Nutrient Containers', description: 'Specialized containers for nutrient solution storage and management' },
    ],
  },
  {
    slug: 'seedling-tray',
    name: 'Seedling Tray',
    description: 'Multi-cell seedling trays for efficient seed germination and propagation',
    types: [
      { name: '50 Cell', description: '50-cell trays for larger seedlings and transplant production' },
      { name: '72 Cell', description: '72-cell trays for medium-sized seedling propagation' },
      { name: '128 Cell', description: '128-cell trays for high-density seed germination' },
    ],
  },
  {
    slug: 'bio-degradable-mulch-film',
    name: 'Bio-degradable Mulch Film',
    description: 'Eco-friendly biodegradable mulch films for sustainable agriculture',
    types: [
      { name: 'Standard Thickness', description: 'Standard biodegradable mulch film for general agricultural use' },
      { name: 'Heavy Duty', description: 'Heavy-duty biodegradable film for extended crop protection' },
      { name: 'Premium Grade', description: 'Premium grade eco-friendly mulch with enhanced decomposition' },
    ],
  },
  {
    slug: 'vermi-compost',
    name: 'Vermi Compost',
    description: 'Premium quality vermicompost for organic soil enrichment',
    types: [
      { name: 'Standard Grade', description: 'Standard grade vermicompost for general soil enrichment' },
      { name: 'Enriched Formula', description: 'Nutrient-enriched vermicompost for enhanced plant growth' },
      { name: 'Premium Quality', description: 'Premium quality vermicompost with superior organic content' },
    ],
  },
  {
    slug: 'top-soil',
    name: 'Top Soil',
    description: 'High-quality topsoil for gardening and agricultural applications',
    types: [
      { name: 'Garden Grade', description: 'Garden grade topsoil ideal for home gardening and landscaping' },
      { name: 'Premium Mix', description: 'Premium topsoil blend enriched with organic matter' },
      { name: 'Organic Blend', description: 'Organic topsoil blend for chemical-free cultivation' },
    ],
  },
  {
    slug: 'coco-peat',
    name: 'Coco Peat',
    description: 'Natural coco peat for soil conditioning and growing media',
    types: [
      { name: 'Standard Block', description: 'Compressed coco peat blocks for easy storage and use' },
      { name: 'Expanded Form', description: 'Ready-to-use expanded coco peat for immediate application' },
      { name: 'Premium Quality', description: 'Premium quality coco peat with low EC and optimum pH' },
    ],
  },
  {
    slug: 'vermi-bed',
    name: 'Vermi Bed',
    description: 'Specialized beds for vermicomposting and worm farming',
    types: [
      { name: 'Small Size', description: 'Compact vermi beds suitable for home-scale composting' },
      { name: 'Medium Size', description: 'Medium-sized beds for small commercial vermicomposting' },
      { name: 'Large Size', description: 'Large capacity beds for commercial worm farming operations' },
    ],
  },
  {
    slug: 'decorative-grow-bag',
    name: 'Decorative Grow Bag',
    description: 'Attractive decorative grow bags for home and garden use',
    types: [
      { name: 'Small Size', description: 'Small decorative bags perfect for herbs and small plants' },
      { name: 'Medium Size', description: 'Medium-sized decorative bags for ornamental plants and vegetables' },
      { name: 'Large Size', description: 'Large decorative bags suitable for trees and bigger plants' },
    ],
  },
  {
    slug: 'azolla-beds',
    name: 'Azolla Beds',
    description: 'Purpose-built beds for azolla cultivation and bio-fertilizer production',
    types: [
      { name: 'Standard Size', description: 'Standard beds for small-scale azolla cultivation' },
      { name: 'Medium Size', description: 'Medium-sized beds for regular bio-fertilizer production' },
      { name: 'Large Size', description: 'Large capacity beds for commercial azolla farming' },
    ],
  },
  {
    slug: 'plastic-pots',
    name: 'Plastic Pots',
    description: 'Durable plastic pots for container gardening and plant cultivation',
    types: [
      { name: 'Small Size', description: 'Small pots ideal for seedlings and small ornamental plants' },
      { name: 'Medium Size', description: 'Medium-sized pots for general container gardening' },
      { name: 'Large Size', description: 'Large pots suitable for mature plants and small trees' },
    ],
  },
  {
    slug: 'rectangular-poly-bag-bw',
    name: 'Rectangular Poly Bag B/W',
    description: 'Rectangular black and white poly bags for specialized growing applications',
    types: [
      { name: 'Small Size', description: 'Small rectangular B/W poly bags for nursery plants' },
      { name: 'Medium Size', description: 'Medium-sized bags for general growing applications' },
      { name: 'Large Size', description: 'Large rectangular bags for commercial plant production' },
    ],
  },
  {
    slug: 'anti-hail-net',
    name: 'Anti Hail Net',
    description: 'Protective nets for crops against hail damage and severe weather',
    types: [
      { name: 'Standard Mesh', description: 'Standard mesh nets for basic hail protection' },
      { name: 'Heavy Duty', description: 'Heavy-duty nets for enhanced protection against severe hail' },
      { name: 'Premium Grade', description: 'Premium quality nets with superior strength and UV resistance' },
    ],
  },
]

export type QuoteItem = {
  id: string
  name: string
  category: string
  specs: string
  description: string
}

/** One entry per product type, sorted by product name for the dropdowns. */
export const quoteItems: QuoteItem[] = [
  ...catalogue.flatMap((product) =>
    product.types.map((type) => ({
      id: `${product.slug}/${type.name}`,
      name: `${product.name} - ${type.name}`,
      category: product.name,
      specs: type.specs ?? '',
      description: type.description ?? product.description,
    })),
  ),
  // Offered on the quotation page only; it has no product page.
  {
    id: 'polyhouse-film/uv-stabilized',
    name: 'UV Stabilized Film',
    category: 'Polyhouse Materials',
    specs: 'Thickness: 200 micron',
    description:
      'Long-lasting UV protection for greenhouse covering. Ensures optimal light transmission and heat retention.',
  },
].sort((a, b) => a.category.localeCompare(b.category))
