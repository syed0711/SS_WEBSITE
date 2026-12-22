import type { Point } from './serviceContent'

export type ProductContent = {
  /** What the product is and what it does, in plain words. */
  about: string[]
  usedFor: string[]
  /** How to pick the right type or size. */
  choose: Point[]
  /** Short tips for fitting, using and looking after it. */
  tips: string[]
  /** What helps us prepare a quotation. */
  prepare: string[]
  faqs: { question: string; answer: string }[]
  /** Slugs of products that go with this one. */
  products: string[]
  /** Slugs of the services that use it, and how. */
  services: { slug: string; reason: string }[]
}

/**
 * The text of each product page. It gives general guidance only: sizes, weights
 * and ratings belong in `specs` in products.ts, once they are known.
 */
export const productContent: Record<string, ProductContent> = {
  'shade-nets': {
    about: [
      'Shade net is a knitted net that filters sunlight before it reaches your plants. It lowers heat and glare, softens the force of wind and heavy rain, and still lets air through, so the crop stays cooler without being closed in.',
      'The number in the name is the share of light the net blocks. A 50% net stops about half of the sunlight and a 75% net about three quarters. Matching that number to your crop is the most important choice you make.',
    ],
    usedFor: ['Nurseries', 'Vegetable seedlings', 'Leafy vegetables', 'Ornamental plants', 'Shade net houses', 'Parking & sit-outs'],
    choose: [
      { title: 'Start with the crop', text: 'Many vegetables and nurseries do well under 35% to 50%. Shade-loving foliage plants and orchids often need 75% or more.' },
      { title: 'Think about your sun', text: 'The same crop may need more shade on an open, hot plain than in a cooler hill area.' },
      { title: 'Ask about GSM', text: 'GSM is the weight of the net per square metre. It is separate from the shade percentage, and a heavier net of the same make is usually stronger.' },
    ],
    tips: [
      'Stretch the net evenly and fix it at the edges, so it does not flap and tear.',
      'Leave enough height above the plants for warm air to escape.',
      'Join widths with stitching rope instead of overlapping them loosely.',
    ],
    prepare: ['Shade percentage, or the crop you grow', 'Length and width to be covered', 'Colour, if you have a preference', 'New structure or a replacement net'],
    faqs: [
      { question: 'Can too much shade harm the plants?', answer: 'Yes. With too little light, plants grow tall and weak and may flower or fruit poorly. If you are between two percentages, tell us your crop and location before you decide.' },
      { question: 'Does shade net stop rain or insects?', answer: 'No. Rain passes through with less force, and small insects can get in. Use polyhouse film to keep rain out and insect proof net to keep insects out.' },
      { question: 'How long does a shade net last?', answer: 'It depends on the grade of the net, the sun and wind at your site and how tightly it is fixed. A net that flaps wears out much sooner than one that is held firm.' },
    ],
    products: ['shade-net-stitching-rope', 'insect-proof-net', 'fasteners', 'anti-hail-net'],
    services: [{ slug: 'shade-net-house', reason: 'We design and build the full structure, with the net fitted.' }],
  },

  'mulch-films': {
    about: [
      'Mulch film is a thin plastic sheet laid over the planting bed. The crop grows through holes in the film, while the soil underneath stays covered. This keeps moisture in and, with a dark film, stops most weeds by blocking their light.',
      'The film works best with a drip line laid underneath, so water and feed go straight to the roots. The colour of the film decides what else it does: how it handles light, heat and insects.',
    ],
    usedFor: ['Tomato & chilli', 'Capsicum & brinjal', 'Watermelon & melon', 'Cucumber', 'Strawberry', 'Papaya & orchards'],
    choose: [
      { title: 'Weeds are the problem', text: 'Choose a film that blocks light, such as black or silver-black. Weeds under it cannot grow.' },
      { title: 'Heat or sucking insects', text: 'A silver surface reflects sunlight, which keeps the bed cooler and disturbs insects such as thrips and whiteflies.' },
      { title: 'The soil is too cool', text: 'Transparent film warms the soil the most, but it lets light in, so weeds can grow beneath it.' },
    ],
    tips: [
      'Prepare a smooth, moist, raised bed before laying the film.',
      'Lay the drip line first and check that every outlet works.',
      'Pull the film tight and bury both edges, so wind cannot lift it.',
    ],
    prepare: ['Crop and bed width', 'Total bed length or land area', 'Colour of film', 'One season of use, or longer'],
    faqs: [
      { question: 'Can I use the film for a second crop?', answer: 'Thicker films can sometimes be used again if they are not torn. Thin films are normally meant for one crop. Tell us how long you want it to last and we can suggest a thickness.' },
      { question: 'What do I do with the film after harvest?', answer: 'Remove it from the field and hand it over for recycling where that is possible. Do not plough it in or burn it. If removal is difficult, ask about bio-degradable mulch film.' },
      { question: 'Do I need drip irrigation with mulch?', answer: 'It is strongly recommended. The film stops most overhead water from reaching the soil, so a drip line under it is the simplest way to water the crop.' },
    ],
    products: ['bio-degradable-mulch-film', 'dripper', 'seedling-tray', 'crop-supporting-net'],
    services: [{ slug: 'agronomy-consulting', reason: 'Get help planning beds, spacing and irrigation around your crop.' }],
  },

  'greenhouse-accessories': {
    about: [
      'These are the small parts that hold a greenhouse, polyhouse or shade net house together. Clips grip film or net onto pipes, springs lock the covering into channels, profiles give it a firm edge, and clamps join the pipes of the frame.',
      'They cost little compared with the structure, but they decide how well it stands up to wind. A loose clip or a missing spring lets the film flap, and flapping is what tears it.',
    ],
    usedFor: ['Polyhouses', 'Greenhouses', 'Shade net houses', 'Net & film replacement', 'Repairs after wind', 'Solar dryers'],
    choose: [
      { title: 'Measure the pipe', text: 'Clips and clamps must match the outer diameter of your pipe. Measure it, or send us a photo with a tape across it.' },
      { title: 'Match spring and channel', text: 'The spring has to suit the channel it sits in. Tell us if you are adding to parts you already have.' },
      { title: 'Order for the whole job', text: 'Count the joints and edges, and keep a few spares for repairs.' },
    ],
    tips: [
      'Fix film on a calm day, when it is neither very hot nor cold.',
      'Smooth or cover sharp edges on the frame before the film goes on.',
      'Check clips and springs after every strong wind.',
    ],
    prepare: ['Type of structure', 'Pipe diameter', 'Parts needed and how many', 'Photos of existing parts, for repairs'],
    faqs: [
      { question: 'I only need parts for a repair. Can I order a few?', answer: 'Send us the list with photos and quantities. We will tell you what we can supply and how it can reach you.' },
      { question: 'How do I know which clip fits?', answer: 'Go by the outer diameter of the pipe and by what the clip has to hold: film, net or both. If you are unsure, WhatsApp us a photo.' },
      { question: 'Can you fit the parts as well?', answer: 'We help with installation for our products. Mention it when you ask for a quotation, with photos of the structure.' },
    ],
    products: ['aluminum-channel', 'zig-zag-spring', 'fasteners', 'sheet-fixing-tape'],
    services: [
      { slug: 'green-house', reason: 'Complete greenhouses, designed and installed.' },
      { slug: 'polyhouse-construction', reason: 'Film-covered structures for commercial growing.' },
    ],
  },

  'pond-liners': {
    about: [
      'A pond liner is a waterproof plastic sheet that covers the floor and sides of a pit, so the water you store does not soak into the ground. It turns an ordinary dug pond into dependable storage for the dry months.',
      'Farm ponds, fish tanks and rainwater storage all use the same idea. What changes is the thickness and material of the sheet, which depend on the size of the pond, the ground beneath it and how the pond will be used.',
    ],
    usedFor: ['Farm ponds', 'Rainwater storage', 'Fish & prawn ponds', 'Irrigation tanks', 'Canal lining', 'Ornamental ponds'],
    choose: [
      { title: 'Large or permanent ponds', text: 'HDPE sheet is strong and stands up well to sun, so it suits open farm ponds that must last.' },
      { title: 'Small or curved ponds', text: 'LDPE is softer and folds into corners more easily, which helps in small or irregular shapes.' },
      { title: 'Demanding sites', text: 'Geomembranes are heavier lining sheets for places where leakage or damage would be costly.' },
    ],
    tips: [
      'Remove stones, roots and sharp objects, and level the sides before lining.',
      'Allow extra sheet on all sides, and bury the edge in a trench around the pond.',
      'Keep cattle and sharp tools off the liner, and fence the pond for safety.',
    ],
    prepare: ['Length, width and depth of the pond', 'Slope of the sides', 'Use: irrigation, fish or storage', 'Type of soil, and whether it is stony'],
    faqs: [
      { question: 'How do I work out the size of sheet?', answer: 'Add twice the depth to both the length and the width, then add extra on each side for the trench. With sloping sides the exact figure differs, so send us the pond measurements and we will check it with you.' },
      { question: 'Can a torn liner be repaired?', answer: 'Small holes can usually be patched with the same kind of sheet. The method depends on the material, so tell us which liner you have.' },
      { question: 'Can I keep fish in a lined pond?', answer: 'Yes, lined ponds are widely used for fish. Tell us in advance, so that the material we suggest is suitable for fish.' },
    ],
    products: ['azolla-beds', 'dripper', 'shade-nets'],
    services: [{ slug: 'agronomy-consulting', reason: 'Plan water storage and irrigation around your crop.' }],
  },

  'banana-bunch-cover': {
    about: [
      'A banana bunch cover is a light sleeve pulled over the young bunch while it is still on the plant. It protects the fruit from sun scorch, dust, insects, birds and rubbing leaves until harvest.',
      'The skin is what buyers see first. Covered bunches tend to have cleaner, more evenly coloured fruit with fewer marks, which matters when you sell to better markets.',
    ],
    usedFor: ['Banana plantations', 'Export-quality fruit', 'Premium local markets', 'Windy sites', 'Dusty roadsides', 'Tissue-culture banana'],
    choose: [
      { title: 'Hot, sunny sites', text: 'A white cover reflects more of the sun and helps the bunch stay cooler.' },
      { title: 'General use', text: 'Blue covers are a common choice for everyday protection.' },
      { title: 'Humid places', text: 'Perforated covers let air move and moisture escape, which lowers the risk of rot.' },
    ],
    tips: [
      'Cover the bunch early, soon after the hands have opened.',
      'Tie the cover above the first hand and leave the bottom open for air and water to leave.',
      'Deal with any pest or disease before covering, so it is not closed in with the fruit.',
    ],
    prepare: ['Variety and usual bunch size', 'Number of plants', 'Month you expect bunches', 'Type of cover you prefer'],
    faqs: [
      { question: 'When should I put the cover on?', answer: 'Soon after the bunch has emerged and the bracts have lifted from the hands. Covering late means the skin may already be marked.' },
      { question: 'Can the covers be used again?', answer: 'If they come off clean and untorn, some can be used again. Do not reuse covers from diseased bunches.' },
      { question: 'What size do I need?', answer: 'The cover should be longer than the full-grown bunch and loose enough not to rub. Tell us your variety and typical bunch length.' },
    ],
    products: ['fruit-cover', 'nursery-bags', 'dripper'],
    services: [{ slug: 'agronomy-consulting', reason: 'Advice on fruit quality, feeding and pest control.' }],
  },

  'fruit-cover': {
    about: [
      'Fruit covers are small bags placed over single fruits or clusters while they grow. They form a barrier against fruit flies, birds, dust and sunburn, and help the skin stay smooth and evenly coloured.',
      'Covering takes some labour, so it pays best on fruit that is sold by its looks. It can also lower the need to spray close to harvest.',
    ],
    usedFor: ['Mango', 'Guava', 'Pomegranate', 'Grapes', 'Custard apple', 'Dragon fruit'],
    choose: [
      { title: 'Paper bags', text: 'Shade the fruit well and break down after use. They suit dry weather better than long wet spells.' },
      { title: 'Non-woven covers', text: 'Soft and breathable, so they do not rub delicate skin, and they dry quickly after rain.' },
      { title: 'Mesh covers', text: 'Give the most air and light, and guard against birds and larger insects.' },
    ],
    tips: [
      'Cover fruit after thinning, when it is still small and healthy.',
      'Close the neck firmly around the stalk, so insects cannot crawl in.',
      'Check a few covered fruits every week for pests or trapped water.',
    ],
    prepare: ['Fruit and variety', 'Size of the fruit when ripe', 'Number of fruits or trees', 'Main problem: insects, birds or sun'],
    faqs: [
      { question: 'Do covers stop fruit flies?', answer: 'They help a great deal if they are put on before the flies lay eggs and are closed well at the stalk. A cover put on too late only hides the damage.' },
      { question: 'Will the fruit still colour?', answer: 'It depends on the fruit and the cover. Some fruits need light for full colour, so growers open or remove the cover some days before harvest.' },
      { question: 'Can covers be used again?', answer: 'Mesh and non-woven covers can often be washed and used again if they are not torn. Paper bags are for one use.' },
    ],
    products: ['banana-bunch-cover', 'anti-hail-net', 'insect-proof-net'],
    services: [{ slug: 'agronomy-consulting', reason: 'Plan thinning, covering and pest control for your orchard.' }],
  },

  'insect-proof-net': {
    about: [
      'Insect proof net is a fine woven net that lets air and light pass but keeps insects out. It is fixed on the sides and vents of polyhouses and net houses, where it stops pests before they reach the crop.',
      'Many of the insects it blocks also carry plant viruses, so the net protects against more than chewing and sucking damage. Fewer pests inside means less need to spray.',
    ],
    usedFor: ['Polyhouse sides & vents', 'Vegetable nurseries', 'Seed production', 'Net houses', 'Capsicum & tomato', 'Mist chambers'],
    choose: [
      { title: 'Know the pest', text: 'Mesh is the number of holes per inch. The higher the number, the smaller the insect it stops.' },
      { title: 'Balance with air', text: 'A finer mesh also slows the air. Do not go finer than the pest requires, or the structure gets hotter.' },
      { title: 'Allow for the climate', text: 'With fine mesh in a hot place, plan larger openings or fans to make up for the lost air flow.' },
    ],
    tips: [
      'Seal every gap. One open corner is enough for insects to get in.',
      'Use a double door at the entrance, so one is always closed.',
      'Wash dust off the net now and then, because it blocks air and light.',
    ],
    prepare: ['Pest you want to keep out', 'Crop', 'Length and height to be covered', 'Type of structure'],
    faqs: [
      { question: 'Which mesh do I need?', answer: 'It depends on the smallest insect you must stop. A 40 mesh handles larger insects, while whiteflies and thrips need a finer one. Tell us the crop and pest, and we will suggest a mesh that still lets enough air through.' },
      { question: 'Does it give shade as well?', answer: 'It reduces light slightly, but it is not a shade net. If the crop needs shade, use shade net above it.' },
      { question: 'Can I add it to a structure I already have?', answer: 'Usually, yes. The net can be fixed on the sides with channel and spring or clips. Send us photos and measurements.' },
    ],
    products: ['shade-nets', 'zig-zag-spring', 'aluminum-channel', 'axial-fan'],
    services: [
      { slug: 'polyhouse-construction', reason: 'New polyhouses with insect net on the openings.' },
      { slug: 'shade-net-house', reason: 'Net houses that keep out sun and pests.' },
    ],
  },

  'crop-supporting-net': {
    about: [
      'A crop supporting net is a wide, open mesh that climbing and heavy crops hold on to as they grow. It takes the weight off the stems and keeps leaves and fruit off the ground.',
      'Plants that grow upwards get more light and air, are easier to spray and pick, and give straighter, cleaner fruit. It replaces much of the work of tying each plant to a stake or string.',
    ],
    usedFor: ['Cucumber', 'Beans & peas', 'Bitter & ridge gourd', 'Melons', 'Grapes', 'Cut flowers'],
    choose: [
      { title: 'Climbers', text: 'Beans, peas and gourds climb a vertical net by themselves once they are led to it.' },
      { title: 'Heavy fruit', text: 'Melons and other large fruits need a stronger net, and often a sling to hold each fruit.' },
      { title: 'Vines', text: 'Grapes and other long-lived vines need a net that lasts for several seasons on a firm frame.' },
    ],
    tips: [
      'Fix strong end posts first. The wet crop is heavy and wind adds to the pull.',
      'Put the net up before or soon after planting, so roots are not disturbed later.',
      'Lead young shoots to the net by hand in the first weeks.',
    ],
    prepare: ['Crop', 'Length of the rows and number of rows', 'Height you want to grow to', 'Open field or inside a structure'],
    faqs: [
      { question: 'How far apart should the posts be?', answer: 'Close enough that the net does not sag when the crop is fully grown. The distance depends on the crop, the net and the wind, so ask us for advice with your row length.' },
      { question: 'Can I use the net again?', answer: 'Often, yes. Let the old vines dry, clean the net and store it away from the sun. Do not reuse it after a serious disease without disinfecting it.' },
      { question: 'Does it work inside a polyhouse?', answer: 'Yes. Check first that the frame is designed to carry the weight of the crop, or support the net on its own wires and posts.' },
    ],
    products: ['mulch-films', 'dripper', 'seedling-tray'],
    services: [{ slug: 'polyhouse-construction', reason: 'Structures planned to carry the weight of climbing crops.' }],
  },

  'hdpe-grow-bags': {
    about: [
      'HDPE grow bags are strong woven bags that take the place of a pot or a garden bed. Filled with a light growing mix, they let you raise vegetables, flowers and fruit plants on a terrace, a balcony or any land with poor soil.',
      'They are light to carry when empty, stand up on their own when filled, and can be moved or spaced as the plants grow. Commercial growers use them inside polyhouses to keep crops away from soil-borne disease.',
    ],
    usedFor: ['Terrace gardens', 'Vegetables', 'Fruit plants', 'Polyhouse crops', 'Schools & institutions', 'Land with poor soil'],
    choose: [
      { title: 'Go by the roots', text: 'Leafy greens manage in shallow bags. Tomato, brinjal and chilli need deeper ones, and fruit plants need the largest.' },
      { title: 'How long it must last', text: 'For plants that stay for years, choose heavy duty bags. For open sun, choose UV stabilized ones.' },
      { title: 'Check the weight', text: 'A filled, wet bag is heavy. On a terrace, spread the bags out and place large ones near beams or walls.' },
    ],
    tips: [
      'Make sure water can drain out, and raise the bag slightly off the floor.',
      'Fill with a light mix such as coco peat, compost and soil, not soil alone.',
      'Water little and often, as bags dry faster than the ground.',
    ],
    prepare: ['Plants you want to grow', 'Size of bag, if you know it', 'Number of bags', 'Terrace, open field or polyhouse'],
    faqs: [
      { question: 'What size should I buy?', answer: 'Choose by the plant. Tell us what you want to grow and we will suggest a size for each, so that you do not pay for bags that are larger than you need.' },
      { question: 'What should I fill the bag with?', answer: 'A common mix is coco peat, vermi compost and top soil. We supply all three, so you can order them together.' },
      { question: 'Will the bags damage my terrace?', answer: 'The usual concerns are weight and standing water. Raise the bags on stands or bricks, keep the drainage clear and check that the floor is waterproofed.' },
    ],
    products: ['coco-peat', 'vermi-compost', 'dripper', 'decorative-grow-bag'],
    services: [
      { slug: 'hydroponics-setup', reason: 'Grow bag systems with drip feeding for commercial crops.' },
      { slug: 'fully-automated-hitech-cultivation', reason: 'Grow bag rows with automatic irrigation and climate control.' },
    ],
  },

  'nursery-bags': {
    about: [
      'Nursery bags are simple plastic bags for raising young plants until they are ready for the field. Each plant has its own soil and its own roots, so it can be moved and sold without disturbing the roots.',
      'They are the standard choice for nurseries, forestry and plantation crops, because they cost little, fill quickly and stand close together in the bed.',
    ],
    usedFor: ['Fruit saplings', 'Forestry plants', 'Coconut & arecanut', 'Coffee & pepper', 'Avenue trees', 'Flowering plants'],
    choose: [
      { title: 'Time in the bag', text: 'A plant that leaves in weeks needs a small bag. One that stays for a season or more needs a deeper one.' },
      { title: 'Shape of the root', text: 'Trees with a long tap root do better in tall bags, so the root does not coil at the bottom.' },
      { title: 'Transport', text: 'Larger bags are heavier and fewer fit in a vehicle. Do not go larger than the plant needs.' },
    ],
    tips: [
      'Check that the bags have drainage holes before filling.',
      'Fill firmly in layers, so that the bag stands straight.',
      'Remove the bag completely when planting out, and collect it for disposal.',
    ],
    prepare: ['Type of plant', 'Bag size, or how long the plant stays in it', 'Number of bags or weight in kg', 'Colour, if it matters'],
    faqs: [
      { question: 'Which size is right for my saplings?', answer: 'Tell us the plant and how many months it will stay in the nursery. We will suggest a size that gives the roots enough room without wasting soil.' },
      { question: 'Are they sold by number or by weight?', answer: 'Nursery bags are often sold by weight, and the number per kg depends on size and thickness. Ask for both in your quotation, so that you can compare.' },
      { question: 'Do I take the bag off when planting?', answer: 'Yes. Roots cannot grow through the plastic. Cut or slide the bag off gently and keep the soil around the roots together.' },
    ],
    products: ['seedling-tray', 'top-soil', 'vermi-compost', 'shade-nets'],
    services: [
      { slug: 'shade-net-house', reason: 'Shaded space for raising and hardening saplings.' },
      { slug: 'mist-chamber', reason: 'Root cuttings before they go into bags.' },
    ],
  },

  'bw-grow-bags': {
    about: [
      'These grow bags are white on the outside and black on the inside. The white side reflects sunlight, so the roots stay cooler, while the black inside keeps light out and discourages algae.',
      'Cool, dark roots take up water and feed better. That makes these bags a good choice for vegetables in polyhouses, on terraces and in open places with strong sun.',
    ],
    usedFor: ['Tomato', 'Cucumber', 'Capsicum', 'Polyhouse crops', 'Terrace gardens', 'Hot, sunny sites'],
    choose: [
      { title: 'One crop or several', text: 'Standard bags suit a single season. Heavy duty and premium bags are meant for longer or repeated use.' },
      { title: 'Plants per bag', text: 'One large plant or two small ones per bag is common. More plants need a larger bag.' },
      { title: 'Match your irrigation', text: 'Bags in rows work well with one or two drippers each, so plan the size and spacing together.' },
    ],
    tips: [
      'Keep the white side facing out.',
      'Place the bags on clean ground cover or stands, not on bare soil.',
      'Check drainage regularly, as roots need air as well as water.',
    ],
    prepare: ['Crop', 'Size of bag, or plants per bag', 'Number of bags', 'How you will water them'],
    faqs: [
      { question: 'What is the benefit over a black bag?', answer: 'A black bag absorbs sunlight and heats up at the sides, which can stress the roots. The white outer layer reflects much of that heat.' },
      { question: 'What should I fill them with?', answer: 'Coco peat on its own suits drip-fed crops that get their food in the water. For home gardens, a mix with compost and soil is easier to manage.' },
      { question: 'Can I use them again?', answer: 'Yes, if they are still strong. Remove old roots and refresh the growing mix. Do not reuse the mix from diseased plants.' },
    ],
    products: ['coco-peat', 'dripper', 'rectangular-poly-bag-bw', 'crop-supporting-net'],
    services: [{ slug: 'hydroponics-setup', reason: 'Soil-less growing in bags, with the feed given through drip.' }],
  },

  'hdpe-grow-bag-roll': {
    about: [
      'This is grow bag material supplied as a continuous roll, used to make long planting troughs instead of separate bags. Filled with coco peat or a growing mix, it becomes a raised bed that runs the full length of the row.',
      'Long troughs suit crops planted close together, such as strawberry and leafy greens. Roots share a larger volume, moisture stays more even, and one drip line serves the whole row.',
    ],
    usedFor: ['Strawberry', 'Leafy greens', 'Herbs', 'Cucumber & tomato rows', 'Polyhouse beds', 'Raised beds on poor soil'],
    choose: [
      { title: 'Width', text: 'Work back from the trough you want: the width of its base plus both sides.' },
      { title: 'Thickness', text: 'Medium thickness suits supported troughs. Choose heavy gauge where the sides must hold the weight themselves.' },
      { title: 'Depth for the crop', text: 'Greens and strawberries need less depth than fruiting vegetables.' },
    ],
    tips: [
      'Level the ground and give a slight slope, so extra water drains to one end.',
      'Support the sides with stakes or wire on long rows.',
      'Make drainage openings before filling, not afterwards.',
    ],
    prepare: ['Crop', 'Number and length of rows', 'Width and depth of the trough', 'Ground or stand'],
    faqs: [
      { question: 'Why choose a roll and not bags?', answer: 'For long rows, a trough is quicker to fill and to water, and the moisture is more even. Separate bags are better if you want to move plants or stop a disease from spreading along the row.' },
      { question: 'How much coco peat will I need?', answer: 'Multiply the length, width and depth of the trough to get its volume. Send us those figures and we will work it out with you.' },
      { question: 'Can it be cut to the length I need?', answer: 'The material can be cut on site with a knife or scissors. Tell us your row lengths, so we can suggest the roll that leaves the least waste.' },
    ],
    products: ['coco-peat', 'dripper', 'hydroponics-tray', 'mulch-films'],
    services: [
      { slug: 'hydroponics-setup', reason: 'Complete trough systems with feeding and drainage.' },
      { slug: 'polyhouse-construction', reason: 'Protect the crop above while the trough looks after the roots.' },
    ],
  },

  fasteners: {
    about: [
      'Fasteners are the clips, bolts and screws that hold the frame and covering of a structure together. Bolts join the main parts of the frame, screws fix channels and sheets to it, and clips hold the net in place.',
      'A greenhouse is damp inside and open to the weather outside, so ordinary hardware rusts quickly. Use parts made for these conditions, and use enough of them.',
    ],
    usedFor: ['Frame assembly', 'Fixing channels', 'Fixing shade net', 'Polycarbonate sheets', 'Repairs', 'Solar dryers'],
    choose: [
      { title: 'Bolts', text: 'For joints that carry weight. Choose the length by the total thickness of the parts being joined.' },
      { title: 'Screws', text: 'For fixing channels, sheets and brackets to the frame. Self-drilling screws save a separate drilling step.' },
      { title: 'Clips', text: 'For holding net to wire or rope without cutting it, so the net can be taken down and used again.' },
    ],
    tips: [
      'Do not overtighten screws on sheets, or the sheet may crack or dent.',
      'Tighten bolts again a few weeks after building, once the frame has settled.',
      'Replace rusted parts early, before they weaken the joint.',
    ],
    prepare: ['What you are joining or fixing', 'Size and length', 'Quantity', 'A photo, if you need a matching part'],
    faqs: [
      { question: 'How many net clips do I need?', answer: 'Enough that the net cannot lift between them. Edges and corners need more than the middle. Tell us the size of the net and how windy the site is.' },
      { question: 'Will the parts rust?', answer: 'Coated parts resist rust far better than plain steel, but no coating lasts forever in damp air. Check the joints once a year.' },
      { question: 'What is the difference from Greenhouse Accessories?', answer: 'This page covers general clips, bolts and screws. Greenhouse Accessories covers pipe clips, springs, channels and pipe clamps made for the frame and film.' },
    ],
    products: ['greenhouse-accessories', 'aluminum-channel', 'shade-nets', 'zig-zag-spring'],
    services: [{ slug: 'polyhouse-construction', reason: 'We supply and fit every part of the structure.' }],
  },

  'aluminum-channel': {
    about: [
      'An aluminium channel is a slim metal track fixed along the frame of a greenhouse. The film or net is laid over it and locked in with a zig zag spring, which gives a firm grip along the whole edge.',
      'Because the grip is continuous, the covering is pulled evenly and does not tear at single points as it can with nails or ties. When the film needs changing, the spring comes out and the channel stays.',
    ],
    usedFor: ['Polyhouse film', 'Insect net', 'Shade net', 'Side vents', 'Doors', 'Cooling pad frames'],
    choose: [
      { title: 'Standard profile', text: 'Suits most film and net fixing on small and medium structures.' },
      { title: 'Heavy duty', text: 'For large structures and windy sites, where the pull on the edge is greater.' },
      { title: 'Custom length', text: 'Saves cutting and joints when you already have the measurements of the frame.' },
    ],
    tips: [
      'Fix the channel in a straight line and at close, even distances.',
      'File off sharp ends and burrs before the film touches them.',
      'Two layers, such as film and net, can share a channel if the spring still locks firmly.',
    ],
    prepare: ['Total running length', 'Film, net or both', 'Size of the structure', 'New build or a change of film'],
    faqs: [
      { question: 'How do I calculate the length?', answer: 'Add up every edge where film or net is fixed: gutters, ends, sides, vents and doors. Send us a sketch with measurements and we will check the total.' },
      { question: 'Does it need a special spring?', answer: 'It works with a zig zag spring that suits the size of the channel. Order both together, so that they match.' },
      { question: 'Will aluminium rust?', answer: 'It does not rust like steel, which is why it is used in damp greenhouses. The screws that hold it should also be rust resistant.' },
    ],
    products: ['zig-zag-spring', 'fasteners', 'insect-proof-net', 'greenhouse-accessories'],
    services: [
      { slug: 'polyhouse-construction', reason: 'Channel, spring and film, fitted as one system.' },
      { slug: 'solar-dryer', reason: 'The same fixing holds the cover of a dryer.' },
    ],
  },

  'zig-zag-spring': {
    about: [
      'The zig zag spring is the wire that locks film or net into an aluminium channel. It is pressed in with a rocking movement, and its bends push outwards against the channel to hold the covering tight.',
      'It needs no tools beyond your hands or a pair of pliers, and it comes out just as easily. That makes it simple to tighten, repair or replace a covering without damaging it.',
    ],
    usedFor: ['Polyhouse film', 'Shade net', 'Insect net', 'Side curtains', 'Solar dryer covers', 'Film replacement'],
    choose: [
      { title: 'Match the channel', text: 'A spring that is too small slips out, and one that is too large is hard to press in.' },
      { title: 'Coating', text: 'A coated spring is gentler on the film, and galvanizing slows down rust in humid structures.' },
      { title: 'Strength', text: 'Use heavy duty springs where there is strong wind or where two layers are held together.' },
    ],
    tips: [
      'Rock the spring from side to side as you push it in, without scraping the film.',
      'Overlap the ends of two springs slightly, so there is no loose gap.',
      'Replace springs that have rusted, as rough wire cuts film.',
    ],
    prepare: ['Total length of channel', 'Type or photo of the channel', 'One layer or two', 'Quantity of spare springs'],
    faqs: [
      { question: 'How many springs will I need?', answer: 'Their total length should cover all of the channel, plus a little for overlaps and spares. Tell us the running length and we will give you the number.' },
      { question: 'Can I use old springs with new film?', answer: 'If they are smooth and still springy, yes. Do not use rusted or bent ones, as they can tear the new film.' },
      { question: 'Will the spring damage the film?', answer: 'Not if it is pressed in carefully and suits the channel. Most tears come from pushing it straight in with force or from rusty wire.' },
    ],
    products: ['aluminum-channel', 'shade-nets', 'insect-proof-net', 'greenhouse-accessories'],
    services: [{ slug: 'polyhouse-construction', reason: 'New structures, with film, net and fittings installed.' }],
  },

  'axial-fan': {
    about: [
      'An axial fan moves air in a straight line, parallel to its shaft. In a greenhouse it keeps the air moving around the plants or pushes stale, humid air out, depending on where it is fitted.',
      'Moving air evens out hot and cold spots, dries leaves sooner after watering and strengthens stems. It is often the simplest improvement for a structure that feels close and damp.',
    ],
    usedFor: ['Greenhouse air movement', 'Small polyhouses', 'Solar dryers', 'Mushroom rooms', 'Livestock sheds', 'Store rooms'],
    choose: [
      { title: 'Work out the volume', text: 'Length by width by average height gives the air inside. The fan should suit that volume.' },
      { title: 'Decide the job', text: 'Moving air inside and removing it are different jobs, and need different positions and sizes.' },
      { title: 'Check the power', text: 'Tell us whether you have single phase or three phase supply, and how often it fails.' },
    ],
    tips: [
      'Keep a guard on both sides of the fan.',
      'Fit the fan where it has a clear path, not facing a wall or a dense crop.',
      'Clean the blades regularly, because dust cuts the air flow.',
    ],
    prepare: ['Length, width and height of the space', 'Crop or use', 'Power supply at the site', 'Openings already in the structure'],
    faqs: [
      { question: 'How many fans do I need?', answer: 'That depends on the volume of the space, the openings, your climate and the crop. Send us the measurements and we will suggest a number and position.' },
      { question: 'What is the difference from an exhaust fan?', answer: 'Exhaust fans are larger units built into the wall to pull a lot of air out, usually with cooling pads. Axial fans are used for moving air inside and for smaller spaces.' },
      { question: 'Can it run automatically?', answer: 'Yes. A timer or a temperature controller can switch it on and off. See our automation service.' },
    ],
    products: ['industrial-exhaust-fan', 'honey-comb-cooling-pad', 'insect-proof-net', 'fogger'],
    services: [
      { slug: 'automation', reason: 'Run fans by time, temperature or humidity.' },
      { slug: 'green-house', reason: 'Ventilation planned into the structure from the start.' },
    ],
  },

  'industrial-exhaust-fan': {
    about: [
      'An industrial exhaust fan is a large wall-mounted fan that pulls hot, stale air out of a building. Fresh air then enters from the opposite side, so the whole space is cleared again and again.',
      'In a greenhouse it usually works with a cooling pad. The fan on one wall draws outside air through the wet pad on the other, and that air is cooler by the time it reaches the crop.',
    ],
    usedFor: ['Fan and pad greenhouses', 'Poultry sheds', 'Dairy sheds', 'Workshops', 'Warehouses', 'Factories'],
    choose: [
      { title: 'Air to be moved', text: 'The size and number of fans follow from the volume of the space and how often its air must be changed.' },
      { title: 'Distance to the pad', text: 'Fan and pad should face each other. If they are too far apart, the air warms up along the way.' },
      { title: 'Hours of use', text: 'For fans that run all day, choose a heavy duty unit made for continuous work.' },
    ],
    tips: [
      'Keep the area in front of and behind the fan clear.',
      'Check the belt, bearings and shutters at regular intervals.',
      'Close other openings while the fan runs, so air comes only through the pad.',
    ],
    prepare: ['Length, width and height of the building', 'What it is used for', 'Single or three phase power', 'Whether you have or want cooling pads'],
    faqs: [
      { question: 'Can I use the fan without a cooling pad?', answer: 'Yes. It will remove heat and humidity, but the air inside cannot become cooler than the air outside. For that you need a pad or foggers.' },
      { question: 'How do I choose the size?', answer: 'Send us the measurements of the space, its use and your location. We will work out the air flow needed and suggest the fans.' },
      { question: 'What happens in a power cut?', answer: 'A closed greenhouse heats up quickly without fans. Plan for side vents that open by hand, or for backup power.' },
    ],
    products: ['honey-comb-cooling-pad', 'axial-fan', 'fogger', 'insect-proof-net'],
    services: [
      { slug: 'fully-automated-hitech-cultivation', reason: 'Fans, pads and irrigation managed together.' },
      { slug: 'automation', reason: 'Switch fans by temperature and save power.' },
    ],
  },

  'honey-comb-cooling-pad': {
    about: [
      'A cooling pad is a thick block of ribbed, treated paper shaped like a honeycomb. Water trickles down through it while fans draw air across. Some of the water evaporates and takes heat out of the air, so cooler air flows in.',
      'It is one of the most economical ways to cool a large greenhouse or shed, as it uses only a pump, water and fans. Like all evaporative cooling, it works best where the air is dry.',
    ],
    usedFor: ['Fan and pad greenhouses', 'Poultry sheds', 'Dairy sheds', 'Hi-tech polyhouses', 'Workshops', 'Air coolers'],
    choose: [
      { title: 'Area of pad', text: 'It must match the air your fans move. Too small a pad makes the fans work hard and cools poorly.' },
      { title: 'Thickness', text: 'A thicker pad gives the air more time to cool, but it also resists the flow, so fans and pads are planned together.' },
      { title: 'Your water', text: 'Hard water leaves scale that blocks the pad. Tell us if this is a problem at your site.' },
    ],
    tips: [
      'Keep the whole pad evenly wet, as dry patches let hot air through.',
      'Let the pad dry out once a day to slow down algae.',
      'Drain some of the circulating water regularly, to stop salts from building up.',
    ],
    prepare: ['Height and length of the pad wall, or size of the building', 'Fans you have or plan', 'Quality of the water', 'New system or replacement pads'],
    faqs: [
      { question: 'How much cooler will it get?', answer: 'It depends on how dry the outside air is. The drier the air, the greater the cooling. In humid coastal weather the effect is much smaller.' },
      { question: 'When should the pads be replaced?', answer: 'When they sag, crumble or stay blocked with scale after cleaning. Clean water and daily drying help them last longer.' },
      { question: 'Can I replace only the pads?', answer: 'Yes, if the frame, pipes and gutter are in good condition. Send us the height, length and thickness of the old pads.' },
    ],
    products: ['industrial-exhaust-fan', 'axial-fan', 'aluminum-channel', 'fogger'],
    services: [
      { slug: 'fully-automated-hitech-cultivation', reason: 'Complete fan and pad systems with controls.' },
      { slug: 'green-house', reason: 'Cooling planned together with the structure.' },
    ],
  },

  fogger: {
    about: [
      'A fogger breaks water into very fine droplets that hang in the air like mist. As they evaporate they cool the air and raise the humidity, which is what young plants and many greenhouse crops need in hot, dry weather.',
      'The higher the pressure, the finer the droplets. Fine fog evaporates before it lands, so the air cools while the leaves stay mostly dry. Coarser droplets wet the leaves, which is useful for rooting cuttings.',
    ],
    usedFor: ['Polyhouses', 'Mist chambers', 'Nurseries', 'Mushroom rooms', 'Orchids & foliage', 'Poultry sheds'],
    choose: [
      { title: 'Low pressure', text: 'Simple and economical. Suits small structures, nurseries and mist chambers.' },
      { title: 'Medium pressure', text: 'A balance of cooling and humidity for general greenhouse use.' },
      { title: 'High pressure', text: 'The finest fog and the most cooling, but it needs a special pump and very clean water.' },
    ],
    tips: [
      'Always fit a filter, because the openings are tiny and block easily.',
      'Run short bursts with gaps in between, instead of long periods.',
      'Open the vents while fogging, so the air does not stay saturated.',
    ],
    prepare: ['Length, width and height of the structure', 'Crop or plants', 'Pump and water source you have', 'Main purpose: cooling, humidity or rooting'],
    faqs: [
      { question: 'Will foggers wet my crop?', answer: 'Low pressure foggers wet the leaves to some extent. With higher pressure most of the fog evaporates in the air. If wet leaves cause disease in your crop, tell us before choosing.' },
      { question: 'Do foggers work in humid weather?', answer: 'Not very well. When the air already holds a lot of moisture, little more can evaporate. Good ventilation is the better answer on such days.' },
      { question: 'Why do the nozzles block?', answer: 'Usually because of sand, algae or salts in the water. A good filter and regular cleaning prevent most problems.' },
    ],
    products: ['mist-chamber-sheet', 'honey-comb-cooling-pad', 'axial-fan', 'seedling-tray'],
    services: [
      { slug: 'mist-chamber', reason: 'Foggers and chamber set up as one system.' },
      { slug: 'automation', reason: 'Time the fogging without standing at the valve.' },
    ],
  },

  dripper: {
    about: [
      'A dripper releases water slowly, drop by drop, next to the root of each plant. Only the soil around the roots is wetted, so little is lost to evaporation, run-off or weeds between the rows.',
      'Fertilizer can be given through the same line, a little at a time, exactly where the plant can use it. Leaves stay dry, which also helps to keep many diseases down.',
    ],
    usedFor: ['Vegetables', 'Fruit orchards', 'Grow bags & troughs', 'Mulched beds', 'Terrace gardens', 'Polyhouse crops'],
    choose: [
      { title: 'Close rows of plants', text: 'Inline drippers are built into the pipe at fixed distances, which is ideal for vegetables on beds.' },
      { title: 'Different plants on one line', text: 'Adjustable drippers let you give a tree more water than a small plant.' },
      { title: 'Slopes and long lines', text: 'Pressure compensating drippers give nearly the same flow from the first plant to the last.' },
    ],
    tips: [
      'Fit a filter at the start of the line and clean it often.',
      'Open the ends of the pipes and flush them from time to time.',
      'Walk along the line every week to look for dry or flooded spots.',
    ],
    prepare: ['Crop and distance between plants', 'Area, or number and length of rows', 'Water source, pump and tank', 'Level or sloping land'],
    faqs: [
      { question: 'How long should I run the drip?', answer: 'It depends on the crop, its stage, the soil and the weather. Sandy soil needs short, frequent watering, while clay holds water longer. Dig a little beside a plant to see how deep the water has gone.' },
      { question: 'Can I use borewell water?', answer: 'Yes, but hard water leaves salts that block drippers. A filter and an occasional cleaning of the lines are needed. A water test helps you to plan.' },
      { question: 'Can I feed plants through the drip?', answer: 'Yes, with fertilizers that dissolve fully in water. Run plain water before and after, so that nothing is left to block the lines.' },
    ],
    products: ['mulch-films', 'hdpe-grow-bags', 'coco-peat', 'fogger'],
    services: [
      { slug: 'automation', reason: 'Water each zone on time, automatically.' },
      { slug: 'hydroponics-setup', reason: 'Drip-fed grow bags and troughs.' },
    ],
  },

  'mist-chamber-sheet': {
    about: [
      'This is the clear covering for a mist chamber, the small humid house where cuttings are rooted. It keeps the moist air inside and lets enough light through for the leaves to stay alive while roots form.',
      'Cuttings have no roots at first, so they dry out quickly in open air. A well-sealed sheet holds the humidity steady, which means less misting and more cuttings that survive.',
    ],
    usedFor: ['Mist chambers', 'Rooting cuttings', 'Tissue-culture hardening', 'Grafted plants', 'Forestry nurseries', 'Low tunnels'],
    choose: [
      { title: 'Position of the chamber', text: 'In open sun, choose a UV stabilized sheet. Without it, sunlight makes the plastic brittle.' },
      { title: 'How often it is used', text: 'For chambers in use all year, a heavy duty sheet needs changing less often.' },
      { title: 'Light inside', text: 'The sheet does not give shade. In strong sun, add a shade net above the chamber.' },
    ],
    tips: [
      'Seal the edges and use a close-fitting door, so that humid air does not escape.',
      'Keep a slope on the roof, so drops run to the sides and do not fall on the cuttings.',
      'Wash off algae and dust, because they block light.',
    ],
    prepare: ['Length, width and height of the chamber', 'Plants you propagate', 'Open sun or under shade', 'New chamber or a replacement sheet'],
    faqs: [
      { question: 'Can I use ordinary plastic sheet?', answer: 'It works for a short time, but sheet that is not UV stabilized soon turns brittle in the sun and tears.' },
      { question: 'Do I need shade net over it?', answer: 'In most sunny places, yes. A closed chamber heats up quickly. Shade net above it keeps the cuttings from overheating.' },
      { question: 'How do I measure the sheet?', answer: 'Measure over the frame from the ground on one side to the ground on the other, and add extra at every edge for fixing.' },
    ],
    products: ['fogger', 'shade-nets', 'seedling-tray', 'zig-zag-spring'],
    services: [{ slug: 'mist-chamber', reason: 'We build the chamber and set up the misting.' }],
  },

  'shade-net-stitching-rope': {
    about: [
      'This is the rope used to join widths of shade net and to tie the net to its supports. Shade net comes in fixed widths, so any larger roof is made of strips that have to be sewn together.',
      'The seam is the part that takes the strain when the wind pulls. A rope that weakens in the sun gives way long before the net does, so it is worth choosing one that will last as long as the net.',
    ],
    usedFor: ['Joining shade net', 'Tying net to cables', 'Shade net houses', 'Repairs', 'Anti hail net', 'Edge strengthening'],
    choose: [
      { title: 'Standard strength', text: 'For small shade areas and sheltered places.' },
      { title: 'Heavy duty', text: 'For large roofs and windy sites, where the seams carry more load.' },
      { title: 'UV resistant', text: 'For any net that stays out in open sun all year round.' },
    ],
    tips: [
      'Overlap the edges of the net and stitch through both reinforced borders.',
      'Keep the stitches even, and tie a knot at intervals so one break does not open the whole seam.',
      'Seal cut ends with a flame, away from the net, so they do not fray.',
    ],
    prepare: ['Size of the net area', 'Number of joints and their length', 'Colour, if you want it to match', 'How windy the site is'],
    faqs: [
      { question: 'How much rope do I need?', answer: 'Stitching uses more rope than the length of the seam, because it goes in and out of the net. Tell us the seam length and we will suggest a quantity with some to spare.' },
      { question: 'Can I use ordinary rope or wire?', answer: 'Natural rope rots and thin wire cuts into the net. A synthetic rope made for outdoor use is safer for the net and lasts longer.' },
      { question: 'Do you also stitch and fit the net?', answer: 'Yes. When we build a shade net house, stitching and fixing the net are part of the work.' },
    ],
    products: ['shade-nets', 'fasteners', 'anti-hail-net'],
    services: [{ slug: 'shade-net-house', reason: 'Net supplied, stitched and stretched by our team.' }],
  },

  'sheet-fixing-tape': {
    about: [
      'Sheet fixing tape is a flat, strong tape used to hold covering sheets in place on a polyhouse, tunnel or dryer. It spreads the pressure over a wide strip, where a thin rope or wire would cut into the sheet.',
      'It can be run over the sheet to keep it from lifting in the wind, or used as a cushion between the frame and the film. Both reduce the rubbing and flapping that wear a cover out.',
    ],
    usedFor: ['Polyhouse film', 'Low tunnels', 'Solar dryers', 'Rain shelters', 'Side curtains', 'Repairs'],
    choose: [
      { title: 'Width', text: 'A wider tape spreads the load better and is kinder to the film.' },
      { title: 'Strength', text: 'Choose heavy duty for long spans and windy places.' },
      { title: 'Exposure', text: 'For outdoor use all year, choose the weather resistant type.' },
    ],
    tips: [
      'Lay the tape flat, without twists, so that it does not cut into the sheet.',
      'Tighten it evenly on both sides of the structure.',
      'Check the tension after the first strong wind and tighten again if needed.',
    ],
    prepare: ['What the tape has to hold', 'Total length', 'Width, if you know it', 'Indoor or outdoor use'],
    faqs: [
      { question: 'Does it replace channel and spring?', answer: 'No. Channel and spring grip the edges of the film. The tape adds support across the sheet and protects it where it touches the frame.' },
      { question: 'Can I use it to repair a tear?', answer: 'It is meant for holding sheets, not for sealing holes. Tell us about the tear and we will suggest the right repair.' },
      { question: 'Which colour should I choose?', answer: 'The colour makes no difference to the job. Tell us if you need a particular one, and we will check what is available.' },
    ],
    products: ['aluminum-channel', 'zig-zag-spring', 'greenhouse-accessories'],
    services: [
      { slug: 'polyhouse-construction', reason: 'Film fitted and secured by our team.' },
      { slug: 'solar-dryer', reason: 'Dryer tunnels with a firmly held cover.' },
    ],
  },

  'hydroponics-tray': {
    about: [
      'Hydroponics trays hold young plants or shallow-rooted crops in a system that uses water instead of soil. Depending on the tray, plants stand in cells filled with a clean growing medium, or grow in a thin layer of nutrient water.',
      'They keep the plants evenly spaced and easy to lift, clean and move. Growers use them to raise seedlings for a larger system and to produce greens and microgreens.',
    ],
    usedFor: ['Leafy greens', 'Microgreens', 'Hydroponic seedlings', 'Herbs', 'Green fodder', 'Home systems'],
    choose: [
      { title: 'What you grow', text: 'Microgreens and fodder need wide, flat trays. Seedlings need separate cells.' },
      { title: 'Size of the stand', text: 'Measure your shelf or stand first, so that the trays fill it without gaps.' },
      { title: 'Handling', text: 'Large trays are heavy when full of water. Choose a size that one person can carry.' },
    ],
    tips: [
      'Wash and disinfect trays between crops.',
      'Keep stands level, so that every plant gets the same water.',
      'Block light from the water where you can, because light encourages algae.',
    ],
    prepare: ['Crop', 'Size of shelf or stand', 'Number of trays or plants', 'Home use or commercial'],
    faqs: [
      { question: 'Do the trays need holes?', answer: 'It depends on the method. Seedling cells need drainage, while trays that hold water must be sealed. Tell us how you plan to water them.' },
      { question: 'What growing medium should I use?', answer: 'Coco peat is common for seedlings, as it is clean and holds both water and air. Microgreens can also be grown on a thin mat or layer.' },
      { question: 'I am a beginner. What else do I need?', answer: 'For a simple start: trays, a growing medium, nutrient solution and good light. Ask about our hydroponics setup service if you want a complete system.' },
    ],
    products: ['hydroponics-accessories', 'coco-peat', 'seedling-tray'],
    services: [{ slug: 'hydroponics-setup', reason: 'Complete systems, from design to training.' }],
  },

  'hydroponics-accessories': {
    about: [
      'These are the parts that turn pipes and a tank into a working hydroponics system: cups that hold each plant, frames that carry the pipes, and containers for the nutrient solution.',
      'You can use them to build a new system, extend the one you have, or replace worn parts. The aim is always the same: steady plants, an even flow of water and nothing that leaks.',
    ],
    usedFor: ['NFT pipe systems', 'Vertical stands', 'Home & terrace systems', 'Commercial farms', 'School projects', 'Spare parts'],
    choose: [
      { title: 'Growing cups', text: 'The rim must rest on the hole without falling through, so measure the hole in your pipe.' },
      { title: 'Support frames', text: 'Choose by the number of pipes, the space you have and the weight when they are full of water.' },
      { title: 'Nutrient containers', text: 'More plants need a larger tank. A bigger volume also keeps strength and temperature steadier.' },
    ],
    tips: [
      'Give the pipes a gentle, even slope towards the return.',
      'Use containers that keep light out, so that algae cannot grow.',
      'Rinse cups and pipes between crops.',
    ],
    prepare: ['Type of system you have or plan', 'Pipe size and hole size', 'Number of plants', 'Space for the frame'],
    faqs: [
      { question: 'Will these fit the system I already have?', answer: 'Often they will, if the sizes match. Send us the pipe diameter, the hole diameter and a photo, and we will check before you order.' },
      { question: 'How big should the nutrient tank be?', answer: 'It depends on the crop, the number of plants and the weather. A larger tank needs less attention. Tell us your plant count and we will suggest a size.' },
      { question: 'Do you supply complete systems?', answer: 'Yes. Our hydroponics setup service covers the design, the installation and the training.' },
    ],
    products: ['hydroponics-tray', 'coco-peat', 'seedling-tray', 'shade-nets'],
    services: [
      { slug: 'hydroponics-setup', reason: 'Have the full system designed and installed.' },
      { slug: 'automation', reason: 'Let timers handle pumping and feeding.' },
    ],
  },

  'seedling-tray': {
    about: [
      'A seedling tray, also called a pro tray, is a sheet of small cells, with one seed sown in each. Every seedling grows its own compact plug of roots, which slides out whole at transplanting.',
      'Because the roots are not torn, plants recover quickly in the field and grow evenly. Trays also save costly hybrid seed and let you raise thousands of plants in a small, protected space.',
    ],
    usedFor: ['Tomato & chilli', 'Capsicum & brinjal', 'Cabbage & cauliflower', 'Cucumber & melon', 'Flowers', 'Commercial nurseries'],
    choose: [
      { title: '50 cells', text: 'The largest cells. For big seeds and for seedlings that stay longer in the tray, such as melons and gourds.' },
      { title: '72 cells', text: 'A middle size that suits many vegetables.' },
      { title: '128 cells', text: 'More plants per tray. For small-seeded crops that are transplanted while young.' },
    ],
    tips: [
      'Fill the cells evenly with moist coco peat, and do not press it hard.',
      'Water gently twice a day in warm weather, as small cells dry fast.',
      'Harden the seedlings in more sun and with less water for a few days before planting.',
    ],
    prepare: ['Crop', 'Number of seedlings', 'Cells per tray', 'Whether you will use the trays again'],
    faqs: [
      { question: 'How many trays do I need?', answer: 'Divide the plants you need by the cells per tray, and add some extra for seeds that do not germinate. For 10,000 plants in 128-cell trays, that is about 79 trays before extras.' },
      { question: 'Can trays be used again?', answer: 'Thicker trays can be used several times. Wash and disinfect them after each batch, so that disease does not carry over.' },
      { question: 'When are seedlings ready to transplant?', answer: 'When the plug slides out in one piece and the roots hold it together. Do not wait until the roots circle the cell.' },
    ],
    products: ['coco-peat', 'fogger', 'nursery-bags', 'mulch-films'],
    services: [
      { slug: 'shade-net-house', reason: 'A shaded nursery for healthy seedlings.' },
      { slug: 'mist-chamber', reason: 'Steady humidity for cuttings and tender plants.' },
    ],
  },

  'bio-degradable-mulch-film': {
    about: [
      'Bio-degradable mulch film does the same work as plastic mulch, covering the bed to hold moisture and hold back weeds. The difference comes after the season: it is made to break down, so it does not have to be collected from the field like plastic.',
      'That saves labour at the end of the crop and avoids leaving plastic pieces in the soil. The film starts to weaken with time, so it should be matched to the length of the crop.',
    ],
    usedFor: ['Short-season vegetables', 'Chilli & tomato', 'Melons', 'Strawberry', 'Low-waste farming', 'Fields where removal is hard'],
    choose: [
      { title: 'Length of the crop', text: 'The film should last until the plants cover the bed. Longer crops need a stronger film.' },
      { title: 'Heat, sun and moisture', text: 'Warm, moist soil speeds up the breakdown, so the same film lasts longer in some places than in others.' },
      { title: 'Certified farms', text: 'If you follow an organic standard, check with your certifier which films are allowed.' },
    ],
    tips: [
      'Lay it just before planting, as it is not meant to lie in the field for long.',
      'Handle it gently, because it tears more easily than ordinary plastic.',
      'Store it in a cool, dry, dark place and use it in the season you buy it.',
    ],
    prepare: ['Crop and how long it stays in the field', 'Bed width and total length', 'Month of planting', 'Any certification you follow'],
    faqs: [
      { question: 'How long does it take to break down?', answer: 'There is no single answer. It depends on the film, the temperature, the moisture and the life in your soil. Tell us your crop and season, and ask for the details of the film we quote.' },
      { question: 'Is it the same as normal mulch while the crop grows?', answer: 'It works in the same way for moisture and weeds. It is laid like normal mulch, but needs a little more care because it is softer.' },
      { question: 'Does it cost more?', answer: 'It usually costs more to buy than plain plastic film. Set that against the labour of removing and disposing of plastic after harvest.' },
    ],
    products: ['mulch-films', 'dripper', 'vermi-compost'],
    services: [{ slug: 'agronomy-consulting', reason: 'Decide whether it suits your crop, soil and season.' }],
  },

  'vermi-compost': {
    about: [
      'Vermi compost is organic matter that earthworms have turned into a dark, crumbly manure with an earthy smell. It feeds plants gently and improves the soil at the same time.',
      'It helps sandy soil to hold water and loosens heavy soil. Unlike fresh manure it does not burn roots, so it can be used for seedlings, pots and field crops alike.',
    ],
    usedFor: ['Vegetable gardens', 'Pots & grow bags', 'Nurseries', 'Fruit trees', 'Lawns', 'Organic farming'],
    choose: [
      { title: 'Standard grade', text: 'For mixing into beds and fields to build up the soil.' },
      { title: 'Enriched formula', text: 'For crops that need more feeding, such as fruiting vegetables.' },
      { title: 'Premium quality', text: 'For potting mixes, nurseries and home gardens, where the plants depend fully on the mix.' },
    ],
    tips: [
      'Mix it into the top layer of soil and keep it moist.',
      'Add a handful around pot plants every few weeks and cover it lightly.',
      'Store it in shade with a little moisture, not sealed in the sun.',
    ],
    prepare: ['Use: garden, nursery or field', 'Area or number of plants', 'Quantity in kg or tonnes', 'Delivery place'],
    faqs: [
      { question: 'How much should I use?', answer: 'It depends on the crop and the soil. In a pot, about one part in four or five of the mix is a common start. For fields, a soil test gives a better answer.' },
      { question: 'Can I use too much?', answer: 'It is gentle, but a pot filled only with compost can stay too wet. Mix it with coco peat and soil for good drainage.' },
      { question: 'Does it replace fertilizer?', answer: 'For home gardens it can do much of the work. High-yielding crops often need more nutrients than compost alone can give.' },
    ],
    products: ['vermi-bed', 'coco-peat', 'top-soil', 'hdpe-grow-bags'],
    services: [{ slug: 'agronomy-consulting', reason: 'Turn a soil test into a clear feeding plan.' }],
  },

  'top-soil': {
    about: [
      'Top soil is the upper, fertile layer of earth, where most roots grow and most soil life is found. It is used to fill new garden beds, raise low ground and give body to potting mixes.',
      'On sites where building work has left rubble or hard subsoil, a layer of good top soil is often the difference between a garden that struggles and one that grows.',
    ],
    usedFor: ['New gardens', 'Lawns', 'Landscaping', 'Raised beds', 'Potting mixes', 'Tree pits'],
    choose: [
      { title: 'Garden grade', text: 'For lawns, landscaping and filling beds.' },
      { title: 'Premium mix', text: 'With organic matter added, for flower beds, vegetables and pots.' },
      { title: 'Organic blend', text: 'For growers who avoid chemical inputs.' },
    ],
    tips: [
      'Loosen the ground below before spreading, so that the layers join.',
      'Spread it when it is slightly moist, not when it is wet and sticky.',
      'Mix in compost before planting, and let the bed settle for a few days.',
    ],
    prepare: ['Length and width of the area', 'Depth you want to add', 'Lawn, vegetables, trees or pots', 'Access for a vehicle'],
    faqs: [
      { question: 'How much soil do I need?', answer: 'Multiply length, width and depth in metres to get cubic metres. An area of 10 m by 5 m filled 15 cm deep needs 7.5 cubic metres, plus some extra for settling.' },
      { question: 'Can I fill pots with top soil alone?', answer: 'It packs down and drains poorly in a pot. Mix it with coco peat and compost, so that the roots get air.' },
      { question: 'How deep should the layer be?', answer: 'Lawns need less than vegetables, and trees need prepared pits. Tell us what you want to plant and we will suggest a depth.' },
    ],
    products: ['vermi-compost', 'coco-peat', 'plastic-pots', 'nursery-bags'],
    services: [{ slug: 'agronomy-consulting', reason: 'Find out what your own soil needs first.' }],
  },

  'coco-peat': {
    about: [
      'Coco peat is the soft, spongy material left when fibre is taken from coconut husk. It holds a lot of water and still keeps air around the roots, which is exactly what young plants need.',
      'It is light, clean and free of most weeds and soil diseases, so it is used for seedlings, potting mixes and soil-less growing. It has very little food of its own, so plants in coco peat have to be fed.',
    ],
    usedFor: ['Seedling trays', 'Grow bags', 'Hydroponics', 'Potting mixes', 'Terrace gardens', 'Mushroom casing'],
    choose: [
      { title: 'Standard block', text: 'Pressed dry blocks are easy to carry and store. Add water and they swell to several times their size.' },
      { title: 'Expanded form', text: 'Loose and ready to use, for when you do not want to soak and break up blocks.' },
      { title: 'Premium quality', text: 'Washed to a low salt level (low EC), for seedlings, hydroponics and other sensitive crops.' },
    ],
    tips: [
      'Soak a block slowly in a large tub and break it up by hand.',
      'For seedlings and hydroponics, use low-EC coco peat or rinse it well first.',
      'Mix in compost for home gardens, as coco peat alone does not feed plants.',
    ],
    prepare: ['What you will use it for', 'Blocks or loose', 'Quantity in kg, blocks or litres', 'Whether you need low EC'],
    faqs: [
      { question: 'What does low EC mean?', answer: 'EC shows how much salt is dissolved in the material. Coconut husk can hold salt, which harms tender roots. Low EC means that most of it has been washed out.' },
      { question: 'Can I grow plants in coco peat alone?', answer: 'Yes, if you give nutrients with the water, as in hydroponics. For a simple home garden, mix it with compost and soil.' },
      { question: 'Can I use it again?', answer: 'Yes, for another crop or two if the plants were healthy. Remove old roots, rinse it and let it drain. Later, mix it into garden soil.' },
    ],
    products: ['seedling-tray', 'hdpe-grow-bags', 'vermi-compost', 'hydroponics-tray'],
    services: [{ slug: 'hydroponics-setup', reason: 'Soil-less systems that use coco peat as the growing medium.' }],
  },

  'vermi-bed': {
    about: [
      'A vermi bed is a ready-made container for turning farm and kitchen waste into vermi compost with earthworms. It is made of tough sheet, stands on simple supports and needs no brick or cement work.',
      'It keeps worms and moisture in, has openings for air, and can be moved if your plans change. Dung, crop waste and dry leaves become manure that you can use or sell.',
    ],
    usedFor: ['Dairy farms', 'Organic farms', 'Home composting', 'Schools & institutions', 'Compost for sale', 'Temple & market waste'],
    choose: [
      { title: 'Waste you have', text: 'The bed should match the dung and dry waste you can supply regularly, not only the space you have.' },
      { title: 'Small to begin', text: 'New users do well with one bed first, and add more once they know the routine.' },
      { title: 'Regular production', text: 'For steady output, use several beds filled one after the other.' },
    ],
    tips: [
      'Set it up in the shade and away from standing water.',
      'Use partly decomposed dung, because fresh dung heats up and can kill the worms.',
      'Keep it as moist as a squeezed sponge, and protect it from ants, rats and birds.',
    ],
    prepare: ['Type and quantity of waste', 'Space available and its size', 'Number of beds', 'Own use or for sale'],
    faqs: [
      { question: 'How long until the compost is ready?', answer: 'Often about two to three months, depending on the waste, the number of worms, the moisture and the weather. It is ready when it is dark, crumbly and smells of earth.' },
      { question: 'What should not go into the bed?', answer: 'Avoid plastic, glass, meat, oily food, salty waste and large amounts of citrus. Plants that were recently sprayed can harm the worms.' },
      { question: 'Does it smell?', answer: 'A healthy bed smells of soil. A bad smell usually means that it is too wet or has too much fresh waste. Add dry leaves and let in more air.' },
    ],
    products: ['vermi-compost', 'azolla-beds', 'shade-nets'],
    services: [
      { slug: 'shade-net-house', reason: 'Steady shade for worms and compost.' },
      { slug: 'agronomy-consulting', reason: 'Plan how to use the compost on your crops.' },
    ],
  },

  'decorative-grow-bag': {
    about: [
      'Decorative grow bags do the work of a pot and look good doing it. The patterned, textured outside suits balconies, entrances, offices and shops where plain bags would look out of place.',
      'They weigh far less than clay or cement pots and do not break when they are moved. That makes them easy to rearrange, and a good base for gift plants and displays.',
    ],
    usedFor: ['Balconies', 'Indoor plants', 'Offices & shops', 'Gift plants', 'Events & displays', 'Herbs'],
    choose: [
      { title: 'Small', text: 'For herbs, succulents and table plants.' },
      { title: 'Medium', text: 'For flowering and foliage plants, and small vegetables.' },
      { title: 'Large', text: 'For tall indoor plants, shrubs and small trees.' },
    ],
    tips: [
      'Place a tray under the bag indoors to protect the floor.',
      'Use a light mix, so that the bag is easy to move.',
      'Turn it now and then, so that the plant grows evenly and the colour fades less on one side.',
    ],
    prepare: ['Indoor or outdoor', 'Plants you want to grow', 'Size and number', 'Colour or pattern'],
    faqs: [
      { question: 'Can I plant directly in the bag?', answer: 'Yes, if water can drain out. You can also use the bag as a cover and put a nursery pot inside it, which is easier to change.' },
      { question: 'Can it stay outdoors?', answer: 'It can, but strong sun and rain will fade and wear it sooner. A covered balcony or verandah is ideal.' },
      { question: 'Can I order one design in bulk?', answer: 'Tell us the size, the colour and the number you need, and we will check what is available.' },
    ],
    products: ['plastic-pots', 'coco-peat', 'vermi-compost', 'hdpe-grow-bags'],
    services: [{ slug: 'green-house', reason: 'A small greenhouse for your home plants.' }],
  },

  'azolla-beds': {
    about: [
      'An azolla bed is a shallow, waterproof bed for growing azolla, a tiny floating fern that spreads quickly on still water. Farmers use it as a protein-rich feed supplement for animals and as a green manure for paddy.',
      'Azolla works together with a natural partner that takes nitrogen from the air. That is why it can enrich a field. With a little care, one bed gives a small harvest almost every day.',
    ],
    usedFor: ['Dairy cattle', 'Goats', 'Poultry', 'Fish', 'Paddy fields', 'Organic farms'],
    choose: [
      { title: 'Number of animals', text: 'Work out how much azolla you want each day, and choose the size or number of beds to match.' },
      { title: 'Two beds or more', text: 'With more than one bed, you can clean or restart one while the other keeps producing.' },
      { title: 'Place', text: 'Choose level ground near water, in partial shade.' },
    ],
    tips: [
      'Level the ground well, so that the water depth is the same everywhere.',
      'Harvest often. A crowded bed slows down and may rot.',
      'Change part of the water and soil regularly, and add dung slurry to feed the plants.',
    ],
    prepare: ['Animals and how many', 'Space available', 'Shade at the site', 'Number of beds'],
    faqs: [
      { question: 'How do I feed it to animals?', answer: 'Wash it well in clean water to remove the smell of dung, and mix a small amount with the usual feed. Increase it slowly. It is a supplement and does not replace the normal feed.' },
      { question: 'Why is my azolla turning red or brown?', answer: 'Common reasons are too much sun, heat, cold or a lack of phosphorus. Add shade first, then refresh the water and nutrients.' },
      { question: 'Does it grow all year?', answer: 'It grows best in mild, humid weather. In hot summers it needs shade and more attention.' },
    ],
    products: ['shade-nets', 'pond-liners', 'vermi-bed'],
    services: [{ slug: 'shade-net-house', reason: 'Partial shade that keeps azolla growing in summer.' }],
  },

  'plastic-pots': {
    about: [
      'Plastic pots are light, washable containers for growing and selling plants. They hold moisture longer than clay, do not break easily and stack inside one another, so they take up little space.',
      'Nurseries use them because every plant looks the same and travels well. At home they suit almost any plant, as long as the pot drains freely.',
    ],
    usedFor: ['Nurseries', 'Home gardens', 'Flowering plants', 'Indoor plants', 'Retail plant sales', 'Landscaping'],
    choose: [
      { title: 'A little larger than the roots', text: 'A pot slightly wider than the root ball is enough. In a pot that is far too big, the soil stays wet.' },
      { title: 'Depth', text: 'Shallow pots suit succulents and bulbs. Shrubs and vegetables need deeper ones.' },
      { title: 'Colour', text: 'Dark pots heat up faster in the sun. In hot places, use lighter colours or give some shade.' },
    ],
    tips: [
      'Check that the drainage holes are open before filling.',
      'Leave a small gap below the rim to make watering easier.',
      'Move the plant to the next size when roots come out of the bottom.',
    ],
    prepare: ['Plants you want to grow', 'Diameter or size', 'Number of pots', 'Colour'],
    faqs: [
      { question: 'Plastic pot or grow bag?', answer: 'Pots look neat, keep their shape and last well for ornamental plants. Grow bags usually give more soil space for vegetables and fruit plants.' },
      { question: 'What should I fill the pot with?', answer: 'A loose mix of top soil, coco peat and compost suits most plants. Cactus and succulents need more sand or grit.' },
      { question: 'Can I order large quantities for a nursery?', answer: 'Tell us the sizes and quantities you need, and we will prepare a quotation.' },
    ],
    products: ['decorative-grow-bag', 'top-soil', 'coco-peat', 'vermi-compost'],
    services: [{ slug: 'shade-net-house', reason: 'A shaded area for potted plants.' }],
  },

  'rectangular-poly-bag-bw': {
    about: [
      'This is a long, flat bag, white outside and black inside, that lies on its side as a planting slab. It is filled with coco peat, and plants are set in openings along the top.',
      'It is widely used for cucumber, tomato and capsicum in polyhouses. The shape gives roots room to spread sideways, needs little growing medium and fits neatly in long rows with a drip line.',
    ],
    usedFor: ['Tomato', 'Cucumber', 'Capsicum', 'Strawberry', 'Soil-less growing', 'Polyhouses'],
    choose: [
      { title: 'Plants per bag', text: 'Decide how many plants each bag will carry, and choose the length to suit the spacing.' },
      { title: 'Depth of medium', text: 'More medium holds water longer, which is safer where power or water supply is not steady.' },
      { title: 'Length of the crop', text: 'For long crops choose a stronger bag, so that it does not split before the end.' },
    ],
    tips: [
      'Lay the bags on level, clean ground or on a stand, with the white side up.',
      'Wet the coco peat fully before planting.',
      'Cut drainage slits low on the side, so that extra water can leave.',
    ],
    prepare: ['Crop', 'Number of plants', 'Length and spacing of the rows', 'Filled or empty bags'],
    faqs: [
      { question: 'How is this different from a round grow bag?', answer: 'A round bag stands up and usually holds one or two plants. This one lies flat and carries several plants in a row, which suits long, drip-fed lines.' },
      { question: 'Do I need drip irrigation?', answer: 'In practice, yes. The bag holds a small amount of medium, so plants need small amounts of water and feed several times a day.' },
      { question: 'Can the bags be used for a second crop?', answer: 'Some growers do so when the first crop was healthy. The risk is carrying disease over, so many replace the bags each time.' },
    ],
    products: ['coco-peat', 'dripper', 'bw-grow-bags', 'crop-supporting-net'],
    services: [
      { slug: 'hydroponics-setup', reason: 'Soil-less rows planned with irrigation and feeding.' },
      { slug: 'fully-automated-hitech-cultivation', reason: 'Automatic feeding and climate control for high-value crops.' },
    ],
  },

  'anti-hail-net': {
    about: [
      'Anti hail net is a strong, light net stretched above a crop to catch hailstones before they strike. A few minutes of hail can bruise fruit, shred leaves and break young shoots, and this net takes the impact in their place.',
      'It lets most of the light, rain and air through, so the crop grows almost as it would in the open. It also gives some protection from birds and strong gusts of wind.',
    ],
    usedFor: ['Grapes', 'Pomegranate', 'Apple & stone fruit', 'Mango', 'Vegetables', 'Nurseries'],
    choose: [
      { title: 'How severe the hail is', text: 'Where hail is large or frequent, choose a heavier net and a stronger frame.' },
      { title: 'Crop height', text: 'The net must stay clear of the plants, even when it sags under the weight of ice.' },
      { title: 'Light for the crop', text: 'A closer mesh stops smaller stones but takes a little more light.' },
    ],
    tips: [
      'Build the support first. Posts, cables and anchors carry the load, not the net.',
      'Give the net a slope, so that hail slides off and does not collect.',
      'Remove or roll up the net when the hail season is over, so that it lasts longer.',
    ],
    prepare: ['Crop and its height', 'Length and width to be covered', 'Months when hail falls', 'Any posts or trellis already in place'],
    faqs: [
      { question: 'Will it reduce the light on my crop?', answer: 'A little. White and clear nets take less light than dark ones. For most fruit crops the loss is small compared with the damage from one hailstorm.' },
      { question: 'Can I use shade net instead?', answer: 'Shade net is made to block sun, and most shade nets take away more light than fruit crops can spare. Anti hail net is made to take impact and let light through.' },
      { question: 'Can it be fixed over my existing trellis?', answer: 'Sometimes, if the posts are tall and strong enough. Send us photos and measurements, so that we can tell you what would have to be added.' },
    ],
    products: ['shade-net-stitching-rope', 'fruit-cover', 'fasteners', 'shade-nets'],
    services: [
      { slug: 'shade-net-house', reason: 'Posts, cables and net, put up as one structure.' },
      { slug: 'agronomy-consulting', reason: 'Weigh the cost against the risk for your orchard.' },
    ],
  },
}
