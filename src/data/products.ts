export type CategoryId = 'nets' | 'films' | 'bags' | 'structure' | 'climate' | 'hydro' | 'soil'

export type Category = { id: CategoryId; name: string; blurb: string; cover: string }

/** `cover` is the slug of the product whose picture represents the category. */
export const categories: Category[] = [
  { id: 'nets', name: 'Nets and covers', blurb: 'Shade, insect, hail and support nets, plus fruit and bunch covers', cover: 'shade-nets' },
  { id: 'films', name: 'Films and liners', blurb: 'Polyhouse film, mulch film, pond liners and chamber sheet', cover: 'mulch-films' },
  { id: 'bags', name: 'Bags, pots and trays', blurb: 'Grow bags, nursery bags, pots and seedling trays', cover: 'seedling-tray' },
  { id: 'structure', name: 'Structure and fixing', blurb: 'Channel, springs, fasteners and tape for greenhouses', cover: 'greenhouse-accessories' },
  { id: 'climate', name: 'Climate and irrigation', blurb: 'Fans, cooling pads, foggers and drippers', cover: 'honey-comb-cooling-pad' },
  { id: 'hydro', name: 'Hydroponics', blurb: 'Trays, net cups, frames and containers', cover: 'hydroponics-tray' },
  { id: 'soil', name: 'Soil and composting', blurb: 'Vermicompost, coco peat, top soil and growing beds', cover: 'azolla-beds' },
]

export type Product = {
  slug: string
  name: string
  category: CategoryId
  /** Default unit offered in the quote list. */
  unit: string
  summary: string
  body: string
  specs?: string[]
  /** Other names customers search for. */
  keywords?: string[]
  variants: { name: string; description: string }[]
  uses: string[]
  /** What the customer should tell us to get an accurate quote. */
  ask: string[]
}

