export type ServicePhoto = { src: string; caption: string }

export type Service = {
  name: string
  slug: string
  /** Short text used on the services listing. */
  description: string
  features: string[]
  /** Longer text used on the service's own page. */
  details: string
  detailFeatures?: string[]
  photos: ServicePhoto[]
  /** Slugs from relatedProducts below. */
  products: string[]
  /** Set to false to keep a service's page available without listing it. */
  listed?: boolean
}

const photos = (slug: string, captions: string[]): ServicePhoto[] =>
  captions.map((caption, i) => ({ src: `/services/${slug}/${i + 1}.jpg`, caption }))

export const allServices: Service[] = [
  {
    name: 'Polyhouse Construction',
    slug: 'polyhouse-construction',
    description: 'End-to-end polyhouse construction services with expert consultation',
    features: [
      'Structure design & engineering',
      'Climate control systems',
      'Installation & setup',
      'Post-setup support',
    ],
    details:
      'End-to-end polyhouse construction services with expert consultation. We provide comprehensive solutions for modern agriculture, ensuring optimal yield and sustainability.',
    photos: photos('polyhouse-construction', [
      'Finished polyhouse',
      'Steel frame being put up',
      'Inside the roof, with shade net',
    ]),
    products: ['aluminum-channel', 'zig-zag-spring', 'fasteners', 'insect-proof-net'],
  },
  {
    name: 'Hydroponics Setup',
    slug: 'hydroponics-setup',
    description: 'Complete hydroponics system design and implementation',
    features: ['System design', 'Nutrient management', 'Growing medium selection', 'Training & support'],
    details:
      'Complete hydroponics system design and implementation for modern, soil-less farming. Boost your yields and sustainability with our expert solutions.',
    detailFeatures: [
      'System design tailored to your needs',
      'Nutrient management for optimal growth',
      'Growing medium selection guidance',
      'Training & ongoing support',
    ],
    photos: photos('hydroponics-setup', [
      'Pipe frame for a hydroponics system',
      'Leafy greens in growing troughs',
      'Grow bags in a protected structure',
    ]),
    products: ['hydroponics-tray', 'hydroponics-accessories', 'coco-peat', 'dripper'],
  },
  {
    name: 'Automation Solutions',
    slug: 'automation',
    description: 'Smart farming solutions for modern agriculture',
    features: ['Climate control automation', 'Irrigation systems', 'Monitoring solutions', 'Remote management'],
    details:
      'Smart farming solutions for modern agriculture. Automate your farm for efficiency, precision, and peace of mind with our advanced systems.',
    photos: photos('automation', ['Cooling pad wall', 'Exhaust fan', 'Drip line along young plants']),
    products: ['industrial-exhaust-fan', 'honey-comb-cooling-pad', 'fogger', 'dripper'],
  },
  {
    name: 'Green House',
    slug: 'green-house',
    description: 'Professional greenhouse construction and setup services',
    features: ['Custom greenhouse design', 'Ventilation systems', 'Temperature control', 'Complete installation'],
    details:
      'Professional greenhouse construction and setup services. We design and build custom greenhouses tailored to your specific crops and climate requirements, ensuring optimal growing conditions year-round.',
    photos: photos('green-house', ['Greenhouse with net sides', 'Crop growing under cover', 'Side wall with insect net']),
    products: ['greenhouse-accessories', 'insect-proof-net', 'axial-fan', 'honey-comb-cooling-pad'],
  },
  {
    name: 'Mist Chamber',
    slug: 'mist-chamber',
    description: 'Specialized mist chamber setup for plant propagation',
    features: ['Chamber construction', 'Misting system installation', 'Humidity control', 'Maintenance support'],
    details:
      'Specialized mist chamber setup for plant propagation. Our mist chambers provide the perfect environment for rooting cuttings and propagating plants with automated misting systems and precise humidity control.',
    photos: photos('mist-chamber', ['Foggers misting young plants', 'Propagation chamber', 'Plant beds inside the chamber']),
    products: ['mist-chamber-sheet', 'fogger', 'seedling-tray', 'insect-proof-net'],
  },
  {
    name: 'Shade Net House',
    slug: 'shade-net-house',
    description: 'Complete shade net house construction for protected cultivation',
    features: [
      'Structure design & setup',
      'Shade net installation',
      'Ventilation planning',
      'Drip irrigation integration',
    ],
    details:
      'Complete shade net house construction for protected cultivation. Our shade net houses provide optimal light control and protection from extreme weather, ensuring healthy crop growth and improved yields throughout the season.',
    photos: photos('shade-net-house', [
      'Seedlings under a shade net roof',
      'Crop growing under green shade net',
      'Nursery beds under shade net',
    ]),
    products: ['shade-nets', 'shade-net-stitching-rope', 'insect-proof-net', 'dripper'],
  },
  {
    name: 'Solar Dryer',
    slug: 'solar-dryer',
    description: 'Eco-friendly solar drying systems for agricultural products',
    features: [
      'Custom dryer design',
      'Solar panel installation',
      'Temperature monitoring',
      'Energy efficient operation',
    ],
    details:
      'Eco-friendly solar drying systems for agricultural products. Our solar dryers provide a sustainable and cost-effective solution for drying fruits, vegetables, herbs, and other agricultural produce while maintaining quality and nutritional value.',
    photos: photos('solar-dryer', [
      'Solar dryer with roof ventilators',
      'Beans drying inside the tunnel',
      'Leaves drying inside the tunnel',
    ]),
    products: ['aluminum-channel', 'zig-zag-spring', 'axial-fan', 'sheet-fixing-tape'],
  },
  {
    name: 'Fully Automated Hi-tech Cultivation Setup',
    slug: 'fully-automated-hitech-cultivation',
    description: 'Advanced automated cultivation systems with smart technology',
    features: [
      'Complete automation setup',
      'Smart sensors & controls',
      'Remote monitoring system',
      'Data analytics & reporting',
    ],
    details:
      'Advanced automated cultivation systems with smart technology. Our hi-tech setups integrate cutting-edge automation for climate control, irrigation, and monitoring, allowing you to manage your farm remotely with precision and efficiency.',
    photos: photos('fully-automated-hitech-cultivation', [
      'Grow bag rows with irrigation lines',
      'Foggers above growing troughs',
      'Exhaust fan for climate control',
    ]),
    products: ['fogger', 'dripper', 'industrial-exhaust-fan', 'hdpe-grow-bags'],
  },
  {
    name: 'Poly-Carbonate Solar Dryer',
    slug: 'poly-carbonate-solar-dryer',
    description: 'Premium poly-carbonate solar dryers for efficient drying',
    features: [
      'Poly-carbonate construction',
      'Enhanced heat retention',
      'UV protection',
      'Weather resistant design',
    ],
    details:
      'Premium poly-carbonate solar dryers for efficient drying. Our poly-carbonate dryers offer superior durability and heat retention compared to traditional materials, ensuring faster drying times and better product quality with minimal maintenance.',
    // These show film-covered dryers of the same shape; replace them when
    // photos of a poly-carbonate one are available.
    photos: photos('poly-carbonate-solar-dryer', [
      'Solar dryer tunnel with double doors',
      'Solar dryer tunnel, side view',
      'Herbs drying inside a solar dryer',
    ]),
    products: ['aluminum-channel', 'fasteners', 'axial-fan', 'sheet-fixing-tape'],
  },
  {
    name: 'Agronomy Consulting',
    slug: 'agronomy-consulting',
    listed: false,
    description: 'Expert agricultural consulting services',
    features: [
      'Crop planning for maximum yield',
      'Soil analysis and recommendations',
      'Pest and disease management',
      'Yield optimization strategies',
    ],
    details:
      "Expert agricultural consulting services to help you make the best decisions for your crops and land. Unlock your farm's full potential with our guidance.",
    photos: photos('agronomy-consulting', ['Climbing crop under cover', 'Crop rows on mulch film', 'Young leafy greens']),
    products: ['coco-peat', 'vermi-compost', 'mulch-films', 'crop-supporting-net'],
  },
]

