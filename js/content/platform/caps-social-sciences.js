"use strict";

// ---------- CAPS Social Sciences (History and Geography), Grades 4 to 9, for the new app only. Original content. ----------
// The shared CAPS-aligned set had no Social Sciences. One History and one Geography lesson per grade, each on a topic
// from that grade's CAPS content, practising a skill the subject asks for: sources, maps, cause and effect, data.
// Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const SS = { subject: "Social Sciences", domain: "Inquiry and Systems Thinking" };
  const H = { ...SS, category: "Inquiry and Exploration" };
  const G = { ...SS, category: "Problem Solving" };
  const caps = (grade, part, focus) => `CAPS Grade ${grade} Social Sciences (${part}): ${focus}`;
  const SRC = (title, body) => `<div class="passage-text"><p><b>${title}</b> <span class="muted">(a 2to.iQ text)</span></p>${body}</div>`;

  PLATFORM_UNITS.push(
  // ===================== GRADE 4 =====================
  { ...H, id: "ss4-transport", grade: 4, title: "Transport through time", topic: "History: Transport through time",
    caps: caps(4, "History", "Transport through time: transport on land, on water and in the air, and how it changed people's lives"),
    intention: "Today I am putting ways of travelling in order from long ago to now.", prompt: "How did people travel before there were cars?",
    lesson: [
      { h: "Long ago", say: "Long ago, people walked, rode animals like horses and oxen, or travelled in ox-wagons. A journey that takes a few hours today could take weeks.", html: chainRow(["Walking", "Ox-wagon", "Steam train", "Car", "Aeroplane"]) },
      { h: "Things changed", say: "Steam trains in the 1800s carried people and goods much faster. Later came cars, buses and aeroplanes. Each change made travel quicker.", html: P("Faster transport meant people could visit, trade and work further from home.") },
      { h: "Old and new together", say: "Some old ways are still used today. People still walk and ride bicycles, and in some places donkey carts still carry goods.", html: P("History helps us see what changed and what stayed the same.") }
    ],
    example: { q: "Which came first: the steam train or the aeroplane?", steps: ["Steam trains were used in the 1800s.", "Aeroplanes came in the 1900s.", "The steam train came first."] },
    questions: [
      { type: "order", q: "Put these in order, from long ago to now.", items: ["Walking", "Ox-wagon", "Steam train", "Aeroplane"], orderLabel: "Oldest first", hints: ["Which way needs no machine at all?", "Animals came before engines.", "Flying came last."], explain: "Walking, then ox-wagons, then steam trains, then aeroplanes." },
      { type: "mcq", q: "Why did steam trains change people's lives?", options: ["They carried people and goods much faster", "They were slower than walking", "They could fly", "They only carried animals"], answer: 0, hints: ["Think about speed.", "Goods could reach markets sooner.", "Faster travel."], explain: "Steam trains moved people and goods much faster than ox-wagons." },
      { type: "sort", q: "Sort these: long ago or today?", items: ["Ox-wagon", "Electric car", "Horse and cart", "Aeroplane"], bins: ["Long ago", "Today"], answer: [0, 1, 0, 1], hints: ["Which ones need an engine?", "Animals pulled the old ones.", "Electric cars and aeroplanes are modern."], explain: "Ox-wagons and horse carts are from long ago; electric cars and aeroplanes are modern." },
      { type: "mcq", q: "Which way of travelling is still used today, as it was long ago?", options: ["Walking", "Steam trains everywhere", "Ox-wagons on highways", "Hot-air balloons to school"], answer: 0, hints: ["Think of what you did today.", "It needs no machine.", "Walking."], explain: "People still walk, just as they did long ago." }
    ],
    reflect: R("The timeline", "Comparing old and new", "The example"),
    parent: "Your child put ways of travelling in order and talked about how transport changed people's lives. Ask how their grandparents travelled.",
    teacher: "Shows sequencing transport from past to present and explaining one effect of change (CAPS Grade 4 History: Transport through time).",
    done: "Transport changed from walking and animals to trains, cars and aeroplanes." },

  { ...G, id: "ss4-map-grid", grade: 4, title: "Finding places on a grid map", topic: "Geography: Map skills",
    caps: caps(4, "Geography", "Places where people live and map skills: symbols, keys and grid references"),
    intention: "Today I am finding places on a map with a key and a grid.", prompt: "How could you tell someone where your school is on a map?",
    lesson: [
      { h: "Symbols and a key", say: "Maps use small pictures called symbols. The key tells you what each symbol means, like a cross for a clinic or a flag for a school.", html: chainRow(["Symbol", "Key", "Meaning"]) },
      { h: "A grid", say: "Many maps have a grid of squares. Letters go across the bottom and numbers go up the side. Each square has a name, like B3.", html: P("Read the <b>letter</b> first, then the <b>number</b>: B3.") },
      { h: "Using a grid reference", say: "To find B3, go along to column B, then up to row 3. Where they meet is the square you want.", html: P("Along the corridor, then up the stairs.") }
    ],
    example: { q: "The clinic is in column C, row 2. What is its grid reference?", steps: ["Letter first: C.", "Then the number: 2.", "The grid reference is C2."] },
    questions: [
      { type: "mcq", q: "What does a map key tell you?", options: ["What each symbol means", "Where to buy a map", "The name of the person who drew it", "How old the map is"], answer: 0, hints: ["Look at the small table on a map.", "It explains the pictures.", "Symbol meanings."], explain: "The key explains what each symbol on the map stands for." },
      { type: "sort", q: "Match each position to its grid reference.", items: ["Column A row 4", "Column D row 1", "Column B row 3"], bins: ["B3", "A4", "D1"], answer: [1, 2, 0], hints: ["Write the column letter before the row number."], explain: "The references are A4, D1 and B3." },
      { type: "mcq", q: "To find square D1, what do you do first?", options: ["Go along to column D", "Go up to row 1", "Look for the key", "Turn the map over"], answer: 0, hints: ["Letters go across.", "Along the corridor first.", "Column D."], explain: "Go along to the letter first, then up to the number." },
      { type: "sort", q: "Sort these: is it a letter part or a number part of a grid reference?", items: ["B", "3", "E", "1"], bins: ["Letter (across)", "Number (up)"], answer: [0, 1, 0, 1], hints: ["Letters are A, B, C…", "Numbers are 1, 2, 3…", "B and E are letters."], explain: "B and E tell you the column; 3 and 1 tell you the row." }
    ],
    reflect: R("The key", "Along then up", "The example"),
    parent: "Your child used a map key and grid references like B3. Try finding places on a map of your area together.",
    teacher: "Shows interpreting map symbols with a key and reading simple alphanumeric grid references (CAPS Grade 4 Geography: map skills).",
    done: "Use the key for symbols, and read the letter then the number to find a square." },

  // ===================== GRADE 5 =====================
  { ...H, id: "ss5-first-farmers", grade: 5, title: "The first farmers in southern Africa", topic: "History: The first farmers",
    caps: caps(5, "History", "The first farmers in southern Africa: settling, farming, iron-working and trade"),
    intention: "Today I am explaining how farming changed the way people lived.", prompt: "What do you need to grow your own food?",
    lesson: [
      { h: "From moving to settling", say: "Hunter-gatherers moved to find food. About two thousand years ago, farmers came into southern Africa. They planted crops like sorghum and millet and kept cattle, sheep and goats.", html: chainRow(["Hunting and gathering", "Farming", "Settling in villages"]) },
      { h: "Living in villages", say: "Because crops take months to grow, farmers stayed in one place. They built homesteads, stored grain and lived in larger groups.", html: P("Staying in one place → building homes → bigger communities") },
      { h: "Iron and trade", say: "Many first farmers could smelt iron to make hoes and spears. They traded iron tools, pots and cattle with other communities.", html: P("Iron tools made farming easier, and gave people things to trade.") }
    ],
    example: { q: "Why did farmers stay in one place?", steps: ["Crops take months to grow.", "Someone has to plant, look after and harvest them.", "So farmers settled near their fields."] },
    questions: [
      { type: "sort", q: "Sort the examples from early farming communities.", items: ["Millet", "Cattle", "Sorghum", "Goats"], bins: ["Livestock", "Crops"], answer: [1, 0, 1, 0], hints: ["Which examples are grains?"], explain: "Millet and sorghum are crops. Cattle and goats are livestock." },
      { type: "mcq", q: "How was a farmer's life different from a hunter-gatherer's?", options: ["Farmers stayed in one place", "Farmers moved every day", "Farmers never kept animals", "Farmers didn't eat plants"], answer: 0, hints: ["Crops need looking after.", "Fields stay where they are.", "They settled."], explain: "Farmers settled in one place to look after their crops and animals." },
      { type: "mcq", q: "What did the first farmers make from iron?", options: ["Hoes and spears", "Cars", "Plastic bottles", "Paper"], answer: 0, hints: ["Think of farming tools.", "Something to dig with.", "Hoes."], explain: "They smelted iron to make tools like hoes and weapons like spears." },
      { type: "order", q: "Put these in order.", items: ["Farmers arrive with seeds and animals", "They plant crops", "They stay to harvest", "They build a village"], orderLabel: "First to last", hints: ["Start with arriving.", "You plant before you harvest.", "The village grows last."], explain: "Arrive, plant, harvest, and settle into a village." }
    ],
    reflect: R("The before-and-after chain", "The example", "Thinking about iron tools"),
    parent: "Your child learned how the first farmers settled, farmed and traded in southern Africa.",
    teacher: "Shows explaining the shift from hunting and gathering to settled farming, and the role of iron-working and trade (CAPS Grade 5 History: The first farmers).",
    done: "Farming meant settling, building villages, making iron tools and trading." },

  { ...G, id: "ss5-sa-features", grade: 5, title: "Physical features of South Africa", topic: "Geography: Physical features of South Africa",
    caps: caps(5, "Geography", "Physical features of South Africa: mountains, rivers, the plateau and the coast"),
    intention: "Today I am naming South Africa's main physical features and where they are.", prompt: "What is the highest place you have ever been?",
    lesson: [
      { h: "Physical features", say: "Physical features are natural parts of the land, like mountains, rivers, plains and the coast. People didn't build them.", html: chainRow(["Mountains", "Rivers", "Plateau", "Coast"]) },
      { h: "Mountains and the plateau", say: "Much of the inside of South Africa is a high, flat area called a plateau. The Drakensberg mountains form part of the edge of the plateau, called the Great Escarpment.", html: P("High, flat inland → <b>plateau</b>. Its steep edge → <b>escarpment</b>.") },
      { h: "Rivers and coast", say: "The Orange River is South Africa's longest river. It flows west into the Atlantic Ocean. The Limpopo River forms part of our northern border.", html: P("Atlantic Ocean on the west coast, Indian Ocean on the east coast.") }
    ],
    example: { q: "Which ocean is on South Africa's east coast?", steps: ["There are two oceans.", "The Atlantic is on the west.", "The Indian Ocean is on the east."] },
    questions: [
      { type: "sort", q: "Group the features on a map.", items: ["Mountain", "Shop", "Road", "River"], bins: ["Built", "Natural"], answer: [1, 0, 0, 1], hints: ["Which features were constructed by people?"], explain: "Mountains and rivers are natural features. Shops and roads are built." },
      { type: "mcq", q: "What is South Africa's longest river?", options: ["The Orange River", "The Thames", "The Nile", "The Amazon"], answer: 0, hints: ["It flows west to the Atlantic.", "It is named after a colour.", "Orange."], explain: "The Orange River is South Africa's longest river." },
      { type: "mcq", q: "What is a plateau?", options: ["A high, flat area of land", "A deep valley", "A type of river", "A small island"], answer: 0, hints: ["It is high up.", "It is flat on top.", "High and flat."], explain: "A plateau is a large, high, flat area of land." },
      { type: "sort", q: "Sort these features: water or land?", items: ["Orange River", "Drakensberg", "Indian Ocean", "Plateau"], bins: ["Water", "Land"], answer: [0, 1, 0, 1], hints: ["Rivers and oceans hold water.", "Mountains are land.", "The plateau is land."], explain: "The Orange River and Indian Ocean are water; the Drakensberg and the plateau are land." }
    ],
    reflect: R("The list of features", "The example", "Picturing the map"),
    parent: "Your child learned South Africa's main physical features: mountains, the plateau, rivers and two oceans.",
    teacher: "Shows identifying and describing major physical features of South Africa (CAPS Grade 5 Geography).",
    done: "Know the plateau, the Drakensberg, the Orange River and our two oceans." },

  // ===================== GRADE 6 =====================
  { ...H, id: "ss6-mapungubwe", grade: 6, title: "Mapungubwe: an ancient African kingdom", topic: "History: An ancient African society: Mapungubwe",
    caps: caps(6, "History", "An ancient African society: Mapungubwe, including trade, wealth and the golden rhinoceros"),
    intention: "Today I am using evidence to explain why Mapungubwe was a wealthy kingdom.", prompt: "How do we know about people who lived long ago without writing?",
    lesson: [
      { h: "Where and when", say: "Mapungubwe was a kingdom near where the Limpopo and Shashe rivers meet, about 800 years ago. Today it is a World Heritage Site.", html: P("About 1220 to 1290 CE, in today's Limpopo province.") },
      { h: "Rich from trade", say: "Mapungubwe's people traded gold and ivory with traders from the east coast. In return they got glass beads and cloth, some from as far away as India and China.", html: chainRow(["Gold and ivory", "East coast traders", "Glass beads and cloth"]) },
      { h: "Evidence", say: "Archaeologists found a small golden rhinoceros, glass beads and the remains of the king's home on top of a hill. These objects are evidence that tells us about the kingdom.", html: P("Objects people left behind are <b>evidence</b> of how they lived.") }
    ],
    example: { q: "Glass beads from India were found at Mapungubwe. What does that tell us?", steps: ["The beads weren't made there.", "They must have come from far away.", "So Mapungubwe traded with distant places."] },
    questions: [
      { type: "mcq", q: "What did Mapungubwe trade to get glass beads and cloth?", options: ["Gold and ivory", "Cars and phones", "Paper money", "Coal"], answer: 0, hints: ["They were valuable natural goods.", "One comes from elephants.", "Gold and ivory."], explain: "Mapungubwe traded gold and ivory." },
      { type: "sort", q: "Sort observations about the golden rhino and conclusions drawn from it.", items: ["It is made with gold.", "Its makers had metalworking skills.", "It has a rhino shape.", "The community had access to gold."], bins: ["Evidence", "Inference"], answer: [0, 1, 0, 1], hints: ["Which details can you observe on the object itself?"], explain: "The material and shape are evidence. Skills and access to resources are conclusions drawn from that evidence." },
      { type: "mcq", q: "Where was Mapungubwe?", options: ["Near where the Limpopo and Shashe rivers meet", "In Cape Town", "In Egypt", "On an island"], answer: 0, hints: ["It is in the far north of South Africa.", "Two rivers meet there.", "Limpopo and Shashe."], explain: "Mapungubwe was near the meeting of the Limpopo and Shashe rivers." },
      { type: "sort", q: "Which are evidence found at Mapungubwe, and which are not?", items: ["Golden rhinoceros", "Glass beads", "A video recording", "A printed newspaper"], bins: ["Found there", "Not from that time"], answer: [0, 0, 1, 1], hints: ["There was no electricity 800 years ago.", "There was no printing either.", "The rhino and beads were found."], explain: "The golden rhino and glass beads were found; videos and newspapers didn't exist then." }
    ],
    reflect: R("Thinking about evidence", "The trade chain", "The example"),
    parent: "Your child learned about Mapungubwe, a wealthy African kingdom, and how objects tell us about the past.",
    teacher: "Shows using archaeological evidence to explain Mapungubwe's trade and wealth (CAPS Grade 6 History: Mapungubwe).",
    done: "Mapungubwe grew rich from trade; objects like the golden rhino are our evidence." },

  { ...G, id: "ss6-lat-long", grade: 6, title: "Latitude and longitude", topic: "Geography: Map skills: latitude and longitude",
    caps: caps(6, "Geography", "Map skills: lines of latitude and longitude, the equator and the prime meridian"),
    intention: "Today I am using latitude and longitude to describe where places are on Earth.", prompt: "How could a pilot know exactly where they are over the ocean?",
    lesson: [
      { h: "Lines around the Earth", say: "Lines of latitude run across the globe, east to west. The equator is latitude 0 degrees. Places are north or south of it.", html: P("<b>Latitude</b>: across, measured north or south of the equator.") },
      { h: "Lines from pole to pole", say: "Lines of longitude run from the North Pole to the South Pole. The prime meridian, through Greenwich in England, is longitude 0 degrees. Places are east or west of it.", html: P("<b>Longitude</b>: pole to pole, measured east or west of the prime meridian.") },
      { h: "South Africa's position", say: "South Africa is south of the equator and east of the prime meridian. Johannesburg is at about 26 degrees south, 28 degrees east.", html: P("Johannesburg ≈ 26° S, 28° E") }
    ],
    example: { q: "Is Cape Town north or south of the equator?", steps: ["South Africa is in the southern part of the globe.", "The equator runs through central Africa.", "Cape Town is south of the equator."] },
    questions: [
      { type: "sort", q: "Match the map lines to their descriptions.", items: ["Equator", "Prime meridian", "Parallel south of the Equator"], bins: ["Zero longitude", "Southern latitude", "Zero latitude"], answer: [2, 0, 1], hints: ["Which line divides north from south?"], explain: "The Equator marks zero latitude. The prime meridian marks zero longitude. A parallel to the south has southern latitude." },
      { type: "mcq", q: "Lines of longitude run…", options: ["from pole to pole", "around the middle only", "only across Africa", "along coastlines"], answer: 0, hints: ["They meet at the poles.", "North Pole to South Pole.", "Pole to pole."], explain: "Lines of longitude run from the North Pole to the South Pole." },
      { type: "mcq", q: "Johannesburg is about 26° S, 28° E. What does the S mean?", options: ["South of the equator", "South of the prime meridian", "Summer", "Small"], answer: 0, hints: ["S goes with latitude.", "Latitude is measured from the equator.", "South of the equator."], explain: "S means south of the equator." },
      { type: "sort", q: "Sort these: latitude or longitude?", items: ["The equator", "The prime meridian", "Measured north or south", "Measured east or west"], bins: ["Latitude", "Longitude"], answer: [0, 1, 0, 1], hints: ["The equator is latitude 0°.", "The prime meridian is longitude 0°.", "Latitude is north-south."], explain: "The equator and north-south belong to latitude; the prime meridian and east-west belong to longitude." }
    ],
    reflect: R("Across and pole to pole", "The Johannesburg example", "The sorting"),
    parent: "Your child learned to describe places using latitude and longitude. Look up your town's coordinates together.",
    teacher: "Shows distinguishing latitude and longitude and reading coordinates relative to the equator and prime meridian (CAPS Grade 6 Geography).",
    done: "Latitude is north or south of the equator; longitude is east or west of the prime meridian." },

  // ===================== GRADE 7 =====================
  { ...H, id: "ss7-mali", grade: 7, title: "Mali and Timbuktu", topic: "History: The kingdom of Mali and the city of Timbuktu",
    caps: caps(7, "History", "The kingdom of Mali and the city of Timbuktu: trade across the Sahara, wealth and learning"),
    intention: "Today I am explaining why Timbuktu became a centre of trade and learning.", prompt: "What makes a city important?",
    lesson: [
      { h: "Trade across the desert", say: "In the 1300s, the kingdom of Mali in West Africa grew rich from trade across the Sahara. Camel caravans carried gold south to north, and salt north to south.", html: chainRow(["Gold from Mali", "Camel caravans", "Salt from the Sahara"]) },
      { h: "Mansa Musa", say: "Mansa Musa was a famous ruler of Mali. On his journey to Mecca in 1324, he carried so much gold that people across North Africa and Europe heard of Mali's wealth.", html: P("Mansa Musa's journey put Mali on European maps.") },
      { h: "A city of learning", say: "Timbuktu had mosques and libraries, and scholars came to study there. Thousands of old handwritten manuscripts from Timbuktu still exist today.", html: P("Manuscripts are <b>primary sources</b>: written at the time.") }
    ],
    example: { q: "Why was salt so valuable in West Africa?", steps: ["People need salt to stay healthy and to preserve food.", "There was little salt in the south.", "So people traded gold for it."] },
    questions: [
      { type: "mcq", q: "What two goods were traded across the Sahara?", options: ["Gold and salt", "Oil and coal", "Tea and coffee", "Cotton and wool"], answer: 0, hints: ["One came from Mali's mines.", "The other came from the desert.", "Gold and salt."], explain: "Gold and salt were the main goods traded across the Sahara." },
      { type: "sort", q: "Match the details from the lesson.", items: ["Mansa Musa", "Timbuktu", "Gold and salt"], bins: ["Trade goods", "Ruler", "Centre of learning"], answer: [1, 2, 0], hints: ["Find the person, the place and the goods."], explain: "Mansa Musa ruled Mali. Timbuktu was a centre of learning and merchants traded gold and salt." },
      { type: "mcq", q: "Why are the Timbuktu manuscripts useful to historians?", options: ["They were written at the time, so they are primary sources", "They are modern copies", "They are maps of Europe", "They are fiction"], answer: 0, hints: ["When were they written?", "Written by people of that time.", "Primary sources."], explain: "The manuscripts were written at the time, so they give first-hand evidence." },
      { type: "order", q: "Put this trade journey in order.", items: ["Gold is mined in Mali", "Traders load camels", "Caravans cross the Sahara", "Gold is swapped for salt"], orderLabel: "First to last", hints: ["Start where the gold comes from.", "Load before travelling.", "The swap happens at the end."], explain: "Mine, load, cross the desert, then trade." }
    ],
    reflect: R("The trade chain", "The primary sources idea", "The example"),
    parent: "Your child learned how Mali and Timbuktu grew rich from trade and became a centre of learning.",
    teacher: "Shows explaining trans-Saharan trade, Mansa Musa's significance and the value of the Timbuktu manuscripts as primary sources (CAPS Grade 7 History).",
    done: "Mali grew rich from gold and salt trade; Timbuktu became a city of scholars." },

  { ...G, id: "ss7-earthquakes", grade: 7, title: "Earthquakes, volcanoes and floods", topic: "Geography: Earthquakes, volcanoes and floods",
    caps: caps(7, "Geography", "Earthquakes, volcanoes and floods: causes, effects and how communities prepare"),
    intention: "Today I am explaining what causes earthquakes and volcanoes, and how people stay safe.", prompt: "What would you do if the ground started shaking?",
    lesson: [
      { h: "Plates that move", say: "The Earth's crust is broken into huge pieces called tectonic plates. They move very slowly. Where plates meet, pressure builds up.", html: chainRow(["Plates move", "Pressure builds", "Sudden release"]) },
      { h: "Earthquakes and volcanoes", say: "An earthquake happens when built-up pressure is suddenly released and the ground shakes. A volcano forms where hot melted rock, called magma, rises to the surface.", html: P("Magma underground → <b>lava</b> when it reaches the surface.") },
      { h: "Being prepared", say: "Communities prepare with strong buildings, warning systems and drills. In a flood, move to high ground and never walk or drive through moving water.", html: P("Prepare → warn → act safely.") }
    ],
    example: { q: "During an earthquake indoors, what should you do?", steps: ["Drop down low.", "Take cover under a strong table.", "Hold on until the shaking stops."] },
    questions: [
      { type: "mcq", q: "What causes most earthquakes?", options: ["Tectonic plates moving and releasing pressure", "Heavy rain", "The Moon getting closer", "Strong wind"], answer: 0, hints: ["Think about the Earth's crust.", "The pieces move.", "Plates releasing pressure."], explain: "Most earthquakes happen when pressure between moving plates is suddenly released." },
      { type: "sort", q: "Match the rock to its name.", items: ["Molten rock underground", "Molten rock at the surface", "A cloud of fine rock fragments"], bins: ["Ash", "Magma", "Lava"], answer: [1, 2, 0], hints: ["The name changes when molten rock reaches the surface."], explain: "Magma reaches the surface as lava. Fine fragments form ash." },
      { type: "mcq", q: "Which is the safest thing to do in a flood?", options: ["Move to high ground", "Walk through the water", "Drive across a flooded bridge", "Swim in the river"], answer: 0, hints: ["Water flows downhill.", "Get above the water.", "High ground."], explain: "Move to high ground and stay out of moving water." },
      { type: "order", q: "Put the earthquake safety steps in order.", items: ["Drop", "Cover", "Hold on"], orderLabel: "First to last", hints: ["Get low first.", "Then protect yourself.", "Then hold on."], explain: "Drop, cover, hold on." }
    ],
    reflect: R("The cause chain", "The safety steps", "The example"),
    parent: "Your child learned what causes earthquakes and volcanoes, and how to stay safe in an earthquake or flood.",
    teacher: "Shows explaining tectonic causes of earthquakes and volcanoes and describing preparedness and safety responses (CAPS Grade 7 Geography).",
    done: "Moving plates cause earthquakes and volcanoes; preparation keeps people safe." },

  // ===================== GRADE 8 =====================
  { ...H, id: "ss8-mineral-revolution", grade: 8, title: "The mineral revolution", topic: "History: The mineral revolution in South Africa",
    caps: caps(8, "History", "The mineral revolution in South Africa: diamonds, gold, migrant labour and how they changed the country"),
    intention: "Today I am explaining causes and effects of the mineral revolution.", prompt: "How can one discovery change a whole country?",
    lesson: [
      { h: "Diamonds and gold", say: "Diamonds were found near Kimberley in the late 1860s, and gold on the Witwatersrand in 1886. Mining towns grew very quickly, and Johannesburg was founded.", html: chainRow(["Diamonds, Kimberley, 1867", "Gold, Witwatersrand, 1886", "Johannesburg grows"]) },
      { h: "Migrant labour", say: "Mines needed many workers. Men came from across southern Africa as migrant labourers. They lived in compounds, were paid low wages and were separated from their families.", html: P("Migrant labour: working far from home for long periods.") },
      { h: "Cause and effect", say: "Historians ask what caused an event and what its effects were. The mineral revolution brought wealth, railways and cities, but also hardship and laws that controlled black workers.", html: P("One cause can have many effects, good and harmful.") }
    ],
    example: { q: "Why did Johannesburg grow so quickly after 1886?", steps: ["Gold was found on the Witwatersrand.", "Thousands of people came to work and trade.", "A town grew into a city in a few years."] },
    questions: [
      { type: "sort", q: "Match the mining centres to minerals.", items: ["Johannesburg", "Witwatersrand", "Kimberley"], bins: ["Diamonds", "Gold"], answer: [1, 1, 0], hints: ["Think of the discovery on the Rand."], explain: "Johannesburg → Gold. Witwatersrand → Gold. Kimberley → Diamonds." },
      { type: "mcq", q: "What was a migrant labourer?", options: ["A worker who travelled far from home to work for long periods", "A mine owner", "A tourist", "A farmer who never left home"], answer: 0, hints: ["Migrant means moving.", "They left their families.", "Working far from home."], explain: "Migrant labourers left home to work far away, often for many months." },
      { type: "sort", q: "Sort these effects of the mineral revolution.", items: ["Railways were built", "Families were separated", "Cities grew", "Workers were paid low wages"], bins: ["Growth", "Hardship"], answer: [0, 1, 0, 1], hints: ["Which ones built the country up?", "Which ones hurt workers?", "Railways and cities were growth."], explain: "Railways and cities show growth; separated families and low wages show hardship." },
      { type: "mcq", q: "Which is a cause, not an effect, of the mineral revolution?", options: ["The discovery of diamonds and gold", "The growth of Johannesburg", "Migrant labour", "New railways"], answer: 0, hints: ["A cause comes first.", "What started everything?", "The discovery."], explain: "The discovery of minerals caused the other changes." }
    ],
    reflect: R("Cause and effect", "The sorting", "The timeline"),
    parent: "Your child learned how the discovery of diamonds and gold changed South Africa, for better and worse.",
    teacher: "Shows identifying causes and effects of the mineral revolution, including migrant labour (CAPS Grade 8 History).",
    done: "Diamonds and gold brought cities and railways, but also migrant labour and hardship." },

  { ...G, id: "ss8-time-zones", grade: 8, title: "Time zones", topic: "Geography: Maps and globes: time zones",
    caps: caps(8, "Geography", "Maps and globes: longitude and time zones, and calculating time differences"),
    intention: "Today I am calculating the time in other parts of the world.", prompt: "Why is it night in some countries while it is day here?",
    lesson: [
      { h: "The Earth turns", say: "The Earth turns once every 24 hours. As it turns, different places face the Sun. So it can't be the same time everywhere.", html: P("360° ÷ 24 hours = 15° of longitude per hour") },
      { h: "Time zones", say: "The world is divided into time zones. Places east of the prime meridian are ahead of Greenwich time. Places west are behind. South Africa is 2 hours ahead of Greenwich.", html: P("South Africa: GMT + 2") },
      { h: "Calculating", say: "To find the time somewhere else, find the difference in hours, then add if the place is further east, or subtract if it is further west.", html: chainRow(["Find the difference", "East: add", "West: subtract"]) }
    ],
    example: { q: "It is 12:00 in South Africa (GMT+2). What time is it in London (GMT+0)?", steps: ["The difference is 2 hours.", "London is west of South Africa.", "Subtract: it is 10:00 in London."] },
    questions: [
      { type: "order", q: "Order these cities from earliest to latest local clock time at noon UTC.", items: ["Accra (UTC+0)", "Harare (UTC+2)", "Nairobi (UTC+3)"], orderLabel: "first to last", hints: ["Add the offset to noon."], explain: "Accra (UTC+0) → Harare (UTC+2) → Nairobi (UTC+3)." },
      { type: "sort", q: "Match each time in UTC to Johannesburg time.", items: ["11:00 UTC", "09:00 UTC", "10:00 UTC"], bins: ["12:00", "13:00", "11:00"], answer: [1, 2, 0], hints: ["Add two hours."], explain: "11:00 UTC → 13:00. 09:00 UTC → 11:00. 10:00 UTC → 12:00." },
      { type: "mcq", q: "It is 09:00 in South Africa (GMT+2). What time is it in Dubai (GMT+4)?", options: ["11:00", "07:00", "09:00", "13:00"], answer: 0, hints: ["The difference is 2 hours.", "Dubai is further east, so add.", "9 + 2."], explain: "Dubai is 2 hours ahead: 09:00 + 2 hours = 11:00." },
      { type: "mcq", q: "Why do places have different times?", options: ["Because the Earth turns, so places face the Sun at different times", "Because clocks are broken", "Because of the seasons", "Because some countries are bigger"], answer: 0, hints: ["Think about day and night.", "The Earth spins.", "Different places face the Sun."], explain: "As the Earth turns, places face the Sun at different times, so their times differ." }
    ],
    reflect: R("East add, west subtract", "The 15° rule", "The example"),
    parent: "Your child learned to calculate time differences between countries. Try working out the time where a relative lives.",
    teacher: "Shows relating longitude to time and calculating time differences across time zones (CAPS Grade 8 Geography: maps and globes).",
    done: "15° is one hour; add going east, subtract going west." },

  // ===================== GRADE 9 =====================
  { ...H, id: "ss9-turning-points", grade: 9, title: "Turning points: 1976", topic: "History: Turning points in South African history: 1976",
    caps: caps(9, "History", "Turning points in South African history: the 1976 Soweto uprising and its significance"),
    intention: "Today I am using sources to explain why 1976 was a turning point.", prompt: "What makes an event a turning point?",
    lesson: [
      { h: "The cause", say: "In 1974 the apartheid government ordered that some school subjects be taught in Afrikaans to black learners. Many learners and teachers did not understand Afrikaans well, and saw it as the language of oppression.", html: P("A policy many learners saw as unfair → protest") },
      { h: "16 June 1976", say: "On 16 June 1976, thousands of learners in Soweto marched peacefully against the policy. Police opened fire. Hector Pieterson, aged 12, was among the children killed. Protests spread across the country.", html: P("16 June is now Youth Day in South Africa.") },
      { h: "A turning point", say: "A turning point changes the direction of history. After 1976, many young people joined the struggle against apartheid, and the world paid more attention to South Africa.", html: SRC("Source: a learner remembers", "<p>“We were singing as we walked. We had placards, not weapons. We only wanted to learn in a language we understood.”</p>") }
    ],
    example: { q: "Why is the source above useful to a historian?", steps: ["It is a first-hand account from a learner.", "It shows how the marchers saw the protest.", "A historian would compare it with other sources."] },
    questions: [
      { type: "mcq", q: "What policy did learners protest against in 1976?", options: ["Being taught some subjects in Afrikaans", "Wearing school uniform", "Shorter holidays", "Learning maths"], answer: 0, hints: ["It was about language.", "Many didn't understand the language well.", "Afrikaans as a teaching language."], explain: "Learners protested against having some subjects taught in Afrikaans." },
      { type: "order", q: "Order South African events from earliest to latest.", items: ["Sharpeville massacre", "Soweto uprising", "First democratic national election"], orderLabel: "first to last", hints: ["Start in 1960."], explain: "The dates are 1960, 1976 and 1994." },
      { type: "mcq", q: "Why do historians call 1976 a turning point?", options: ["It changed the direction of the struggle against apartheid", "Nothing changed afterwards", "It ended apartheid that year", "It was the first school in Soweto"], answer: 0, hints: ["Apartheid didn't end in 1976.", "Many young people joined the struggle.", "The direction changed."], explain: "1976 brought many young people into the struggle and increased world attention." },
      { type: "sort", q: "Sort sources about the 1976 uprising.", items: ["Diary written that day", "Recent history textbook", "Original news photograph"], bins: ["Primary", "Secondary"], answer: [0, 1, 0], hints: ["Was it created at the time?"], explain: "Diary written that day → Primary. Recent history textbook → Secondary. Original news photograph → Primary." }
    ],
    reflect: R("The cause and effect", "Reading the source", "The idea of a turning point"),
    parent: "Your child learned why the 1976 Soweto uprising was a turning point. Talk about what Youth Day means to your family.",
    teacher: "Shows explaining the causes and significance of the 1976 uprising and evaluating a first-hand source (CAPS Grade 9 History: turning points).",
    done: "1976 was a turning point: learners' protest changed the struggle against apartheid." },

  { ...G, id: "ss9-resources", grade: 9, title: "Using resources sustainably", topic: "Geography: Resource use and sustainability",
    caps: caps(9, "Geography", "Resource use and sustainability: renewable and non-renewable resources, and conserving water and energy"),
    intention: "Today I am sorting resources and suggesting ways to use them sustainably.", prompt: "What would happen if a resource ran out?",
    lesson: [
      { h: "Two kinds of resources", say: "Renewable resources can be replaced naturally, like sunlight, wind and water. Non-renewable resources, like coal and oil, took millions of years to form and will run out.", html: chainRow(["Renewable: sun, wind, water", "Non-renewable: coal, oil, gas"]) },
      { h: "South Africa's energy", say: "Most of South Africa's electricity still comes from burning coal. This pollutes the air and adds to climate change. Solar and wind power are growing.", html: P("Sunny, windy country → great potential for solar and wind power.") },
      { h: "Sustainability", say: "Using resources sustainably means meeting our needs today without leaving too little for people in the future. Saving water and energy helps.", html: P("Use less, reuse, recycle, and choose renewable energy.") }
    ],
    example: { q: "Is water a renewable resource?", steps: ["Rain refills rivers and dams.", "So water is renewed by nature.", "But in a dry country like ours, we must still use it carefully."] },
    questions: [
      { type: "sort", q: "Sort these resources.", items: ["Sunlight", "Coal", "Wind", "Oil"], bins: ["Renewable", "Non-renewable"], answer: [0, 1, 0, 1], hints: ["Which ones nature keeps replacing?", "Coal and oil took millions of years.", "Sun and wind keep coming."], explain: "Sunlight and wind are renewable; coal and oil are non-renewable." },
      { type: "sort", q: "Classify energy sources.", items: ["Coal", "Wind", "Sunlight", "Oil"], bins: ["Non-renewable", "Renewable"], answer: [0, 1, 1, 0], hints: ["Which sources replenish quickly?"], explain: "Coal → Non-renewable. Wind → Renewable. Sunlight → Renewable. Oil → Non-renewable." },
      { type: "mcq", q: "What does 'sustainable' mean?", options: ["Meeting our needs without leaving too little for the future", "Using everything up quickly", "Only using expensive things", "Never using any resources"], answer: 0, hints: ["Think about future generations.", "It's about lasting.", "Not leaving too little."], explain: "Sustainable use meets today's needs without harming the future." },
      { type: "mcq", q: "Which action saves water at home?", options: ["Turning off the tap while brushing teeth", "Leaving the hose running", "Bathing three times a day", "Washing a car with a running hose"], answer: 0, hints: ["Which one uses less?", "A running tap wastes water.", "Turn it off."], explain: "Turning off the tap while brushing saves many litres a day." }
    ],
    reflect: R("Sorting the resources", "The sustainability idea", "The example"),
    parent: "Your child learned about renewable and non-renewable resources. Choose one way to save water or electricity at home this week.",
    teacher: "Shows classifying resources and proposing sustainable practices in a South African context (CAPS Grade 9 Geography).",
    done: "Use non-renewable resources carefully and choose renewable ones where we can." }
  );
  // Key words (picture, word, plain meaning) for the "What does this mean?" box.
  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "ss4-transport": w(["🐂", "Ox-wagon", "a cart pulled by oxen"], ["🚂", "Steam train", "an old train with an engine that burns coal to make steam"], ["⏳", "Long ago", "a time far in the past"]),
    "ss4-map-grid": w(["🗺️", "Map", "a drawing of a place from above"], ["🔑", "Key", "a list that explains the symbols on a map"], ["#️⃣", "Grid", "lines that make squares on a map"]),
    "ss5-first-farmers": w(["🌾", "Crop", "a plant people grow for food"], ["🏘️", "Settle", "stay and live in one place"], ["⚒️", "Iron", "a strong metal made by heating rock"]),
    "ss5-sa-features": w(["⛰️", "Plateau", "a high, flat area of land"], ["🧗", "Escarpment", "a long, steep slope at the edge of high land"], ["🏞️", "Physical feature", "a natural part of the land, like a river or mountain"]),
    "ss6-mapungubwe": w(["👑", "Kingdom", "a land ruled by a king or queen"], ["🔍", "Evidence", "things that show us what really happened"], ["🏺", "Archaeologist", "a person who digs up old objects to learn about the past"]),
    "ss6-lat-long": w(["🌐", "Equator", "the line around the middle of the Earth, 0° latitude"], ["↔️", "Latitude", "how far north or south of the equator a place is"], ["↕️", "Longitude", "how far east or west of the prime meridian a place is"]),
    "ss7-mali": w(["🐪", "Caravan", "a group of traders travelling together with camels"], ["📜", "Manuscript", "a book or paper written by hand"], ["🧂", "Salt", "a mineral people need to stay healthy and keep food fresh"]),
    "ss7-earthquakes": w(["🧩", "Tectonic plate", "a huge piece of the Earth's crust that moves slowly"], ["🌋", "Lava", "hot melted rock that comes out of a volcano"], ["🌊", "Flood", "water covering land that is usually dry"]),
    "ss8-mineral-revolution": w(["💎", "Mineral", "a natural material dug from the ground, like gold or diamonds"], ["🧳", "Migrant labourer", "a worker who leaves home for a long time to work far away"], ["➡️", "Effect", "what happens because of something else"]),
    "ss8-time-zones": w(["🕐", "Time zone", "an area of the world that uses the same time"], ["🌍", "Prime meridian", "the line of 0° longitude, through Greenwich in England"], ["➕", "Ahead", "at a later time on the clock"]),
    "ss9-turning-points": w(["↪️", "Turning point", "an event that changes the direction of history"], ["📢", "Protest", "showing in public that you disagree"], ["📄", "Source", "something that gives information about the past"]),
    "ss9-resources": w(["☀️", "Renewable", "can be replaced by nature"], ["⛏️", "Non-renewable", "will run out because nature can't replace it quickly"], ["♻️", "Sustainable", "able to continue for a long time without harming the future"])
  });
}