export const products: Product[] = [
  {
    slug: "shade-nets",
    name: "Shade Nets",
    category: "nets",
    unit: "sq m",
    summary: "High-quality shade nets for various agricultural applications.",
    body: "Shade net cuts harsh sun and lowers heat stress while still letting air through. The percentage tells you how much light is blocked, so the right one depends on your crop and how strong the summer sun is at your site.",
    variants: [
      {
        name: "35% Shade",
        description: "Light protection, ideal for nurseries and delicate plants."
      },
      {
        name: "50% Shade",
        description: "Balanced protection for most agricultural applications."
      },
      {
        name: "75% Shade",
        description: "High protection for sensitive crops and extreme climates."
      },
      {
        name: "90% Shade",
        description: "Maximum protection for very sensitive plants and storage."
      }
    ],
    uses: [
      "Vegetable and flower nurseries",
      "Shade net houses",
      "Leafy greens and ornamentals",
      "Cattle and poultry sheds, drying yards"
    ],
    ask: [
      "Shade percentage and colour",
      "Width and total length, or the area to cover",
      "Crop you are growing"
    ],
    specs: [
      "35%, 50% and 75% shade in 130 GSM, 3 m width"
    ]
  },
  {
    slug: "insect-proof-net",
    name: "Insect Proof Net",
    category: "nets",
    unit: "sq m",
    summary: "Fine mesh nets providing protection against insects and pests.",
    body: "A fine woven net for the sides, vents and doors of a polyhouse. Mesh count is a trade-off: a higher number stops smaller insects but also slows the air, so allow for more vent area with finer mesh.",
    variants: [
      {
        name: "40 Mesh",
        description: "For larger insects such as moths, beetles and fruit flies, with the best airflow."
      },
      {
        name: "50 Mesh",
        description: "For most common farm pests, including whitefly, aphids and leaf miner."
      },
      {
        name: "80 Mesh",
        description: "Finest mesh, for very small insects such as thrips. Needs extra vent area."
      }
    ],
    uses: [
      "Side walls and vents of polyhouses",
      "Virus-sensitive crops such as tomato, chilli and papaya",
      "Seedling nurseries",
      "Double-door entry rooms"
    ],
    ask: [
      "Mesh count",
      "Width and total length",
      "Where it will be fitted: sides, vents or full cover"
    ]
  },
  {
    slug: "anti-hail-net",
    name: "Anti Hail Net",
    category: "nets",
    unit: "sq m",
    summary: "Protective nets for crops against hail damage and severe weather.",
    body: "A strong open net stretched over the crop so that hailstones are caught before they reach fruit and leaves. It can stay up through the season and also helps keep birds away.",
    variants: [
      {
        name: "Standard Mesh",
        description: "Standard mesh nets for basic hail protection."
      },
      {
        name: "Heavy Duty",
        description: "Heavy-duty nets for enhanced protection against severe hail."
      },
      {
        name: "Premium Grade",
        description: "Premium quality nets with superior strength and UV resistance."
      }
    ],
    uses: [
      "Grapes, pomegranate and apple orchards",
      "High-value vegetables",
      "Nurseries in hail-prone areas"
    ],
    ask: [
      "Area to cover and row spacing",
      "Whether you already have posts and wires",
      "Season you need it for"
    ]
  },
  {
    slug: "crop-supporting-net",
    name: "Crop Supporting Net",
    category: "nets",
    unit: "rolls",
    summary: "Strong support nets for climbing crops and heavy fruits.",
    body: "Support netting carries the weight of climbing crops, keeping vines upright and fruit off the ground. Plants get better light and air, and picking is quicker.",
    variants: [
      {
        name: "Climbing Support",
        description: "Vertical support nets for climbing plants like beans and peas."
      },
      {
        name: "Fruit Support",
        description: "Heavy-duty nets to support weight of melons and large fruits."
      },
      {
        name: "Vine Training",
        description: "Training nets for grape vines and other climbing crops."
      }
    ],
    uses: [
      "Cucumber, bitter gourd and beans",
      "Melons and other heavy fruit",
      "Cut flowers such as carnation and chrysanthemum",
      "Grape and passion fruit vines"
    ],
    ask: [
      "Crop and row length",
      "Trellis height",
      "Mesh opening, if you have a preference"
    ]
  },
  {
    slug: "shade-net-stitching-rope",
    name: "Shade Net Stitching Rope",
    category: "nets",
    unit: "rolls",
    summary: "Durable ropes for shade net installation and stitching applications.",
    body: "Rope for joining shade net panels edge to edge and lacing them to the structure. A properly stitched net stays tight and is far less likely to tear in wind.",
    variants: [
      {
        name: "Standard Strength",
        description: "Standard strength ropes for regular shade net stitching applications."
      },
      {
        name: "Heavy Duty",
        description: "Heavy-duty ropes for high-tension shade net installations."
      },
      {
        name: "UV Resistant",
        description: "UV resistant ropes for long-lasting outdoor performance."
      }
    ],
    uses: [
      "Joining shade net widths",
      "Lacing net to pipes and wires",
      "Repairing torn sections"
    ],
    ask: [
      "Total stitching length",
      "Thickness, if known",
      "Net it will be used with"
    ]
  },
  {
    slug: "banana-bunch-cover",
    name: "Banana Bunch Cover",
    category: "nets",
    unit: "pcs",
    summary: "Protective covers for banana bunches to ensure quality fruit development.",
    body: "A sleeve slipped over the bunch after it emerges. It protects the fingers from insects, dust, leaf rub and sunburn, which means cleaner skin and a better grade at market.",
    variants: [
      {
        name: "Blue Cover",
        description: "Standard blue covers for banana bunch protection with UV resistance."
      },
      {
        name: "White Cover",
        description: "Reflective white covers that provide cooling effect for bananas."
      },
      {
        name: "Perforated Cover",
        description: "Breathable perforated covers allowing air circulation."
      }
    ],
    uses: [
      "Export and premium banana",
      "Plantations in windy or dusty areas",
      "Cool-season bunch development"
    ],
    ask: [
      "Number of bunches",
      "Cover colour and length",
      "Banana variety"
    ]
  },
  {
    slug: "fruit-cover",
    name: "Fruit Cover",
    category: "nets",
    unit: "pcs",
    summary: "Specialized covers for protecting various fruits during growth.",
    body: "Individual covers put over young fruit. They keep off fruit fly, birds and scratches, and reduce the need to spray close to harvest.",
    variants: [
      {
        name: "Paper Bags",
        description: "Biodegradable paper bags for organic fruit protection."
      },
      {
        name: "Non-Woven Covers",
        description: "Breathable non-woven fabric covers for delicate fruits."
      },
      {
        name: "Mesh Covers",
        description: "Fine mesh covers protecting against insects and birds."
      }
    ],
    uses: [
      "Mango, guava and pomegranate",
      "Custard apple and dragon fruit",
      "Residue-conscious growing"
    ],
    ask: [
      "Fruit and average size at harvest",
      "Quantity",
      "Paper, non-woven or mesh"
    ]
  },
  {
    slug: "uv-polyhouse-film",
    keywords: ['polythene sheet', 'polyhouse sheet', 'greenhouse sheet'],
    name: "UV Stabilised Polyhouse Film",
    category: "films",
    unit: "sq m",
    summary: "Greenhouse covering film with long-lasting UV protection and good light transmission.",
    body: "The clear covering for polyhouses and tunnels. UV stabilisers slow down sun damage so the film keeps its strength and light transmission for longer than ordinary plastic sheet.",
    variants: [
      {
        name: "200 Micron",
        description: "UV stabilised film for greenhouse covering."
      }
    ],
    uses: [
      "New polyhouses",
      "Re-covering older structures",
      "Low tunnels and rain shelters"
    ],
    ask: [
      "Roof and side dimensions",
      "Clear or diffused light",
      "New structure or replacement cover"
    ],
    specs: [
      "200 micron"
    ]
  },
  {
    slug: "mulch-films",
    keywords: ['mulching sheet', 'polythene'],
    name: "Mulch Films",
    category: "films",
    unit: "rolls",
    summary: "Premium mulch films for better crop yield and weed control.",
    body: "Film laid over the bed before planting. It holds soil moisture and keeps fruit clean. Black and silver film also stop weeds. Transparent film lets light through, so it warms the soil but does not control weeds.",
    variants: [
      {
        name: "Black Mulch",
        description: "Controls weed growth and maintains soil moisture. Perfect for most crops."
      },
      {
        name: "Silver Mulch",
        description: "Reflects light to improve plant growth and repels insects naturally."
      },
      {
        name: "Transparent Mulch",
        description: "Allows light penetration while protecting soil and conserving moisture."
      }
    ],
    uses: [
      "Tomato, chilli, brinjal and capsicum",
      "Watermelon and muskmelon",
      "Strawberry",
      "Drip-irrigated raised beds"
    ],
    ask: [
      "Colour",
      "Bed width and total bed length",
      "Crop and plant spacing"
    ],
    specs: [
      "black and silver film in 25 micron, 1.2 m width"
    ]
  },
  {
    slug: "bio-degradable-mulch-film",
    name: "Bio-degradable Mulch Film",
    category: "films",
    unit: "rolls",
    summary: "Eco-friendly biodegradable mulch films for sustainable agriculture.",
    body: "Works like regular mulch film during the crop, then breaks down in the soil. There is no plastic to lift and dispose of after harvest, which saves labour on short-duration crops.",
    variants: [
      {
        name: "Standard Thickness",
        description: "Standard biodegradable mulch film for general agricultural use."
      },
      {
        name: "Heavy Duty",
        description: "Heavy-duty biodegradable film for extended crop protection."
      },
      {
        name: "Premium Grade",
        description: "Premium grade eco-friendly mulch with enhanced decomposition."
      }
    ],
    uses: [
      "Short-duration vegetables",
      "Farms cutting down on plastic waste",
      "Fields where film removal is costly"
    ],
    ask: [
      "Crop duration",
      "Bed width and total bed length",
      "Colour preference"
    ]
  },
  {
    slug: "pond-liners",
    keywords: ['tarpaulin', 'pond sheet'],
    name: "Pond Liners",
    category: "films",
    unit: "sq m",
    summary: "Durable pond liners for water storage and management.",
    body: "A waterproof lining for farm ponds and storage tanks. Lining a pond stops seepage losses, so the water you collect or pump is still there when the crop needs it.",
    variants: [
      {
        name: "HDPE Liners",
        description: "Tough and puncture-resistant, for large permanent ponds."
      },
      {
        name: "LDPE Liners",
        description: "More flexible, for smaller ponds and irregular shapes."
      },
      {
        name: "Geomembranes",
        description: "Heavier-duty lining for large reservoirs and demanding sites."
      }
    ],
    uses: [
      "Farm ponds and rainwater storage",
      "Fish and shrimp culture",
      "Canals and nutrient tanks"
    ],
    ask: [
      "Pond length, width and depth",
      "Side slope",
      "What the water will be used for"
    ]
  },
  {
    slug: "mist-chamber-sheet",
    name: "Mist Chamber Sheet",
    category: "films",
    unit: "sq m",
    summary: "Specialized sheets for mist propagation chambers and nurseries.",
    body: "Sheet for enclosing propagation chambers. It holds in humidity around cuttings and young plants so they root before they dry out.",
    variants: [
      {
        name: "Standard Grade",
        description: "Standard grade sheets suitable for general mist chamber applications."
      },
      {
        name: "UV Stabilized",
        description: "UV stabilized sheets for extended outdoor durability."
      },
      {
        name: "Heavy Duty",
        description: "Heavy-duty sheets for intensive propagation chamber use."
      }
    ],
    uses: [
      "Rooting of cuttings",
      "Grafted plant healing",
      "Tissue culture hardening"
    ],
    ask: [
      "Chamber dimensions",
      "Indoor or outdoor use",
      "Number of layers"
    ]
  },
  {
    slug: "hdpe-grow-bags",
    name: "HDPE Grow Bags",
    category: "bags",
    unit: "pcs",
    summary: "Durable HDPE grow bags for container gardening and nursery applications.",
    body: "Woven or sheet HDPE bags that stand up to handling, watering and sun. They are reusable across several crops and suit terraces as well as commercial rows.",
    variants: [
      {
        name: "Standard Type",
        description: "Standard HDPE grow bags suitable for most container gardening needs."
      },
      {
        name: "Heavy Duty",
        description: "Reinforced heavy-duty bags for larger plants and extended use."
      },
      {
        name: "UV Stabilized",
        description: "UV-protected bags for outdoor use and long-term durability."
      }
    ],
    uses: [
      "Terrace and kitchen gardens",
      "Commercial vegetable rows",
      "Fruit plants and saplings"
    ],
    ask: [
      "Diameter and height",
      "Quantity",
      "Crop to be planted"
    ]
  },
  {
    slug: "hdpe-grow-bag-roll",
    name: "HDPE Grow Bag Roll",
    category: "bags",
    unit: "rolls",
    summary: "HDPE grow bag rolls for custom sizing and bulk applications.",
    body: "Continuous roll that you cut and fill to the length you need. Useful for long rows where fitting individual bags would take too much time.",
    variants: [
      {
        name: "Standard Width",
        description: "Standard width HDPE rolls for general-purpose applications."
      },
      {
        name: "Medium Thickness",
        description: "Medium thickness rolls balancing strength and flexibility."
      },
      {
        name: "Heavy Gauge",
        description: "Heavy gauge rolls for maximum durability and strength."
      }
    ],
    uses: [
      "Long trough-style beds",
      "Custom bag sizes",
      "Commercial soilless growing"
    ],
    ask: [
      "Roll width",
      "Thickness",
      "Total running length"
    ]
  },
  {
    slug: "bw-grow-bags",
    name: "B/W Grow Bags",
    category: "bags",
    unit: "pcs",
    summary: "Black and white grow bags for optimal temperature control.",
    body: "White outside to reflect heat, black inside to block light from the roots. Root temperature stays steadier than in an all-black bag, which matters in a hot polyhouse.",
    variants: [
      {
        name: "Standard B/W",
        description: "Standard black and white bags for temperature regulation."
      },
      {
        name: "Heavy Duty B/W",
        description: "Reinforced black and white bags for demanding applications."
      },
      {
        name: "Premium B/W",
        description: "Premium quality B/W bags with enhanced durability."
      }
    ],
    uses: [
      "Coco peat growing",
      "Tomato, cucumber and capsicum in polyhouses",
      "Hot locations"
    ],
    ask: [
      "Bag size",
      "Quantity",
      "Growing medium you plan to use"
    ]
  },
  {
    slug: "rectangular-poly-bag-bw",
    name: "Rectangular Poly Bag B/W",
    category: "bags",
    unit: "pcs",
    summary: "Rectangular black and white poly bags for specialized growing applications.",
    body: "A long, low slab-style bag that holds several plants in a row. White outside and black inside, and normally laid end to end along a drip line.",
    variants: [
      {
        name: "Small Size",
        description: "Small rectangular B/W poly bags for nursery plants."
      },
      {
        name: "Medium Size",
        description: "Medium-sized bags for general growing applications."
      },
      {
        name: "Large Size",
        description: "Large rectangular bags for commercial plant production."
      }
    ],
    uses: [
      "Soilless slab culture",
      "Strawberry and leafy crops",
      "Drip-fed polyhouse rows"
    ],
    ask: [
      "Length, width and height",
      "Plants per bag",
      "Quantity"
    ]
  },
  {
    slug: "nursery-bags",
    keywords: ['polythene cover', 'poly bag'],
    name: "Nursery Bags",
    category: "bags",
    unit: "kg",
    summary: "Professional nursery bags for seedlings and plant propagation.",
    body: "Poly bags for raising seedlings and saplings until they are ready to plant out. Drain holes keep the roots from sitting in water.",
    variants: [
      {
        name: "Small Size",
        description: "Compact nursery bags ideal for seedlings and small plants."
      },
      {
        name: "Medium Size",
        description: "Medium-sized bags perfect for saplings and growing plants."
      },
      {
        name: "Large Size",
        description: "Large capacity bags for mature plants and extended growth."
      }
    ],
    uses: [
      "Forestry and fruit nurseries",
      "Coffee, tea and spice seedlings",
      "Ornamental plants"
    ],
    ask: [
      "Bag size",
      "Quantity by number or weight",
      "Punched or plain"
    ]
  },
  {
    slug: "decorative-grow-bag",
    name: "Decorative Grow Bag",
    category: "bags",
    unit: "pcs",
    summary: "Attractive decorative grow bags for home and garden use.",
    body: "Grow bags that look good on a balcony or at a shop front while giving the plant the same root room as a standard bag.",
    variants: [
      {
        name: "Small Size",
        description: "Small decorative bags perfect for herbs and small plants."
      },
      {
        name: "Medium Size",
        description: "Medium-sized decorative bags for ornamental plants and vegetables."
      },
      {
        name: "Large Size",
        description: "Large decorative bags suitable for trees and bigger plants."
      }
    ],
    uses: [
      "Balconies and terraces",
      "Retail and gifting",
      "Offices and cafes"
    ],
    ask: [
      "Size",
      "Quantity",
      "Colours or designs you like"
    ]
  },
  {
    slug: "plastic-pots",
    name: "Plastic Pots",
    category: "bags",
    unit: "pcs",
    summary: "Durable plastic pots for container gardening and plant cultivation.",
    body: "Light, stackable pots for nurseries and homes. Easy to move, clean and reuse from one batch of plants to the next.",
    variants: [
      {
        name: "Small Size",
        description: "Small pots ideal for seedlings and small ornamental plants."
      },
      {
        name: "Medium Size",
        description: "Medium-sized pots for general container gardening."
      },
      {
        name: "Large Size",
        description: "Large pots suitable for mature plants and small trees."
      }
    ],
    uses: [
      "Retail nurseries",
      "Home gardens",
      "Indoor plants"
    ],
    ask: [
      "Pot diameter",
      "Quantity",
      "Colour, and whether you need base plates"
    ]
  },
  {
    slug: "seedling-tray",
    keywords: ['pro tray'],
    name: "Seedling Tray",
    category: "bags",
    unit: "pcs",
    summary: "Multi-cell seedling trays for efficient seed germination and propagation.",
    body: "Each seedling grows in its own cell, so roots are not disturbed at transplanting and the crop gets away evenly. More cells means more plants per tray but less room for each.",
    variants: [
      {
        name: "50 Cell",
        description: "50-cell trays for larger seedlings and transplant production."
      },
      {
        name: "72 Cell",
        description: "72-cell trays for medium-sized seedling propagation."
      },
      {
        name: "128 Cell",
        description: "128-cell trays for high-density seed germination."
      }
    ],
    uses: [
      "Vegetable seedling nurseries",
      "Flower plugs",
      "Hydroponic starter plants"
    ],
    ask: [
      "Cells per tray",
      "Quantity",
      "Crop"
    ]
  },
  {
    slug: "greenhouse-accessories",
    name: "Greenhouse Accessories",
    category: "structure",
    unit: "pcs",
    summary: "Essential accessories for greenhouse construction and maintenance.",
    body: "The small parts that hold a greenhouse together. If you are building new or repairing an old structure, send us your drawing or a photo and we will help you list what is needed.",
    variants: [
      {
        name: "Clips",
        description: "Snap-on clips for holding film and net to pipe."
      },
      {
        name: "Springs",
        description: "Zig zag springs that lock covers into the channel."
      },
      {
        name: "Profiles",
        description: "Aluminium profiles for edges, gutters and side walls."
      },
      {
        name: "Fasteners",
        description: "Bolts, nuts and screws for the frame."
      }
    ],
    uses: [
      "New greenhouse construction",
      "Re-covering and repairs",
      "Extensions to existing structures"
    ],
    ask: [
      "Pipe size",
      "Structure dimensions",
      "Photos of any part you are replacing"
    ]
  },
  {
    slug: "aluminum-channel",
    keywords: ['aluminium profile'],
    name: "Aluminum Channel",
    category: "structure",
    unit: "m",
    summary: "Durable aluminum channels for greenhouse structural framework.",
    body: "The locking profile fixed along the frame. The film or net sits inside the channel and is held there by a zig zag spring, so it can be tightened or replaced without damage.",
    variants: [
      {
        name: "Standard Profile",
        description: "Standard aluminum profiles for general greenhouse framework."
      },
      {
        name: "Heavy Duty",
        description: "Reinforced heavy-duty channels for large greenhouse structures."
      },
      {
        name: "Custom Length",
        description: "Custom-cut aluminum channels for specific project requirements."
      }
    ],
    uses: [
      "Fixing polyhouse film",
      "Fixing insect and shade net",
      "Gutter and side-wall edges"
    ],
    ask: [
      "Total running length",
      "Piece length",
      "Used for film, net or both"
    ]
  },
  {
    slug: "zig-zag-spring",
    name: "Zig Zag Spring",
    category: "structure",
    unit: "pcs",
    summary: "Spring accessories for secure shade net and film installation.",
    body: "Spring wire pressed into the aluminium channel to lock film or net in place. It grips along the full length instead of at single points, so the cover does not tear at the fixings.",
    variants: [
      {
        name: "Standard Spring",
        description: "Standard zig-zag springs for regular shade net installation."
      },
      {
        name: "Heavy Duty Spring",
        description: "Heavy-duty springs for high-tension applications."
      },
      {
        name: "Galvanized Spring",
        description: "Corrosion-resistant galvanized springs for long-term use."
      }
    ],
    uses: [
      "Locking film into channel",
      "Locking net into channel",
      "Double-layer covering"
    ],
    ask: [
      "Total running length",
      "Coated or galvanised",
      "Channel it will be used with"
    ]
  },
  {
    slug: "fasteners",
    name: "Fasteners",
    category: "structure",
    unit: "pcs",
    summary: "High-quality fasteners for greenhouse construction and maintenance.",
    body: "Clips, bolts and screws for putting the frame together and fixing the cover. Greenhouses are humid, so corrosion resistance matters more here than in a dry building.",
    variants: [
      {
        name: "Clips",
        description: "Secure clips for fastening greenhouse covering materials."
      },
      {
        name: "Bolts",
        description: "Heavy-duty bolts for structural greenhouse assembly."
      },
      {
        name: "Screws",
        description: "Corrosion-resistant screws for greenhouse applications."
      }
    ],
    uses: [
      "Frame assembly",
      "Cover fixing",
      "General maintenance"
    ],
    ask: [
      "Type and size",
      "Quantity",
      "Pipe or section it will fix to"
    ]
  },
  {
    slug: "sheet-fixing-tape",
    name: "Sheet Fixing Tape",
    category: "structure",
    unit: "rolls",
    summary: "Strong adhesive tapes for securing greenhouse sheets and films.",
    body: "Adhesive tape for joining sheets, sealing gaps and patching small tears before wind turns them into large ones.",
    variants: [
      {
        name: "Standard Width",
        description: "Standard width tapes for general sheet fixing applications."
      },
      {
        name: "Heavy Duty",
        description: "Heavy-duty tapes with strong adhesion for demanding conditions."
      },
      {
        name: "Weather Resistant",
        description: "Weather resistant tapes for all-season outdoor use."
      }
    ],
    uses: [
      "Film repairs",
      "Sealing joints and overlaps",
      "Protecting film where it touches the frame"
    ],
    ask: [
      "Tape width",
      "Number of rolls",
      "Film or sheet it will be used on"
    ]
  },
  {
    slug: "axial-fan",
    name: "Axial Fan",
    category: "climate",
    unit: "pcs",
    summary: "Efficient axial fans for greenhouse ventilation and air circulation.",
    body: "Hung inside the greenhouse to keep air moving through the crop. Moving air evens out temperature and humidity and helps leaves dry, which discourages fungal disease.",
    variants: [
      {
        name: "Small Capacity",
        description: "Compact axial fans for small to medium greenhouse spaces."
      },
      {
        name: "Medium Capacity",
        description: "Medium capacity fans for optimal air circulation."
      },
      {
        name: "Large Capacity",
        description: "High-capacity fans for large commercial greenhouses."
      }
    ],
    uses: [
      "Air circulation in polyhouses",
      "Mixing air in closed cultivation",
      "Workshops and sheds"
    ],
    ask: [
      "Greenhouse length, width and height",
      "Single or three phase supply",
      "Quantity"
    ]
  },
  {
    slug: "industrial-exhaust-fan",
    name: "Industrial Exhaust Fan",
    category: "climate",
    unit: "pcs",
    summary: "Heavy-duty exhaust fans for large-scale agricultural and industrial use.",
    body: "A large wall-mounted fan with shutters that pulls hot air out. Paired with a cooling pad on the opposite wall, it draws fresh, cooled air across the whole crop.",
    variants: [
      {
        name: "Standard Duty",
        description: "Standard industrial exhaust fans for general applications."
      },
      {
        name: "Heavy Duty",
        description: "Heavy-duty fans for continuous operation in demanding environments."
      },
      {
        name: "High Capacity",
        description: "High-capacity exhaust systems for large-scale facilities."
      }
    ],
    uses: [
      "Fan-and-pad cooling",
      "Poultry and dairy sheds",
      "Factories and warehouses"
    ],
    ask: [
      "Building length, width and height",
      "Power supply",
      "Whether you also need cooling pads"
    ]
  },
  {
    slug: "honey-comb-cooling-pad",
    keywords: ['cellulose pad'],
    name: "Honey-comb Cooling Pad",
    category: "climate",
    unit: "sq m",
    summary: "Evaporative cooling pads for efficient greenhouse temperature control.",
    body: "Water runs down the pad while the exhaust fans pull air through it. The air cools as the water evaporates. It works best when the outside air is dry.",
    variants: [
      {
        name: "Standard Thickness",
        description: "Standard thickness cooling pads for regular greenhouse cooling."
      },
      {
        name: "Premium Quality",
        description: "Premium quality pads with enhanced cooling efficiency."
      },
      {
        name: "Heavy Duty",
        description: "Heavy-duty pads for intensive cooling requirements."
      }
    ],
    uses: [
      "Fan-and-pad cooled polyhouses",
      "Poultry and livestock sheds",
      "Industrial air cooling"
    ],
    ask: [
      "Pad height, width and thickness",
      "Number of fans",
      "With or without frame and pump"
    ]
  },
  {
    slug: "fogger",
    keywords: ['mister'],
    name: "Fogger",
    category: "climate",
    unit: "pcs",
    summary: "High-quality fogging systems for greenhouse humidity and cooling control.",
    body: "Releases a very fine spray that hangs in the air to raise humidity and bring the temperature down. Finer droplets need higher pressure but wet the leaves less.",
    variants: [
      {
        name: "Low Pressure",
        description: "Low pressure fogging systems ideal for small greenhouse applications."
      },
      {
        name: "Medium Pressure",
        description: "Medium pressure foggers for balanced humidity and cooling control."
      },
      {
        name: "High Pressure",
        description: "High pressure fogging systems for maximum cooling efficiency."
      }
    ],
    uses: [
      "Polyhouse cooling",
      "Mushroom and orchid houses",
      "Propagation and hardening"
    ],
    ask: [
      "Area to cover",
      "Pump pressure available",
      "Water quality: borewell, tank or treated"
    ]
  },
  {
    slug: "dripper",
    keywords: ['drip irrigation'],
    name: "Dripper",
    category: "climate",
    unit: "pcs",
    summary: "Precision drip irrigation systems for efficient water delivery.",
    body: "Delivers water and nutrients to the root zone a little at a time. Less water is lost, the path between rows stays dry and every plant gets a similar share.",
    variants: [
      {
        name: "Inline Dripper",
        description: "Inline drippers for uniform water distribution in drip lines."
      },
      {
        name: "Adjustable Dripper",
        description: "Adjustable flow drippers for customized irrigation control."
      },
      {
        name: "Pressure Compensating",
        description: "Pressure compensating drippers for consistent flow across terrain."
      }
    ],
    uses: [
      "Row crops and orchards",
      "Grow bags and pots",
      "Fertigation systems"
    ],
    ask: [
      "Crop and plant spacing",
      "Total area or number of plants",
      "Water source and slope of the land"
    ]
  },
  {
    slug: "hydroponics-tray",
    name: "Hydroponics Tray",
    category: "hydro",
    unit: "pcs",
    summary: "Professional trays for hydroponic growing systems and setups.",
    body: "Trays that hold plants and channel nutrient solution past the roots. Suitable for leafy greens, microgreens and fodder.",
    variants: [
      {
        name: "Small Size",
        description: "Compact trays suitable for small-scale hydroponic setups."
      },
      {
        name: "Medium Size",
        description: "Medium-sized trays for standard hydroponic growing systems."
      },
      {
        name: "Large Size",
        description: "Large capacity trays for commercial hydroponic operations."
      }
    ],
    uses: [
      "Lettuce and leafy greens",
      "Microgreens",
      "Green fodder"
    ],
    ask: [
      "Tray size",
      "Quantity",
      "Crop and system type"
    ]
  },
  {
    slug: "hydroponics-accessories",
    name: "Hydroponics Accessories",
    category: "hydro",
    unit: "pcs",
    summary: "Essential accessories for complete hydroponic system setup.",
    body: "Net cups, frames and containers to complete or expand a hydroponic system.",
    variants: [
      {
        name: "Growing Cups",
        description: "Net cups and growing containers for hydroponic plant support."
      },
      {
        name: "Support Frames",
        description: "Structural frames and stands for hydroponic system setup."
      },
      {
        name: "Nutrient Containers",
        description: "Specialized containers for nutrient solution storage and management."
      }
    ],
    uses: [
      "New hydroponic systems",
      "Expanding an existing unit",
      "Hobby and school projects"
    ],
    ask: [
      "System type: NFT, DWC or other",
      "Number of plants",
      "Parts you already have"
    ]
  },
  {
    slug: "vermi-compost",
    name: "Vermi Compost",
    category: "soil",
    unit: "kg",
    summary: "Premium quality vermicompost for organic soil enrichment.",
    body: "Compost made by earthworms. It adds organic matter, improves soil structure and feeds the soil life that makes nutrients available to the plant.",
    variants: [
      {
        name: "Standard Grade",
        description: "Standard grade vermicompost for general soil enrichment."
      },
      {
        name: "Enriched Formula",
        description: "Nutrient-enriched vermicompost for enhanced plant growth."
      },
      {
        name: "Premium Quality",
        description: "Premium quality vermicompost with superior organic content."
      }
    ],
    uses: [
      "Organic farming",
      "Potting mixes",
      "Lawns and gardens"
    ],
    ask: [
      "Quantity in kg or tonnes",
      "Pack size",
      "Delivery location"
    ]
  },
  {
    slug: "top-soil",
    name: "Top Soil",
    category: "soil",
    unit: "kg",
    summary: "High-quality topsoil for gardening and agricultural applications.",
    body: "Fertile surface soil for filling beds, pots and landscapes where the existing soil is poor or has been removed.",
    variants: [
      {
        name: "Garden Grade",
        description: "Garden grade topsoil ideal for home gardening and landscaping."
      },
      {
        name: "Premium Mix",
        description: "Premium topsoil blend enriched with organic matter."
      },
      {
        name: "Organic Blend",
        description: "Organic topsoil blend for chemical-free cultivation."
      }
    ],
    uses: [
      "Raised beds and terraces",
      "Landscaping",
      "Potting mixes"
    ],
    ask: [
      "Quantity",
      "Bagged or bulk load",
      "Delivery location"
    ]
  },
  {
    slug: "coco-peat",
    keywords: ['coco pith', 'coir pith'],
    name: "Coco Peat",
    category: "soil",
    unit: "pcs",
    summary: "Natural coco peat for soil conditioning and growing media.",
    body: "Made from coconut husk. It holds water well while leaving air around the roots, which makes it a common base for potting mixes and soilless growing.",
    variants: [
      {
        name: "Standard Block",
        description: "Compressed coco peat blocks for easy storage and use."
      },
      {
        name: "Expanded Form",
        description: "Ready-to-use expanded coco peat for immediate application."
      },
      {
        name: "Premium Quality",
        description: "Premium quality coco peat with low EC and optimum pH."
      }
    ],
    uses: [
      "Seedling trays",
      "Grow bags and slabs",
      "Potting mixes"
    ],
    ask: [
      "Block size or loose",
      "Quantity",
      "Crop, so we can advise on EC"
    ]
  },
  {
    slug: "vermi-bed",
    name: "Vermi Bed",
    category: "soil",
    unit: "pcs",
    summary: "Specialized beds for vermicomposting and worm farming.",
    body: "A ready-made bed for producing vermicompost on your own farm. It keeps worms contained and shaded, and collects the wash that drains out.",
    variants: [
      {
        name: "Small Size",
        description: "Compact vermi beds suitable for home-scale composting."
      },
      {
        name: "Medium Size",
        description: "Medium-sized beds for small commercial vermicomposting."
      },
      {
        name: "Large Size",
        description: "Large capacity beds for commercial worm farming operations."
      }
    ],
    uses: [
      "On-farm composting",
      "Dairy farms using cow dung",
      "Small compost businesses"
    ],
    ask: [
      "Bed size",
      "Quantity",
      "Material you will compost"
    ]
  },
  {
    slug: "azolla-beds",
    name: "Azolla Beds",
    category: "soil",
    unit: "pcs",
    summary: "Purpose-built beds for azolla cultivation and bio-fertilizer production.",
    body: "Shallow lined beds for growing azolla, a floating fern used as a protein-rich feed supplement and as a green manure in paddy.",
    variants: [
      {
        name: "Standard Size",
        description: "Standard beds for small-scale azolla cultivation."
      },
      {
        name: "Medium Size",
        description: "Medium-sized beds for regular bio-fertilizer production."
      },
      {
        name: "Large Size",
        description: "Large capacity beds for commercial azolla farming."
      }
    ],
    uses: [
      "Cattle, goat and poultry feed supplement",
      "Paddy bio-fertiliser",
      "Integrated farms"
    ],
    ask: [
      "Bed size",
      "Quantity",
      "Number of animals to feed"
    ]
  }
]

export const units = ['pcs', 'rolls', 'sq m', 'm', 'kg']

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!