export const services = allServices.filter((s) => s.listed !== false)

/** Products linked from the service pages. Names and photos match the products page. */
export const relatedProducts: Record<string, { name: string; image: string }> = {
  'aluminum-channel': { name: 'Aluminum Channel', image: '/products/aluminum-channel/1.jpg' },
  'axial-fan': { name: 'Axial Fan', image: '/products/axial-fan/main.jpg' },
  'coco-peat': { name: 'Coco Peat', image: '/products/coco-peat/1.jpg' },
  'crop-supporting-net': { name: 'Crop Supporting Net', image: '/products/crop-supporting-net/1.jpg' },
  dripper: { name: 'Dripper', image: '/products/dripper/1.jpg' },
  fasteners: { name: 'Fasteners', image: '/products/fasteners/1.jpg' },
  fogger: { name: 'Fogger', image: '/products/fogger/1.jpg' },
  'greenhouse-accessories': { name: 'Greenhouse Accessories', image: '/products/greenhouse-accessories/main.png' },
  'hdpe-grow-bags': { name: 'HDPE Grow Bags', image: '/products/hdpe-grow-bags/1.jpg' },
  'honey-comb-cooling-pad': { name: 'Honey-comb Cooling Pad', image: '/products/honey-comb-cooling-pad/main.jpg' },
  'hydroponics-accessories': { name: 'Hydroponics Accessories', image: '/products/hydroponics-accessories/1.jpg' },
  'hydroponics-tray': { name: 'Hydroponics Tray', image: '/products/hydroponics-tray/1.jpg' },
  'industrial-exhaust-fan': { name: 'Industrial Exhaust Fan', image: '/products/industrial-exhaust-fan/main.jpg' },
  'insect-proof-net': { name: 'Insect Proof Net', image: '/products/insect-proof-net/1.jpg' },
  'mist-chamber-sheet': { name: 'Mist Chamber Sheet', image: '/products/mist-chamber-sheet/1.jpg' },
  'mulch-films': { name: 'Mulch Films', image: '/products/mulch-films/main.png' },
  'seedling-tray': { name: 'Seedling Tray', image: '/products/seedling-tray/main.jpg' },
  'shade-net-stitching-rope': { name: 'Shade Net Stitching Rope', image: '/products/shade-net-stitching-rope/1.jpg' },
  'shade-nets': { name: 'Shade Nets', image: '/products/shade-nets/main.png' },
  'sheet-fixing-tape': { name: 'Sheet Fixing Tape', image: '/products/sheet-fixing-tape/1.jpg' },
  'vermi-compost': { name: 'Vermi Compost', image: '/products/vermi-compost/1.jpg' },
  'zig-zag-spring': { name: 'Zig Zag Spring', image: '/products/zig-zag-spring/1.jpg' },
}

export function getService(slug: string): Service {
  const service = allServices.find((s) => s.slug === slug)
  if (!service) throw new Error(`Unknown service: ${slug}`)
  return service
}

export function serviceMetadata(slug: string) {
  const { name, details } = getService(slug)
  return { title: `${name} in Coimbatore | S & S AGENCIES`, description: details }
}
