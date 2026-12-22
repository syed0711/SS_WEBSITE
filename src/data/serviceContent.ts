export type Point = { title: string; text: string }

export type ServiceContent = {
  /** What the service is and how it works, in plain words. */
  about: string[]
  /** Who or what it suits. */
  suitedTo: string[]
  /** One entry for each feature listed for the service, in the same order. */
  work: Point[]
  benefits: Point[]
  /** What the customer can have ready before the first call. */
  prepare: string[]
  faqs: { question: string; answer: string }[]
  /** Slugs of the related services, and why each one goes with this service. */
  related: { slug: string; reason: string }[]
}

/** How a project runs. The same four steps apply to every service. */
export const projectSteps: Point[] = [
  {
    title: 'Consultation',
    text: 'Tell us about your site, your crop and what you want to achieve. The consultation is free, on Zoom or in person.',
  },
  {
    title: 'Design',
    text: 'We suggest a design and materials that suit your land, climate and budget, and explain the reasons for each choice.',
  },
  {
    title: 'Installation',
    text: 'Once you approve the plan, we carry out the work and check that everything runs as it should.',
  },
  {
    title: 'Support',
    text: 'We show you how to use and look after the setup, and stay available when you have questions.',
  },
]

/** Agronomy consulting has nothing to install, so its steps differ. */
export const consultingSteps: Point[] = [
  {
    title: 'Consultation',
    text: 'Tell us what you grow, how the crop is doing and what you want to improve. The consultation is free, on Zoom or in person.',
  },
  {
    title: 'Assessment',
    text: 'We go through your soil, water and crop details to find what is holding the crop back.',
  },
  {
    title: 'Plan',
    text: 'You get clear recommendations for the crop, with the reasons behind them.',
  },
  {
    title: 'Follow-up',
    text: 'Come back to us as the season moves on, and we adjust the advice to what is happening in the field.',
  },
]

