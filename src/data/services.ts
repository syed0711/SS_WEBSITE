export type Service = {
  slug: string
  name: string
  summary: string
  body: string
  features: string[]
  goodFor: string[]
  /** What the customer should have ready before the first call. */
  prepare: string[]
  products: string[]
  /** Shown until photos are added to public/services/<slug>/. */
  image?: string
}

export const services: Service[] = [
  {
    slug: 'polyhouse-construction',
    name: 'Polyhouse Construction',
    summary: 'End-to-end polyhouse construction with expert consultation.',
    body: 'A polyhouse lets you control rain, sun, wind and pests, so you can grow high-value crops outside their normal season. We plan the structure around your site and crop, supply the materials and put it up.',
    features: ['Structure design and engineering', 'Climate control systems', 'Installation and setup', 'Post-setup support'],
    goodFor: ['Capsicum, cucumber and tomato', 'Cut flowers', 'Year-round vegetable supply'],
    prepare: ['Location and size of the land', 'Crop you want to grow', 'Water source and power supply', 'Soil test report, if you have one'],
    products: ['uv-polyhouse-film', 'insect-proof-net', 'aluminum-channel', 'zig-zag-spring'],
    image: '/images/IMG-20191213-WA0026.jpg',
  },
  {
    slug: 'green-house',
    name: 'Green House',
    summary: 'Greenhouse construction and setup, designed for your crop and climate.',
    body: 'We design and build greenhouses to suit your crop and local climate. Ventilation comes first in the design, because in most of India keeping a greenhouse cool is harder than keeping it warm.',
    features: ['Custom greenhouse design', 'Ventilation systems', 'Temperature control', 'Complete installation'],
    goodFor: ['Nurseries and seedling units', 'Ornamental plants', 'Research and teaching plots'],
    prepare: ['Site photos and dimensions', 'Crop or plants to be grown', 'Budget range', 'Power and water availability'],
    products: ['uv-polyhouse-film', 'greenhouse-accessories', 'axial-fan', 'honey-comb-cooling-pad'],
    image: '/images/greenhouse.jpg',
  },
  {
    slug: 'shade-net-house',
    name: 'Shade Net House',
    summary: 'Complete shade net house construction for protected cultivation.',
    body: 'A shade net house costs less than a polyhouse and suits crops that mainly need relief from strong sun. We match the shade percentage to the crop, build the frame and fit the net so it stays tight.',
    features: ['Structure design and setup', 'Shade net installation', 'Ventilation planning', 'Drip irrigation integration'],
    goodFor: ['Vegetable and forestry nurseries', 'Leafy greens', 'Ornamental and foliage plants'],
    prepare: ['Area to be covered', 'Crop', 'Preferred height', 'Whether drip lines are already in place'],
    products: ['shade-nets', 'shade-net-stitching-rope', 'dripper', 'fasteners'],
    image: '/products/shade-nets/main.jpg',
  },
  {
    slug: 'hydroponics-setup',
    name: 'Hydroponics Setup',
    summary: 'Hydroponic and soilless system design and implementation.',
    body: 'Growing without soil saves water and avoids soil-borne disease, but it needs closer attention to nutrients. We design the system, help you choose the growing medium and train your team to run it.',
    features: ['System design', 'Nutrient management', 'Growing medium selection', 'Training and support'],
    goodFor: ['Lettuce, herbs and leafy greens', 'Tomato and cucumber in grow bags', 'Sites with poor or saline soil'],
    prepare: ['Available space, indoor or outdoor', 'Crop and target volume', 'Water test report', 'Who will run the system day to day'],
    products: ['hydroponics-tray', 'hydroponics-accessories', 'coco-peat', 'bw-grow-bags'],
    image: '/images/IMG-20210907-WA0025.jpg',
  },
  {
    slug: 'automation',
    name: 'Automation Solutions',
    summary: 'Automatic control for climate, irrigation and monitoring.',
    body: 'Automation takes over the jobs that must happen on time every day, such as irrigation, fogging and ventilation. You can start with one of them and add more later.',
    features: ['Climate control automation', 'Irrigation systems', 'Monitoring solutions', 'Remote management'],
    goodFor: ['Existing polyhouses run by hand', 'Farms short on labour', 'Owners who live away from the farm'],
    prepare: ['Equipment already installed', 'Power supply and backup', 'Mobile or internet coverage at the site', 'The task that takes most of your time today'],
    products: ['fogger', 'dripper', 'industrial-exhaust-fan', 'honey-comb-cooling-pad'],
    image: '/products/industrial-exhaust-fan/main.jpg',
  },
  {
    slug: 'fully-automated-hitech-cultivation',
    name: 'Fully Automated Hi-tech Cultivation Setup',
    summary: 'A complete automated growing unit with sensors, controls and reporting.',
    body: 'A full installation in which climate, irrigation and nutrients work from one control system. Sensors track conditions, the system responds, and you can check on it from your phone.',
    features: ['Complete automation setup', 'Smart sensors and controls', 'Remote monitoring system', 'Data analytics and reporting'],
    goodFor: ['Commercial growers', 'Agri-business investors', 'Contract and export production'],
    prepare: ['Land area and location', 'Crop and target market', 'Project budget and timeline', 'Power, backup and internet at the site'],
    products: ['uv-polyhouse-film', 'fogger', 'dripper', 'axial-fan'],
    image: '/images/IMG-20210413-WA0019.jpg',
  },
  {
    slug: 'mist-chamber',
    name: 'Mist Chamber',
    summary: 'Mist chamber setup for rooting cuttings and raising young plants.',
    body: 'Cuttings have no roots, so they dry out quickly in open air. A mist chamber keeps the air humid with short, timed bursts of mist until roots form.',
    features: ['Chamber construction', 'Misting system installation', 'Humidity control', 'Maintenance support'],
    goodFor: ['Fruit and flower nurseries', 'Forestry clones', 'Tissue culture hardening'],
    prepare: ['Number of cuttings per batch', 'Plant species', 'Space available', 'Water quality and pressure'],
    products: ['mist-chamber-sheet', 'fogger', 'seedling-tray', 'coco-peat'],
  },
  {
    slug: 'solar-dryer',
    name: 'Solar Dryer',
    summary: 'Solar drying systems for farm produce.',
    body: 'Drying in the open exposes produce to dust, insects and sudden rain. A solar dryer uses the same sun inside a closed space, which gives cleaner produce and more even drying.',
    features: ['Custom dryer design', 'Solar panel installation', 'Temperature monitoring', 'Energy efficient operation'],
    goodFor: ['Chilli, turmeric and spices', 'Fruit and vegetable slices', 'Herbs, coconut and fish'],
    prepare: ['Product to be dried', 'Fresh weight per batch', 'Open space with full sun', 'Fan power available, if any'],
    products: ['uv-polyhouse-film', 'axial-fan', 'fasteners', 'aluminum-channel'],
  },
  {
    slug: 'poly-carbonate-solar-dryer',
    name: 'Poly-Carbonate Solar Dryer',
    summary: 'Durable polycarbonate solar dryers for efficient drying.',
    body: 'Polycarbonate sheet is stiffer than film and holds heat better, so it suits a permanent dryer in regular use. It costs more at the start but does not need re-covering the way film does.',
    features: ['Polycarbonate construction', 'Enhanced heat retention', 'UV protection', 'Weather resistant design'],
    goodFor: ['Farmer producer groups', 'Food processing units', 'Drying through the year'],
    prepare: ['Product and weight per batch', 'Floor area available', 'Wind exposure at the site', 'Trays or floor drying'],
    products: ['axial-fan', 'fasteners', 'aluminum-channel', 'sheet-fixing-tape'],
  },
  {
    slug: 'agronomy-consulting',
    name: 'Agronomy Consulting',
    summary: 'Advice on soil, crops, pests and yield.',
    body: 'Good structures still need good growing. We look at your soil, water and crop plan, and help you fix problems before they cost you a harvest.',
    features: ['Crop planning for maximum yield', 'Soil analysis and recommendations', 'Pest and disease management', 'Yield optimisation strategies'],
    goodFor: ['First-time growers', 'Farms with falling yields', 'Changing to a new crop'],
    prepare: ['Soil and water test reports', 'Photos of the problem', 'Crop history', 'What you have already tried'],
    products: ['vermi-compost', 'coco-peat', 'azolla-beds', 'mulch-films'],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
