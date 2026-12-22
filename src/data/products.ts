export type CatalogueType = { name: string; image: string; description: string; specs?: string }

export type CatalogueProduct = {
  slug: string
  name: string
  description: string
  image: string
  types: CatalogueType[]
  /** Set while the specs still have to be checked: the product page leaves them out. */
  specsToConfirm?: boolean
}

/**
 * Every product and its types. The products page, the product pages, the quotation
 * page and the brochure are all built from this list; the longer text of each
 * product page is in productContent.ts.
 */
export const catalogue: CatalogueProduct[] = [
  {
    slug: 'shade-nets',
    name: 'Shade Nets',
    description: 'High-quality shade nets for various agricultural applications',
    image: '/products/shade-nets/main.png',
    specsToConfirm: true,
    types: [
      { name: '35% Shade', image: '/products/shade-nets/main.png', description: 'Light protection, ideal for nurseries and delicate plants', specs: 'GSM: 130, Width: 3m' },
      { name: '50% Shade', image: '/products/shade-nets/2.jpg', description: 'Balanced protection for most agricultural applications', specs: 'GSM: 130, Width: 3m' },
      { name: '75% Shade', image: '/products/shade-nets/3.jpg', description: 'High protection for sensitive crops and extreme climates', specs: 'GSM: 130, Width: 3m' },
      { name: '90% Shade', image: '/products/shade-nets/4.jpg', description: 'Maximum protection for very sensitive plants and storage' },
    ],
  },
  {
    slug: 'mulch-films',
    name: 'Mulch Films',
    description: 'Premium mulch films for better crop yield and weed control',
    image: '/products/mulch-films/main.png',
    types: [
      { name: 'Black Mulch', image: '/products/mulch-films/main.png', description: 'Controls weed growth and maintains soil moisture. Perfect for most crops.', specs: 'Thickness: 25 micron, Width: 1.2m' },
      { name: 'Silver Mulch', image: '/products/mulch-films/2.jpg', description: 'Reflects light to improve plant growth and repels insects naturally.', specs: 'Thickness: 25 micron, Width: 1.2m' },
      { name: 'Transparent Mulch', image: '/products/mulch-films/3.jpg', description: 'Allows light penetration while protecting soil and conserving moisture.' },
    ],
  },
  {
    slug: 'greenhouse-accessories',
    name: 'Greenhouse Accessories',
    description: 'Essential accessories for greenhouse construction and maintenance',
    image: '/products/greenhouse-accessories/main.png',
    types: [
      { name: 'Clips', image: '/products/greenhouse-accessories/1.jpg', description: 'Grip film or net firmly onto the pipes' },
      { name: 'Springs', image: '/products/greenhouse-accessories/2.jpg', description: 'Lock the covering into the channels' },
      { name: 'Profiles', image: '/products/greenhouse-accessories/3.jpg', description: 'Metal channels that hold the edge of the film or net' },
      { name: 'Fasteners', image: '/products/greenhouse-accessories/4.jpg', description: 'Clamps that join the pipes of the frame' },
    ],
  },
  {
    slug: 'pond-liners',
    name: 'Pond Liners',
    description: 'Durable pond liners for water storage and management',
    image: '/products/pond-liners/main.png',
    types: [
      { name: 'HDPE Liners', image: '/products/pond-liners/1.jpg', description: 'Strong, sun-resistant sheet for open farm ponds' },
      { name: 'LDPE Liners', image: '/products/pond-liners/2.jpg', description: 'Softer, flexible sheet for small or curved ponds' },
      { name: 'Geomembranes', image: '/products/pond-liners/3.jpg', description: 'Heavier lining sheet for large or demanding sites' },
    ],
  },
  {
    slug: 'banana-bunch-cover',
    name: 'Banana Bunch Cover',
    description: 'Protective covers for banana bunches to ensure quality fruit development',
    image: '/products/banana-bunch-cover/1.jpg',
    types: [
      { name: 'Blue Cover', image: '/products/banana-bunch-cover/1.jpg', description: 'Standard blue covers for banana bunch protection with UV resistance' },
      { name: 'White Cover', image: '/products/banana-bunch-cover/2.jpg', description: 'Reflective white covers that provide cooling effect for bananas' },
      { name: 'Perforated Cover', image: '/products/banana-bunch-cover/3.jpg', description: 'Breathable perforated covers allowing air circulation' },
    ],
  },
  {
    slug: 'fruit-cover',
    name: 'Fruit Cover',
    description: 'Specialized covers for protecting various fruits during growth',
    image: '/products/fruit-cover/1.jpg',
    types: [
      { name: 'Paper Bags', image: '/products/fruit-cover/1.jpg', description: 'Biodegradable paper bags for organic fruit protection' },
      { name: 'Non-Woven Covers', image: '/products/fruit-cover/2.jpg', description: 'Breathable non-woven fabric covers for delicate fruits' },
      { name: 'Mesh Covers', image: '/products/fruit-cover/3.jpg', description: 'Fine mesh covers protecting against insects and birds' },
    ],
  },
  {
    slug: 'insect-proof-net',
    name: 'Insect Proof Net',
    description: 'Fine mesh nets providing protection against insects and pests',
    image: '/products/insect-proof-net/1.jpg',
    types: [
      { name: '40 Mesh', image: '/products/insect-proof-net/1.jpg', description: 'Coarse mesh for protection against larger insects and birds' },
      { name: '50 Mesh', image: '/products/insect-proof-net/2.jpg', description: 'Medium mesh ideal for most common agricultural pests' },
      { name: '80 Mesh', image: '/products/insect-proof-net/3.jpg', description: 'Fine mesh for maximum protection against small insects like aphids' },
    ],
  },
  {
    slug: 'crop-supporting-net',
    name: 'Crop Supporting Net',
    description: 'Strong support nets for climbing crops and heavy fruits',
    image: '/products/crop-supporting-net/1.jpg',
    types: [
      { name: 'Climbing Support', image: '/products/crop-supporting-net/1.jpg', description: 'Vertical support nets for climbing plants like beans and peas' },
      { name: 'Fruit Support', image: '/products/crop-supporting-net/2.jpg', description: 'Heavy-duty nets to support weight of melons and large fruits' },
      { name: 'Vine Training', image: '/products/crop-supporting-net/3.jpg', description: 'Training nets for grape vines and other climbing crops' },
    ],
  },
  {
    slug: 'hdpe-grow-bags',
    name: 'HDPE Grow Bags',
    description: 'Durable HDPE grow bags for container gardening and nursery applications',
    image: '/products/hdpe-grow-bags/1.jpg',
    types: [
      { name: 'Standard Type', image: '/products/hdpe-grow-bags/1.jpg', description: 'Standard HDPE grow bags suitable for most container gardening needs' },
      { name: 'Heavy Duty', image: '/products/hdpe-grow-bags/2.jpg', description: 'Reinforced heavy-duty bags for larger plants and extended use' },
      { name: 'UV Stabilized', image: '/products/hdpe-grow-bags/3.jpg', description: 'UV-protected bags for outdoor use and long-term durability' },
    ],
  },
  {
    slug: 'nursery-bags',
    name: 'Nursery Bags',
    description: 'Professional nursery bags for seedlings and plant propagation',
    image: '/products/nursery-bags/1.jpg',
    types: [
      { name: 'Small Size', image: '/products/nursery-bags/1.jpg', description: 'Compact nursery bags ideal for seedlings and small plants' },
      { name: 'Medium Size', image: '/products/nursery-bags/2.jpg', description: 'Medium-sized bags perfect for saplings and growing plants' },
      { name: 'Large Size', image: '/products/nursery-bags/3.jpg', description: 'Large capacity bags for mature plants and extended growth' },
    ],
  },
  {
    slug: 'bw-grow-bags',
    name: 'B/W Grow Bags',
    description: 'Black and white grow bags for optimal temperature control',
    image: '/products/bw-grow-bags/1.jpg',
    types: [
      { name: 'Standard B/W', image: '/products/bw-grow-bags/1.jpg', description: 'Standard black and white bags for temperature regulation' },
      { name: 'Heavy Duty B/W', image: '/products/bw-grow-bags/2.jpg', description: 'Reinforced black and white bags for demanding applications' },
      { name: 'Premium B/W', image: '/products/bw-grow-bags/3.jpg', description: 'Premium quality B/W bags with enhanced durability' },
    ],
  },
  {
    slug: 'hdpe-grow-bag-roll',
    name: 'HDPE Grow Bag Roll',
    description: 'HDPE grow bag rolls for custom sizing and bulk applications',
    image: '/products/hdpe-grow-bag-roll/1.jpg',
    types: [
      { name: 'Standard Width', image: '/products/hdpe-grow-bag-roll/1.jpg', description: 'Standard width HDPE rolls for general-purpose applications' },
      { name: 'Medium Thickness', image: '/products/hdpe-grow-bag-roll/2.jpg', description: 'Medium thickness rolls balancing strength and flexibility' },
      { name: 'Heavy Gauge', image: '/products/hdpe-grow-bag-roll/3.jpg', description: 'Heavy gauge rolls for maximum durability and strength' },
    ],
  },
  {
    slug: 'fasteners',
    name: 'Fasteners',
    description: 'High-quality fasteners for greenhouse construction and maintenance',
    image: '/products/fasteners/1.jpg',
    types: [
      { name: 'Clips', image: '/products/fasteners/1.jpg', description: 'Secure clips for fastening greenhouse covering materials' },
      { name: 'Bolts', image: '/products/fasteners/2.jpg', description: 'Heavy-duty bolts for structural greenhouse assembly' },
      { name: 'Screws', image: '/products/fasteners/3.jpg', description: 'Corrosion-resistant screws for greenhouse applications' },
    ],
  },
  {
    slug: 'aluminum-channel',
    name: 'Aluminum Channel',
    description: 'Durable aluminum channels for greenhouse structural framework',
    image: '/products/aluminum-channel/1.jpg',
    types: [
      { name: 'Standard Profile', image: '/products/aluminum-channel/1.jpg', description: 'Standard aluminum profiles for general greenhouse framework' },
      { name: 'Heavy Duty', image: '/products/aluminum-channel/2.jpg', description: 'Reinforced heavy-duty channels for large greenhouse structures' },
      { name: 'Custom Length', image: '/products/aluminum-channel/3.jpg', description: 'Custom-cut aluminum channels for specific project requirements' },
    ],
  },
  {
    slug: 'zig-zag-spring',
    name: 'Zig Zag Spring',
    description: 'Spring accessories for secure shade net and film installation',
    image: '/products/zig-zag-spring/1.jpg',
    types: [
      { name: 'Standard Spring', image: '/products/zig-zag-spring/1.jpg', description: 'Standard zig-zag springs for regular shade net installation' },
      { name: 'Heavy Duty Spring', image: '/products/zig-zag-spring/2.jpg', description: 'Heavy-duty springs for high-tension applications' },
      { name: 'Galvanized Spring', image: '/products/zig-zag-spring/3.jpg', description: 'Corrosion-resistant galvanized springs for long-term use' },
    ],
  },
  {
    slug: 'axial-fan',
    name: 'Axial Fan',
    description: 'Efficient axial fans for greenhouse ventilation and air circulation',
    image: '/products/axial-fan/main.jpg',
    types: [
      { name: 'Small Capacity', image: '/products/axial-fan/main.jpg', description: 'Compact axial fans for small to medium greenhouse spaces' },
      { name: 'Medium Capacity', image: '/products/axial-fan/2.jpg', description: 'Medium capacity fans for optimal air circulation' },
      { name: 'Large Capacity', image: '/products/axial-fan/3.jpg', description: 'High-capacity fans for large commercial greenhouses' },
    ],
  },
  {
    slug: 'industrial-exhaust-fan',
    name: 'Industrial Exhaust Fan',
    description: 'Heavy-duty exhaust fans for large-scale agricultural and industrial use',
    image: '/products/industrial-exhaust-fan/main.jpg',
    types: [
      { name: 'Standard Duty', image: '/products/industrial-exhaust-fan/main.jpg', description: 'Standard industrial exhaust fans for general applications' },
      { name: 'Heavy Duty', image: '/products/industrial-exhaust-fan/2.jpg', description: 'Heavy-duty fans for continuous operation in demanding environments' },
      { name: 'High Capacity', image: '/products/industrial-exhaust-fan/3.jpg', description: 'High-capacity exhaust systems for large-scale facilities' },
    ],
  },
  {
    slug: 'honey-comb-cooling-pad',
    name: 'Honey-comb Cooling Pad',
    description: 'Evaporative cooling pads for efficient greenhouse temperature control',
    image: '/products/honey-comb-cooling-pad/main.jpg',
    types: [
      { name: 'Standard Thickness', image: '/products/honey-comb-cooling-pad/main.jpg', description: 'Standard thickness cooling pads for regular greenhouse cooling' },
      { name: 'Premium Quality', image: '/products/honey-comb-cooling-pad/2.jpg', description: 'Premium quality pads with enhanced cooling efficiency' },
      { name: 'Heavy Duty', image: '/products/honey-comb-cooling-pad/3.jpg', description: 'Heavy-duty pads for intensive cooling requirements' },
    ],
  },
  {
    slug: 'fogger',
    name: 'Fogger',
    description: 'High-quality fogging systems for greenhouse humidity and cooling control',
    image: '/products/fogger/1.jpg',
    types: [
      { name: 'Low Pressure', image: '/products/fogger/1.jpg', description: 'Low pressure fogging systems ideal for small greenhouse applications' },
      { name: 'Medium Pressure', image: '/products/fogger/2.jpg', description: 'Medium pressure foggers for balanced humidity and cooling control' },
      { name: 'High Pressure', image: '/products/fogger/3.jpg', description: 'High pressure fogging systems for maximum cooling efficiency' },
    ],
  },
  {
    slug: 'dripper',
    name: 'Dripper',
    description: 'Precision drip irrigation systems for efficient water delivery',
    image: '/products/dripper/1.jpg',
    types: [
      { name: 'Inline Dripper', image: '/products/dripper/1.jpg', description: 'Inline drippers for uniform water distribution in drip lines' },
      { name: 'Adjustable Dripper', image: '/products/dripper/2.jpg', description: 'Adjustable flow drippers for customized irrigation control' },
      { name: 'Pressure Compensating', image: '/products/dripper/3.jpg', description: 'Pressure compensating drippers for consistent flow across terrain' },
    ],
  },
  {
    slug: 'mist-chamber-sheet',
    name: 'Mist Chamber Sheet',
    description: 'Specialized sheets for mist propagation chambers and nurseries',
    image: '/products/mist-chamber-sheet/1.jpg',
    types: [
      { name: 'Standard Grade', image: '/products/mist-chamber-sheet/1.jpg', description: 'Standard grade sheets suitable for general mist chamber applications' },
      { name: 'UV Stabilized', image: '/products/mist-chamber-sheet/2.jpg', description: 'UV stabilized sheets for extended outdoor durability' },
      { name: 'Heavy Duty', image: '/products/mist-chamber-sheet/3.jpg', description: 'Heavy-duty sheets for intensive propagation chamber use' },
    ],
  },
  {
    slug: 'shade-net-stitching-rope',
    name: 'Shade Net Stitching Rope',
    description: 'Durable ropes for shade net installation and stitching applications',
    image: '/products/shade-net-stitching-rope/1.jpg',
    types: [
      { name: 'Standard Strength', image: '/products/shade-net-stitching-rope/1.jpg', description: 'Standard strength ropes for regular shade net stitching applications' },
      { name: 'Heavy Duty', image: '/products/shade-net-stitching-rope/2.jpg', description: 'Heavy-duty ropes for high-tension shade net installations' },
      { name: 'UV Resistant', image: '/products/shade-net-stitching-rope/3.jpg', description: 'UV resistant ropes for long-lasting outdoor performance' },
    ],
  },
  {
    slug: 'sheet-fixing-tape',
    name: 'Sheet Fixing Tape',
    description: 'Strong adhesive tapes for securing greenhouse sheets and films',
    image: '/products/sheet-fixing-tape/1.jpg',
    types: [
      { name: 'Standard Width', image: '/products/sheet-fixing-tape/1.jpg', description: 'Standard width tapes for general sheet fixing applications' },
      { name: 'Heavy Duty', image: '/products/sheet-fixing-tape/2.jpg', description: 'Heavy-duty tapes with strong adhesion for demanding conditions' },
      { name: 'Weather Resistant', image: '/products/sheet-fixing-tape/3.jpg', description: 'Weather resistant tapes for all-season outdoor use' },
    ],
  },
  {
    slug: 'hydroponics-tray',
    name: 'Hydroponics Tray',
    description: 'Professional trays for hydroponic growing systems and setups',
    image: '/products/hydroponics-tray/1.jpg',
    types: [
      { name: 'Small Size', image: '/products/hydroponics-tray/1.jpg', description: 'Compact trays suitable for small-scale hydroponic setups' },
      { name: 'Medium Size', image: '/products/hydroponics-tray/2.jpg', description: 'Medium-sized trays for standard hydroponic growing systems' },
      { name: 'Large Size', image: '/products/hydroponics-tray/3.jpg', description: 'Large capacity trays for commercial hydroponic operations' },
    ],
  },
  {
    slug: 'hydroponics-accessories',
    name: 'Hydroponics Accessories',
    description: 'Essential accessories for complete hydroponic system setup',
    image: '/products/hydroponics-accessories/1.jpg',
    types: [
      { name: 'Growing Cups', image: '/products/hydroponics-accessories/1.jpg', description: 'Net cups and growing containers for hydroponic plant support' },
      { name: 'Support Frames', image: '/products/hydroponics-accessories/2.jpg', description: 'Structural frames and stands for hydroponic system setup' },
      { name: 'Nutrient Containers', image: '/products/hydroponics-accessories/3.jpg', description: 'Specialized containers for nutrient solution storage and management' },
    ],
  },
  {
    slug: 'seedling-tray',
    name: 'Seedling Tray',
    description: 'Multi-cell seedling trays for efficient seed germination and propagation',
    image: '/products/seedling-tray/main.jpg',
    types: [
      { name: '50 Cell', image: '/products/seedling-tray/main.jpg', description: '50-cell trays for larger seedlings and transplant production' },
      { name: '72 Cell', image: '/products/seedling-tray/2.jpg', description: '72-cell trays for medium-sized seedling propagation' },
      { name: '128 Cell', image: '/products/seedling-tray/3.jpg', description: '128-cell trays for high-density seed germination' },
    ],
  },
  {
    slug: 'bio-degradable-mulch-film',
    name: 'Bio-degradable Mulch Film',
    description: 'Eco-friendly biodegradable mulch films for sustainable agriculture',
    image: '/products/bio-degradable-mulch-film/1.jpg',
    types: [
      { name: 'Standard Thickness', image: '/products/bio-degradable-mulch-film/1.jpg', description: 'Standard biodegradable mulch film for general agricultural use' },
      { name: 'Heavy Duty', image: '/products/bio-degradable-mulch-film/2.jpg', description: 'Heavy-duty biodegradable film for extended crop protection' },
      { name: 'Premium Grade', image: '/products/bio-degradable-mulch-film/3.jpg', description: 'Premium grade eco-friendly mulch with enhanced decomposition' },
    ],
  },
  {
    slug: 'vermi-compost',
    name: 'Vermi Compost',
    description: 'Premium quality vermicompost for organic soil enrichment',
    image: '/products/vermi-compost/1.jpg',
    types: [
      { name: 'Standard Grade', image: '/products/vermi-compost/1.jpg', description: 'Standard grade vermicompost for general soil enrichment' },
      { name: 'Enriched Formula', image: '/products/vermi-compost/2.jpg', description: 'Nutrient-enriched vermicompost for enhanced plant growth' },
      { name: 'Premium Quality', image: '/products/vermi-compost/3.jpg', description: 'Premium quality vermicompost with superior organic content' },
    ],
  },
  {
    slug: 'top-soil',
    name: 'Top Soil',
    description: 'High-quality topsoil for gardening and agricultural applications',
    image: '/products/top-soil/1.jpg',
    types: [
      { name: 'Garden Grade', image: '/products/top-soil/1.jpg', description: 'Garden grade topsoil ideal for home gardening and landscaping' },
      { name: 'Premium Mix', image: '/products/top-soil/2.jpg', description: 'Premium topsoil blend enriched with organic matter' },
      { name: 'Organic Blend', image: '/products/top-soil/3.jpg', description: 'Organic topsoil blend for chemical-free cultivation' },
    ],
  },
  {
    slug: 'coco-peat',
    name: 'Coco Peat',
    description: 'Natural coco peat for soil conditioning and growing media',
    image: '/products/coco-peat/1.jpg',
    types: [
      { name: 'Standard Block', image: '/products/coco-peat/1.jpg', description: 'Compressed coco peat blocks for easy storage and use' },
      { name: 'Expanded Form', image: '/products/coco-peat/2.jpg', description: 'Ready-to-use expanded coco peat for immediate application' },
      { name: 'Premium Quality', image: '/products/coco-peat/3.jpg', description: 'Premium quality coco peat with low EC and optimum pH' },
    ],
  },
  {
    slug: 'vermi-bed',
    name: 'Vermi Bed',
    description: 'Specialized beds for vermicomposting and worm farming',
    image: '/products/vermi-bed/1.jpg',
    types: [
      { name: 'Small Size', image: '/products/vermi-bed/1.jpg', description: 'Compact vermi beds suitable for home-scale composting' },
      { name: 'Medium Size', image: '/products/vermi-bed/2.jpg', description: 'Medium-sized beds for small commercial vermicomposting' },
      { name: 'Large Size', image: '/products/vermi-bed/3.jpg', description: 'Large capacity beds for commercial worm farming operations' },
    ],
  },
  {
    slug: 'decorative-grow-bag',
    name: 'Decorative Grow Bag',
    description: 'Attractive decorative grow bags for home and garden use',
    image: '/products/decorative-grow-bag/1.jpg',
    types: [
      { name: 'Small Size', image: '/products/decorative-grow-bag/1.jpg', description: 'Small decorative bags perfect for herbs and small plants' },
      { name: 'Medium Size', image: '/products/decorative-grow-bag/2.jpg', description: 'Medium-sized decorative bags for ornamental plants and vegetables' },
      { name: 'Large Size', image: '/products/decorative-grow-bag/3.jpg', description: 'Large decorative bags suitable for trees and bigger plants' },
    ],
  },
  {
    slug: 'azolla-beds',
    name: 'Azolla Beds',
    description: 'Purpose-built beds for azolla cultivation and bio-fertilizer production',
    image: '/products/azolla-beds/main.jpg',
    types: [
      { name: 'Standard Size', image: '/products/azolla-beds/main.jpg', description: 'Standard beds for small-scale azolla cultivation' },
      { name: 'Medium Size', image: '/products/azolla-beds/2.jpg', description: 'Medium-sized beds for regular bio-fertilizer production' },
      { name: 'Large Size', image: '/products/azolla-beds/3.jpg', description: 'Large capacity beds for commercial azolla farming' },
    ],
  },
  {
    slug: 'plastic-pots',
    name: 'Plastic Pots',
    description: 'Durable plastic pots for container gardening and plant cultivation',
    image: '/products/plastic-pots/1.jpg',
    types: [
      { name: 'Small Size', image: '/products/plastic-pots/1.jpg', description: 'Small pots ideal for seedlings and small ornamental plants' },
      { name: 'Medium Size', image: '/products/plastic-pots/2.jpg', description: 'Medium-sized pots for general container gardening' },
      { name: 'Large Size', image: '/products/plastic-pots/3.jpg', description: 'Large pots suitable for mature plants and small trees' },
    ],
  },
  {
    slug: 'rectangular-poly-bag-bw',
    name: 'Rectangular Poly Bag B/W',
    description: 'Rectangular black and white poly bags for specialized growing applications',
    image: '/products/rectangular-poly-bag-bw/main.jpg',
    types: [
      { name: 'Small Size', image: '/products/rectangular-poly-bag-bw/main.jpg', description: 'Small rectangular B/W poly bags for nursery plants' },
      { name: 'Medium Size', image: '/products/rectangular-poly-bag-bw/2.jpg', description: 'Medium-sized bags for general growing applications' },
      { name: 'Large Size', image: '/products/rectangular-poly-bag-bw/3.jpg', description: 'Large rectangular bags for commercial plant production' },
    ],
  },
  {
    slug: 'anti-hail-net',
    name: 'Anti Hail Net',
    description: 'Protective nets for crops against hail damage and severe weather',
    image: '/products/anti-hail-net/1.jpg',
    types: [
      { name: 'Standard Mesh', image: '/products/anti-hail-net/1.jpg', description: 'Standard mesh nets for basic hail protection' },
      { name: 'Heavy Duty', image: '/products/anti-hail-net/2.jpg', description: 'Heavy-duty nets for enhanced protection against severe hail' },
      { name: 'Premium Grade', image: '/products/anti-hail-net/3.jpg', description: 'Premium quality nets with superior strength and UV resistance' },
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
      description: type.description,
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

export function getProduct(slug: string): CatalogueProduct {
  const product = catalogue.find((p) => p.slug === slug)
  if (!product) throw new Error(`Unknown product: ${slug}`)
  return product
}