export const serviceContent: Record<string, ServiceContent> = {
  'polyhouse-construction': {
    about: [
      'A polyhouse is a steel-framed structure covered with UV-stabilized plastic film. The film lets sunlight in while keeping heavy rain, strong wind and many pests away from the crop. Inside, you decide how much water, feed, shade and air the plants get, instead of leaving it to the weather.',
      'A good polyhouse starts with the site. The direction it faces, the wind, the slope of the land and the drainage all affect how strong it is and how evenly the crop grows. That is why we plan the structure around your land and your crop before any steel goes up.',
    ],
    suitedTo: ['Capsicum', 'Cucumber', 'Tomato', 'Cut flowers', 'Leafy greens', 'Seedlings & nurseries'],
    work: [
      {
        title: 'Structure design & engineering',
        text: 'We work out the size, height, spacing and direction of the structure for your land, the local wind and the crop you plan to grow.',
      },
      {
        title: 'Climate control systems',
        text: 'Side vents, shade nets, foggers, fans and cooling pads, chosen to suit your climate so you do not pay for equipment you will not use.',
      },
      {
        title: 'Installation & setup',
        text: 'Foundation, frame, channels, film and nets are put up in the right order, with the film held tight so it does not flap and tear in the wind.',
      },
      {
        title: 'Post-setup support',
        text: 'Guidance on running the polyhouse, looking after the film and frame, and making changes as your crop changes.',
      },
    ],
    benefits: [
      { title: 'Grow beyond the season', text: 'Protection from rain and cold lets you plant at times when open-field growing is risky.' },
      { title: 'Cleaner, more even produce', text: 'Less rain splash, dust and sunburn means more of the harvest is fit to sell at a good grade.' },
      { title: 'Better use of water', text: 'Drip irrigation and lower evaporation put more of the water where the roots are.' },
      { title: 'Fewer pest problems', text: 'Insect net on the openings keeps many pests out, so there is less need to spray.' },
    ],
    prepare: [
      'Location and size of the land',
      'Crop you want to grow',
      'Water source and power supply',
      'Photos of the site, if you have them',
      'Your budget and when you want to start',
    ],
    faqs: [
      {
        question: 'What is the difference between a polyhouse and a shade net house?',
        answer:
          'A polyhouse is covered with plastic film, so it keeps rain out and holds warmth. A shade net house is covered with net, which cuts strong sun but lets rain and air through. A polyhouse gives more control; a shade net house is simpler and costs less to build.',
      },
      {
        question: 'Do I need fans and cooling pads?',
        answer:
          'Not always. Many polyhouses stay cool enough with roof and side vents. Fans and cooling pads help in hot, dry places and with crops that are sensitive to heat. We look at your climate and crop before suggesting them.',
      },
      {
        question: 'How long does the film last?',
        answer:
          'Film is a wearing part and has to be replaced from time to time. How long it lasts depends on its grade and thickness, the sun and wind at your site, and how tightly it is fixed. The steel frame stays in place when the film is changed.',
      },
      {
        question: 'Can I extend the polyhouse later?',
        answer:
          'Often, yes, if it is planned for. Tell us at the start if you may expand, so we can place the structure and the water lines with that in mind.',
      },
    ],
    related: [
      { slug: 'automation', reason: 'Run the fans, foggers and irrigation of your polyhouse automatically.' },
      { slug: 'hydroponics-setup', reason: 'Grow without soil inside your protected structure.' },
      { slug: 'shade-net-house', reason: 'A simpler structure for crops that mainly need shade.' },
    ],
  },

  'hydroponics-setup': {
    about: [
      'Hydroponics means growing plants without soil. The roots sit in water, or in a clean growing medium such as coco peat, and receive all their food dissolved in the water. Because nothing depends on the quality of your soil, you can grow on a rooftop, on poor land or inside a polyhouse.',
      'There are several kinds of system. Pipe systems pass a thin flow of nutrient water along the roots and suit leafy greens. Grow bags and troughs filled with coco peat give more support and suit larger plants such as cucumber and tomato. We help you choose the kind that fits your crop, your space and the time you can give it.',
    ],
    suitedTo: ['Lettuce & leafy greens', 'Herbs', 'Cucumber', 'Tomato', 'Rooftops', 'Land with poor soil'],
    work: [
      {
        title: 'System design',
        text: 'We plan the pipes, trays or grow bags, the tank and pump, and the slope and spacing, so every plant gets the same flow.',
      },
      {
        title: 'Nutrient management',
        text: 'You learn how to mix the nutrient solution and check its strength and pH, which are the two readings that matter most.',
      },
      {
        title: 'Growing medium selection',
        text: 'We explain where coco peat, grow bags or water-only systems work best, and which one suits your crop.',
      },
      {
        title: 'Training & support',
        text: 'Practical guidance on daily checks, cleaning between crops and spotting problems early.',
      },
    ],
    benefits: [
      { title: 'Uses less water', text: 'Water goes straight to the roots, and in systems that recirculate, what the plants do not take up is used again.' },
      { title: 'More plants in the same space', text: 'Pipes can be stacked and spacing can be closer, because roots do not have to compete for soil.' },
      { title: 'No soil problems', text: 'No weeding, no digging, and no soil-borne disease carried over from the last crop.' },
      { title: 'Clean harvest', text: 'Produce grows away from mud and soil splash, so it needs less washing and grading.' },
    ],
    prepare: [
      'Space available, indoors or outdoors',
      'Crops you want to grow',
      'Water source, and a water test report if you have one',
      'How reliable your power supply is',
      'Whether you are growing for home use or for sale',
    ],
    faqs: [
      {
        question: 'Is hydroponics difficult for a beginner?',
        answer:
          'It is easy to learn but needs regular attention. You check the water level, the nutrient strength and the pH, and keep the system clean. Leafy greens are a good first crop because they grow quickly and forgive small mistakes.',
      },
      {
        question: 'What happens if the power fails?',
        answer:
          'It depends on the system. Pipe systems hold little water, so plants can suffer quickly when the pump stops. Grow bags with coco peat hold moisture for longer. If power cuts are common at your site, tell us, so we can plan for them.',
      },
      {
        question: 'Do I need a polyhouse for hydroponics?',
        answer:
          'Not strictly, but some protection helps a great deal. Rain dilutes the nutrient water and strong sun heats it. A shade net house or a polyhouse avoids both problems.',
      },
      {
        question: 'Which crops grow best?',
        answer:
          'Lettuce, spinach, herbs and other leafy crops do well in pipe systems. Cucumber, tomato and capsicum are better in grow bags or troughs, where the roots have more room.',
      },
    ],
    related: [
      { slug: 'polyhouse-construction', reason: 'Keep rain and heat away from your hydroponics system.' },
      { slug: 'automation', reason: 'Let timers and controllers handle watering and feeding.' },
      { slug: 'fully-automated-hitech-cultivation', reason: 'Combine soil-less growing with full climate control.' },
    ],
  },

  automation: {
    about: [
      'Plants need the right temperature, moisture and water at the right time, every day. Doing this by hand means opening vents, switching on foggers and turning valves again and again. Automation does the routine work for you: sensors read the conditions, and a controller switches the equipment on and off at the levels you set.',
      'You do not have to automate everything at once. Many growers begin with irrigation timers, then add climate control and monitoring as they see the benefit. We can plan automation for a new structure or look at what can be added to the one you already have.',
    ],
    suitedTo: ['Polyhouses', 'Greenhouses', 'Shade net houses', 'Nurseries', 'Drip irrigated fields', 'Mist chambers'],
    work: [
      {
        title: 'Climate control automation',
        text: 'Fans, cooling pads, foggers and shade nets respond to temperature and humidity, so the crop is not left waiting for someone to notice.',
      },
      {
        title: 'Irrigation systems',
        text: 'Drip and fogger lines run for the right length of time, zone by zone, so each part of the crop gets what it needs.',
      },
      {
        title: 'Monitoring solutions',
        text: 'Sensors show you what is happening around the plants, so decisions rest on readings instead of guesswork.',
      },
      {
        title: 'Remote management',
        text: 'Check your setup and make changes without having to be at the farm each time.',
      },
    ],
    benefits: [
      { title: 'Saves labour', text: 'Repeated jobs such as switching pumps and opening valves no longer take up the working day.' },
      { title: 'Steady conditions', text: 'Plants grow more evenly when temperature and moisture do not swing from one extreme to the other.' },
      { title: 'Less waste', text: 'Water, feed and power are used when they are needed, not by habit.' },
      { title: 'Early warning', text: 'Unusual readings show that a pump, fan or line needs attention before the crop suffers.' },
    ],
    prepare: [
      'Type and size of your structure or field',
      'Equipment you already have, such as pumps, fans or drip lines',
      'Power supply and how often it fails',
      'Mobile or internet signal at the site',
      'The job that takes most of your time today',
    ],
    faqs: [
      {
        question: 'Can you automate a structure I already have?',
        answer:
          'In many cases, yes. It depends on the pumps, valves, fans and wiring already in place. Share a few photos and details, and we can tell you what can stay and what would need to change.',
      },
      {
        question: 'What should I automate first?',
        answer:
          'Irrigation is usually the best place to start. It is done every day, it affects the crop directly, and it is one of the simpler things to automate.',
      },
      {
        question: 'Can I still run things by hand?',
        answer:
          'We recommend it. Pumps, valves and fans should have a manual option, so you can keep the crop safe if a sensor or controller needs repair.',
      },
      {
        question: 'Do cooling pads and foggers work everywhere?',
        answer:
          'Both cool the air by evaporating water, so they work best where the air is dry. In humid coastal areas the effect is smaller, and good ventilation matters more.',
      },
    ],
    related: [
      { slug: 'fully-automated-hitech-cultivation', reason: 'Bring climate, irrigation and monitoring together in one setup.' },
      { slug: 'polyhouse-construction', reason: 'Start with a structure planned for automation.' },
      { slug: 'mist-chamber', reason: 'Automatic misting for rooting cuttings.' },
    ],
  },

  'green-house': {
    about: [
      'A greenhouse gives plants a protected place to grow, with light, air and temperature under your control. It can be covered with film, rigid sheet or a mix of film and insect net, and it can be a small unit behind a house or a large commercial block.',
      'The right design depends on where you are and what you grow. In a hot place the main job is to let heat out, so height and ventilation come first. In a cool, hilly place the job is to hold warmth. We start from your climate and crop, and choose the shape, covering and vents to match.',
    ],
    suitedTo: ['Vegetables', 'Flowers', 'Ornamental plants', 'Nurseries', 'Research & teaching', 'Home gardens'],
    work: [
      {
        title: 'Custom greenhouse design',
        text: 'Shape, size, covering and layout are planned around your crop, your land and the way you will move and work inside.',
      },
      {
        title: 'Ventilation systems',
        text: 'Roof vents, net sides and fans are placed so hot air leaves and fresh air reaches the whole crop.',
      },
      {
        title: 'Temperature control',
        text: 'Shade nets, foggers and cooling pads for hot months, or a tighter covering to hold warmth in cooler places.',
      },
      {
        title: 'Complete installation',
        text: 'From marking the ground to fixing the last sheet, including doors, nets and fittings.',
      },
    ],
    benefits: [
      { title: 'Protection all year', text: 'Rain, wind and strong sun do less damage, so the crop is easier to plan.' },
      { title: 'Healthier plants', text: 'Steady temperature and good air movement reduce stress and many leaf diseases.' },
      { title: 'Grow what sells', text: 'You can raise crops that would struggle in the open at your location.' },
      { title: 'Comfortable to work in', text: 'Planting, pruning and picking can go on when it is raining outside.' },
    ],
    prepare: [
      'Location and size of the space',
      'Plants you want to grow',
      'The hottest and coolest times of your year',
      'Water source and power supply',
      'Whether it is for home, business or teaching',
    ],
    faqs: [
      {
        question: 'Is a greenhouse the same as a polyhouse?',
        answer:
          'A polyhouse is one kind of greenhouse, covered with plastic film. Greenhouse is the wider word, and also includes structures covered with rigid sheet, glass or a mix of film and net.',
      },
      {
        question: 'How do I keep it cool in summer?',
        answer:
          'Good ventilation comes first: enough height, open sides with insect net, and roof vents. Shade net reduces the heat coming in. Foggers or fans with cooling pads can be added where the air is dry enough for them to work well.',
      },
      {
        question: 'Can I have a small greenhouse at home?',
        answer:
          'Yes. The same ideas apply on a smaller scale. Tell us the space you have and what you would like to grow, and we will suggest a simple design.',
      },
      {
        question: 'How much care does it need?',
        answer:
          'Clean the covering so light gets in, check that the film and nets are tight after strong wind, repair small tears early, and keep gutters and drains clear.',
      },
    ],
    related: [
      { slug: 'polyhouse-construction', reason: 'Film-covered structures for commercial growing.' },
      { slug: 'automation', reason: 'Control ventilation, cooling and watering automatically.' },
      { slug: 'mist-chamber', reason: 'Raise your own young plants for the greenhouse.' },
    ],
  },

  'mist-chamber': {
    about: [
      'A fresh cutting has leaves but no roots, so it loses water faster than it can take it up. A mist chamber solves this. Foggers or misting nozzles keep a fine layer of moisture in the air and on the leaves, so the cutting stays fresh until its own roots form.',
      'The chamber itself is a covered structure that holds humidity while letting light in. Timing matters as much as the structure: too little mist and the leaves wilt, too much and the rooting medium stays soaked and the cuttings rot. We set up the chamber and the misting together so they work as one system.',
    ],
    suitedTo: ['Plant nurseries', 'Stem cuttings', 'Forestry clones', 'Ornamental plants', 'Fruit plants', 'Hardening young plants'],
    work: [
      {
        title: 'Chamber construction',
        text: 'A frame and covering that hold moisture, with beds or benches set out so you can reach and water every tray.',
      },
      {
        title: 'Misting system installation',
        text: 'Foggers, pipes, pump and filter are matched to the size of the chamber, so the mist is fine and covers every bed.',
      },
      {
        title: 'Humidity control',
        text: 'Misting is timed in short bursts, and ventilation is planned so the air stays moist without becoming stale.',
      },
      {
        title: 'Maintenance support',
        text: 'Help with keeping nozzles and filters clean, which is the most common cause of uneven misting.',
      },
    ],
    benefits: [
      { title: 'More cuttings survive', text: 'Leaves stay fresh while roots form, so fewer cuttings are lost in the first weeks.' },
      { title: 'Plants true to type', text: 'Plants raised from cuttings carry the same qualities as the mother plant.' },
      { title: 'Even batches', text: 'The same conditions across the beds give young plants of similar size, ready together.' },
      { title: 'Propagate in more seasons', text: 'You depend less on naturally humid weather to root cuttings.' },
    ],
    prepare: [
      'Plants you want to propagate',
      'How many plants you need in a batch',
      'Space available for the chamber',
      'Water source and its quality',
      'Power supply for the pump',
    ],
    faqs: [
      {
        question: 'Which plants can be raised in a mist chamber?',
        answer:
          'Most plants that grow from stem or leaf cuttings, including many ornamentals, fruit plants and forestry species. Rooting time and method differ from plant to plant, so tell us what you grow.',
      },
      {
        question: 'Does the water quality matter?',
        answer:
          'Yes. Hard or dirty water blocks the nozzles and can leave marks on leaves. A filter is important, and hard water may need treatment as well.',
      },
      {
        question: 'How often should the mist run?',
        answer:
          'Usually in short bursts through the day, more often in hot and dry hours, and little or none at night. The right timing depends on your plants and weather, and it is reduced as roots form.',
      },
      {
        question: 'What happens after the cuttings root?',
        answer:
          'They need to be hardened. Misting is reduced step by step so the plants get used to normal air, and then they move to a shaded area before planting out.',
      },
    ],
    related: [
      { slug: 'shade-net-house', reason: 'The next stop for rooted plants while they harden.' },
      { slug: 'automation', reason: 'Time the misting without standing by the valve.' },
      { slug: 'green-house', reason: 'Grow your young plants on under protection.' },
    ],
  },

  'shade-net-house': {
    about: [
      'A shade net house is a frame covered with knitted net that filters the sun. It lowers the heat and glare on the plants while air and rain still pass through. This makes it a simple and economical way to protect crops that suffer in strong sun.',
      'The most important choice is the shade percentage. A 50% net blocks about half of the light, and a 75% net blocks about three quarters. Too little shade and leaves burn; too much and plants grow tall and weak. We help you match the net to the crop and to the sun at your location.',
    ],
    suitedTo: ['Nurseries', 'Vegetable seedlings', 'Leafy vegetables', 'Ornamental plants', 'Orchids & foliage', 'Hardening young plants'],
    work: [
      {
        title: 'Structure design & setup',
        text: 'Posts, cables and frame are sized for your area and the local wind, with enough height to work and for air to move.',
      },
      {
        title: 'Shade net installation',
        text: 'The net is stretched evenly, stitched and fixed at the edges, so it does not sag, flap or tear.',
      },
      {
        title: 'Ventilation planning',
        text: 'Height, side openings and direction are planned so warm air can leave and the plants stay dry enough to be healthy.',
      },
      {
        title: 'Drip irrigation integration',
        text: 'Drip lines are planned with the beds from the start, so watering is even and pipes do not get in the way.',
      },
    ],
    benefits: [
      { title: 'Less heat stress', text: 'Plants wilt less in the hottest hours and keep growing.' },
      { title: 'Saves water', text: 'Soil and leaves lose less water in the shade, so irrigation goes further.' },
      { title: 'Softer weather', text: 'The net breaks the force of heavy rain, wind and small hail on tender plants.' },
      { title: 'Lower cost to start', text: 'It is a simpler structure than a polyhouse, with fewer parts to look after.' },
    ],
    prepare: [
      'Size and shape of the area',
      'Crops or plants you want to grow',
      'How strong the wind gets at your site',
      'Water source for irrigation',
      'Whether you need insect protection as well',
    ],
    faqs: [
      {
        question: 'Which shade percentage should I choose?',
        answer:
          'As a general guide, 35% to 50% suits many vegetables and nurseries, and 75% or more suits shade-loving plants such as many foliage plants and orchids. Your location and season also matter, so check with us before you buy.',
      },
      {
        question: 'Does a shade net house keep rain out?',
        answer:
          'No. Rain passes through the net, although with less force. If your crop must stay dry, a polyhouse is the better choice.',
      },
      {
        question: 'Will it keep insects out?',
        answer:
          'Ordinary shade net does not stop small insects. If pests are a concern, insect proof net can be used on the sides, with a double door at the entrance.',
      },
      {
        question: 'Does the colour of the net matter?',
        answer:
          'It has some effect. Green and black are the most common, and they change the light and heat under the net in different ways. The shade percentage is normally the more important choice.',
      },
    ],
    related: [
      { slug: 'polyhouse-construction', reason: 'Step up when your crop must stay dry.' },
      { slug: 'mist-chamber', reason: 'Root cuttings first, then harden them under shade net.' },
      { slug: 'green-house', reason: 'Combine film, net and ventilation in one structure.' },
    ],
  },

  'solar-dryer': {
    about: [
      'A solar dryer uses the heat of the sun to dry produce inside a covered tunnel. Sunlight passes through the cover and warms the air inside. The warm air picks up moisture from the produce, rises and leaves through ventilators in the roof, while fresh air enters to replace it.',
      'Compared with drying on open ground, your produce is protected from rain, dust, birds, insects and animals. It dries more evenly and stays cleaner, and nobody has to rush to cover it when clouds appear. The tunnel can be sized for a small farm or for a processing unit.',
    ],
    suitedTo: ['Spices', 'Herbs & leaves', 'Cocoa & coffee beans', 'Coconut & copra', 'Fruits & vegetables', 'Coir products'],
    work: [
      {
        title: 'Custom dryer design',
        text: 'The length, width and floor or tray layout are planned around the produce you dry and the quantity you handle.',
      },
      {
        title: 'Solar panel installation',
        text: 'Solar panels can power fans to move air through the dryer, which helps where there is no reliable power supply.',
      },
      {
        title: 'Temperature monitoring',
        text: 'A thermometer inside shows when to open or close the ventilation, so produce dries well without overheating.',
      },
      {
        title: 'Energy efficient operation',
        text: 'The sun does the heating, so there is no fuel to buy for normal daytime drying.',
      },
    ],
    benefits: [
      { title: 'Cleaner produce', text: 'Dust, birds, insects and animals are kept away for the whole drying period.' },
      { title: 'Safe from sudden rain', text: 'The batch stays covered, so a shower does not spoil days of work.' },
      { title: 'Better colour and aroma', text: 'Herbs, spices and leaves keep more of their quality than under direct, open sun.' },
      { title: 'Lower running cost', text: 'Free heat from the sun replaces firewood, gas or electricity on sunny days.' },
    ],
    prepare: [
      'Produce you want to dry',
      'Quantity in each batch',
      'An open, sunny space and its size',
      'How you dry your produce today',
      'Months in which you need the dryer most',
    ],
    faqs: [
      {
        question: 'How long does drying take?',
        answer:
          'It depends on the produce, how wet it is, how thickly it is spread and the weather. Thin, even layers that are turned now and then dry fastest. Tell us what you dry and we can discuss what to expect.',
      },
      {
        question: 'Does it work on cloudy days?',
        answer:
          'It works, but more slowly, because the heat comes from the sun. The produce stays covered and protected in the meantime. If you must dry through the rainy season, ask us about adding another source of heat.',
      },
      {
        question: 'Where should the dryer be placed?',
        answer:
          'In an open place with sun for most of the day, away from the shade of trees and buildings. A raised, level floor keeps out rainwater and makes cleaning easier.',
      },
      {
        question: 'Can I dry different products in the same dryer?',
        answer:
          'Yes, but it is better not to dry them together. Products dry at different speeds, and strong smells such as spices can pass from one to another. Clean the floor or trays between batches.',
      },
    ],
    related: [
      { slug: 'poly-carbonate-solar-dryer', reason: 'The same idea with a stronger, rigid covering.' },
      { slug: 'polyhouse-construction', reason: 'Grow the crop under protection before you dry it.' },
      { slug: 'automation', reason: 'Control fans by temperature instead of by hand.' },
    ],
  },

  'fully-automated-hitech-cultivation': {
    about: [
      'A hi-tech cultivation setup brings everything the crop needs into one system: the protected structure, climate control, irrigation, feeding and monitoring. The parts share information, so when the temperature rises, for example, ventilation, fogging and watering respond together.',
      'This kind of setup makes sense when you grow high-value crops, manage a large area, or need the same quality week after week. It costs more to build and asks for a trained person to run it, so we first look at whether your crop and market justify it, and which parts you truly need.',
    ],
    suitedTo: ['Commercial farms', 'High-value vegetables', 'Export flowers', 'Large nurseries', 'Research centres', 'Growers scaling up'],
    work: [
      {
        title: 'Complete automation setup',
        text: 'Structure, fans, pads, foggers, shade nets and irrigation are planned as one system, not bought and joined up later.',
      },
      {
        title: 'Smart sensors & controls',
        text: 'Sensors measure temperature, humidity and moisture, and the controller acts on the limits you set for your crop.',
      },
      {
        title: 'Remote monitoring system',
        text: 'See the conditions in your structure from wherever you are, and know when something needs attention.',
      },
      {
        title: 'Data analytics & reporting',
        text: 'Records from each season help you see what worked, so the next crop starts from facts and not from memory.',
      },
    ],
    benefits: [
      { title: 'Consistent quality', text: 'Plants get the same care every day, which helps you meet the standard your buyers expect.' },
      { title: 'Manage more area', text: 'A small team can look after a larger area when routine jobs run by themselves.' },
      { title: 'Precise water and feed', text: 'Each zone receives measured amounts, which reduces waste and run-off.' },
      { title: 'Decisions based on records', text: 'You can compare seasons and improve step by step.' },
    ],
    prepare: [
      'Area you want to cover',
      'Crop and the market you sell to',
      'Water source, water quality and storage',
      'Power supply and backup',
      'Who will run the system each day',
    ],
    faqs: [
      {
        question: 'How is this different from Automation Solutions?',
        answer:
          'Automation Solutions adds automatic control to one or more jobs, often in a structure you already have. A hi-tech cultivation setup is planned as a complete system from the start, including the structure, climate, irrigation and monitoring.',
      },
      {
        question: 'Do I need special training to run it?',
        answer:
          'You need to understand your crop, and someone has to learn the controller and the daily checks. Automation takes over routine work, but it does not replace a good grower.',
      },
      {
        question: 'What if the power or internet goes down?',
        answer:
          'Backup should be part of the plan. Power backup for pumps and fans protects the crop, and local controls keep working when the internet does not. We discuss this at the design stage.',
      },
      {
        question: 'Can I build it in stages?',
        answer:
          'Yes. A common approach is to build the structure and irrigation first, then add climate control and monitoring. Planning the whole system at the start avoids doing the same work twice.',
      },
    ],
    related: [
      { slug: 'automation', reason: 'Start smaller by automating one job at a time.' },
      { slug: 'hydroponics-setup', reason: 'Add soil-less growing for closer control of feeding.' },
      { slug: 'polyhouse-construction', reason: 'The protected structure the system is built around.' },
    ],
  },

  'poly-carbonate-solar-dryer': {
    about: [
      'A poly-carbonate solar dryer works like other solar dryers, with the sun warming the air that dries your produce. The difference is the covering. Instead of flexible film, it uses rigid poly-carbonate sheets, which are tough, let in plenty of light and stand up well to weather.',
      'Many poly-carbonate sheets have hollow channels inside. The air held in these channels slows heat loss, so the dryer stays warm for longer when the sun goes behind a cloud or the evening begins. It costs more to build than a film-covered dryer, and suits people who dry produce regularly and want a long-lasting unit.',
    ],
    suitedTo: ['Spices', 'Herbs & leaves', 'Dried fruits', 'Vegetables', 'Food processing units', 'Producer groups'],
    work: [
      {
        title: 'Poly-carbonate construction',
        text: 'Rigid sheets are fixed to a strong frame with room to expand in the heat, and joints are sealed against rain and dust.',
      },
      {
        title: 'Enhanced heat retention',
        text: 'The sheet slows heat loss, which keeps the inside warmer than a single layer of film would.',
      },
      {
        title: 'UV protection',
        text: 'UV-protected sheets are fitted with the protected side facing the sun, which slows yellowing and keeps light coming in.',
      },
      {
        title: 'Weather resistant design',
        text: 'The frame, sheets and ventilators are planned to stand up to wind, rain and daily use.',
      },
    ],
    benefits: [
      { title: 'Built to last', text: 'Rigid sheet resists knocks and tears far better than film, so the covering is replaced less often.' },
      { title: 'Longer drying hours', text: 'Heat held inside keeps drying going when sunlight becomes weaker.' },
      { title: 'Hygienic drying', text: 'A closed, easy-to-clean space protects food from dust, insects and birds.' },
      { title: 'Less upkeep', text: 'There is no film to tighten. Washing the sheets keeps the light coming in.' },
    ],
    prepare: [
      'Produce you want to dry',
      'Quantity in each batch',
      'An open, sunny space and its size',
      'Whether you dry for your own use or for sale',
      'How many months a year you will use it',
    ],
    faqs: [
      {
        question: 'Should I choose poly-carbonate or a film-covered dryer?',
        answer:
          'A film-covered dryer costs less to start with and is a good choice for seasonal use. Poly-carbonate costs more but is stronger, holds heat better and needs less upkeep. If you dry produce through most of the year, it is often worth the difference.',
      },
      {
        question: 'Do the sheets turn yellow?',
        answer:
          'Unprotected sheets can yellow in strong sun. Sheets with a UV-protected layer resist this much better, as long as that side faces outwards.',
      },
      {
        question: 'How do I clean the sheets?',
        answer:
          'Use water, mild soap and a soft cloth. Avoid rough brushes and strong solvents, which scratch or damage the surface and reduce the light coming through.',
      },
      {
        question: 'Does it work in the rainy season?',
        answer:
          'Drying is slower without strong sun, but your produce stays dry and protected. If you need steady drying through the rains, ask us about adding another source of heat.',
      },
    ],
    related: [
      { slug: 'solar-dryer', reason: 'A film-covered dryer that costs less to start with.' },
      { slug: 'automation', reason: 'Run fans by temperature for steadier drying.' },
      { slug: 'green-house', reason: 'Protected growing for the crops you dry.' },
    ],
  },

  'agronomy-consulting': {
    about: [
      'Good equipment helps, but a crop also depends on many decisions: which variety to plant and when, how much to water, what to feed and when to act on a pest. Agronomy consulting gives you an experienced second opinion on those decisions before they cost you a season.',
      'We look at your soil, water, climate and market together, because they affect one another. The advice is practical and meant for your own field or structure, so you can act on it with the labour and money you have.',
    ],
    suitedTo: ['New growers', 'Polyhouse owners', 'Vegetable farms', 'Fruit orchards', 'Nurseries', 'Farms changing crops'],
    work: [
      {
        title: 'Crop planning for maximum yield',
        text: 'Choosing crops, varieties and planting dates that suit your climate and the time your market pays best.',
      },
      {
        title: 'Soil analysis and recommendations',
        text: 'Reading your soil and water test results and turning them into a clear plan for feeding and soil improvement.',
      },
      {
        title: 'Pest and disease management',
        text: 'Learning to spot problems early, prevent them where possible, and treat them correctly when needed.',
      },
      {
        title: 'Yield optimization strategies',
        text: 'Finding the one or two things holding your crop back, such as spacing, watering or feeding, and fixing them first.',
      },
    ],
    benefits: [
      { title: 'Avoid costly mistakes', text: 'Checking a plan before planting is far cheaper than correcting it halfway through the season.' },
      { title: 'Spend where it counts', text: 'Fertilizer and sprays are used because the crop needs them, not as a routine.' },
      { title: 'Healthier soil', text: 'Feeding based on test results looks after the soil for the crops that follow.' },
      { title: 'More confidence', text: 'You understand the reasons behind each step and can handle more on your own.' },
    ],
    prepare: [
      'Crops you grow now or plan to grow',
      'Size and location of your farm',
      'Soil and water test reports, if you have them',
      'Photos of any problem you see on the plants',
      'What you fed and sprayed recently',
    ],
    faqs: [
      {
        question: 'Do I need a soil test first?',
        answer:
          'It helps a great deal, but you can talk to us without one. If a test would be useful, we will explain what to test for and how to take a proper sample.',
      },
      {
        question: 'Can you help with a problem I have right now?',
        answer:
          'Yes. Send clear photos of the whole plant and of the affected leaves, and tell us when it began and what you have applied. That helps us narrow down the cause.',
      },
      {
        question: 'Is this only for polyhouse crops?',
        answer: 'No. The same approach works for open fields, orchards, nurseries and shade net houses.',
      },
      {
        question: 'When is the best time to ask for advice?',
        answer:
          'Before planting, when the crop, spacing and irrigation can still be changed easily. Advice during the season is useful too, especially at the first sign of trouble.',
      },
    ],
    related: [
      { slug: 'polyhouse-construction', reason: 'Protect high-value crops from the weather.' },
      { slug: 'hydroponics-setup', reason: 'A way forward when the soil is poor.' },
      { slug: 'shade-net-house', reason: 'Shade for nurseries and tender crops.' },
    ],
  },
}
