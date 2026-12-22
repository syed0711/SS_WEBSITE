export type Post = {
  slug: string
  title: string
  topic: string
  description: string
  image: string
  sections: { heading: string; text: string[]; list?: string[]; table?: { head: string[]; rows: string[][] } }[]
  products: string[]
  service?: string
}

export const posts: Post[] = [
  {
    slug: 'choosing-the-right-shade-net',
    title: 'Choosing the right shade net for your crops',
    topic: 'Products',
    description: 'What the shade percentage means, which one suits common crops, and what to check before you order.',
    image: '/products/shade-nets/main.jpg',
    sections: [
      {
        heading: 'What the percentage means',
        text: [
          'A 50% shade net blocks about half of the sunlight falling on it. A higher number means darker and cooler conditions below, but also less light for the plant to grow on.',
          'Too little shade scorches leaves. Too much makes plants tall, thin and slow to flower. When you are between two options, the lighter net is usually the safer choice for a crop that must flower and fruit.',
        ],
      },
      {
        heading: 'A starting point by use',
        text: ['Treat this as general guidance. Local sun, season and variety all matter, so ask us or a nearby grower before a large order.'],
        table: {
          head: ['Shade', 'Often used for'],
          rows: [
            ['35%', 'Vegetables such as tomato and chilli, light shade for nurseries'],
            ['50%', 'Leafy greens, many flowers, nurseries in strong sun'],
            ['75%', 'Foliage plants, orchids, hardening of young plants'],
            ['90%', 'Animal sheds, storage, parking and seating areas'],
          ],
        },
      },
      {
        heading: 'Before you order',
        text: ['Net that is loose or badly stitched fails in wind long before the material wears out. Plan the fixing along with the net.'],
        list: [
          'Measure the roof and all four sides, and allow extra for overlaps.',
          'Check the net width so that joints fall on a wire or pipe.',
          'Order stitching rope along with the net.',
          'Ask for UV stabilised net for any outdoor use.',
          'Leave enough height for hot air to rise above the crop.',
        ],
      },
    ],
    products: ['shade-nets', 'shade-net-stitching-rope', 'insect-proof-net'],
    service: 'shade-net-house',
  },
  {
    slug: 'maximizing-yield-with-protected-cultivation',
    title: 'Maximizing yield with protected cultivation',
    topic: 'Growing',
    description: 'Where the extra yield in a polyhouse comes from, and the mistakes that take it away.',
    image: '/images/IMG-20191213-WA0026.jpg',
    sections: [
      {
        heading: 'Where the gain comes from',
        text: [
          'Protected cultivation means growing under a cover that you control: a shade net house, a tunnel, a greenhouse or a polyhouse. The cover does not raise yield by itself. It removes the things that lower it.',
        ],
        list: [
          'Rain stays off the leaves, so there is less fungal disease.',
          'Insect net keeps out many of the pests that carry viruses.',
          'The crop can be grown for longer and sold when prices are better.',
          'Drip irrigation puts water and nutrients where the roots are.',
        ],
      },
      {
        heading: 'Match the structure to the crop',
        text: [
          'If your main problem is strong sun, a shade net house may be all you need. If rain and pests are the problem, look at a naturally ventilated polyhouse. Fan-and-pad cooling makes sense when the crop is valuable enough to pay for the electricity.',
        ],
      },
      {
        heading: 'Common mistakes',
        text: ['Most disappointing polyhouses have one of these problems.'],
        list: [
          'Too little ventilation, so the crop overheats in summer.',
          'A single door that lets insects in each time it opens.',
          'The same crop planted again and again without treating the soil.',
          'No buyer arranged before planting.',
          'Torn film or net left unrepaired.',
        ],
      },
    ],
    products: ['uv-polyhouse-film', 'insect-proof-net', 'mulch-films'],
    service: 'polyhouse-construction',
  },
  {
    slug: 'modern-hydroponics-guide',
    title: 'Modern hydroponics: a guide to soilless farming',
    topic: 'Hydroponics',
    description: 'The main systems, what each one suits, and the daily checks that keep plants healthy.',
    image: '/images/IMG-20210907-WA0025.jpg',
    sections: [
      {
        heading: 'Growing without soil',
        text: [
          'In hydroponics the plant gets its nutrients from water. The roots sit in the solution itself, or in a clean material such as coco peat that is fed by drip. It uses less water than open-field growing when the solution is reused, and it works where the soil is poor.',
        ],
      },
      {
        heading: 'Which system to choose',
        text: ['Start with the crop, then pick the system.'],
        table: {
          head: ['System', 'How it works', 'Suits'],
          rows: [
            ['NFT', 'A thin film of solution flows past the roots', 'Lettuce, herbs'],
            ['DWC', 'Roots hang in aerated solution', 'Leafy greens'],
            ['Drip in grow bags', 'Coco peat bags fed by drippers', 'Tomato, cucumber, capsicum'],
            ['Trays', 'Shallow trays, flooded or sprayed', 'Microgreens, fodder'],
          ],
        },
      },
      {
        heading: 'What to check every day',
        text: ['There is no soil to act as a buffer, so problems show up quickly. A few minutes of checking each morning prevents most of them.'],
        list: [
          'pH: most crops do well between about 5.5 and 6.5.',
          'EC, which tells you how strong the nutrient solution is.',
          'Water temperature, as warm solution holds less oxygen.',
          'Pumps, filters and drippers for blockages.',
          'Root colour. White is healthy; brown and slimy is not.',
        ],
      },
      {
        heading: 'Start small',
        text: ['Run a small unit through one full crop before you expand. You will learn how your water behaves, how much time it takes and what your buyers will pay.'],
      },
    ],
    products: ['hydroponics-tray', 'hydroponics-accessories', 'coco-peat', 'bw-grow-bags'],
    service: 'hydroponics-setup',
  },
  {
    slug: 'automation-in-protected-cultivation',
    title: 'Automation in protected cultivation',
    topic: 'Technology',
    description: 'What is worth automating first, and what you need in place before you begin.',
    image: '/products/industrial-exhaust-fan/main.jpg',
    sections: [
      {
        heading: 'Automate the job that hurts most when missed',
        text: [
          'You do not need a fully automatic farm to benefit. Look for the job where being an hour late does damage. In most polyhouses that is irrigation, followed by cooling.',
        ],
      },
      {
        heading: 'A sensible order',
        text: ['Each step is useful by itself, so you can stop at any point.'],
        list: [
          'A timer on the drip irrigation.',
          'Fans and cooling pads switched by a thermostat.',
          'Fogging controlled by a humidity sensor.',
          'Nutrient dosing controlled by EC and pH.',
          'Phone alerts and remote control.',
        ],
      },
      {
        heading: 'Check these first',
        text: ['Automation depends on what is underneath it. Sort these out before spending on controllers.'],
        list: [
          'Steady power, with backup for fans and pumps.',
          'Good filtration, because foggers and drippers block easily.',
          'Mobile signal or internet, if you want remote alerts.',
          'A manual override that every worker knows how to use.',
          'Somebody responsible for cleaning and checking the sensors.',
        ],
      },
    ],
    products: ['industrial-exhaust-fan', 'honey-comb-cooling-pad', 'fogger', 'dripper'],
    service: 'automation',
  },
]

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)

export function readingMinutes(post: Post) {
  const words = JSON.stringify(post.sections).split(/\s+/).length
  return Math.max(2, Math.round(words / 200))
}
