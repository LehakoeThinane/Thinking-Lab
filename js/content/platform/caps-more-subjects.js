"use strict";

// ---------- CAPS subjects the shared set didn't have yet, for the new app only. Original content. ----------
// Senior Phase (Grades 7 to 9): Technology and Economic and Management Sciences. FET (Grades 10 to 12): Geography,
// History, Accounting and Business Studies. One lesson per subject per grade, on a topic from that grade's CAPS content.
// Shared CAPS-aligned lessons (no curriculum tag). Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const TECH = { subject: "Technology", domain: "Inquiry and Systems Thinking", category: "Problem Solving" };
  const EMS = { subject: "Economic and Management Sciences", domain: "Logical and Analytical Thinking", category: "Planning and Organisation" };
  const GEO = { subject: "Geography", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration" };
  const HIS = { subject: "History", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration" };
  const ACC = { subject: "Accounting", domain: "Logical and Analytical Thinking", category: "Problem Solving" };
  const BUS = { subject: "Business Studies", domain: "Inquiry and Systems Thinking", category: "Planning and Organisation" };
  const caps = (grade, subject, focus) => `CAPS Grade ${grade} ${subject}: ${focus}`;
  const SRC = (title, body) => `<div class="passage-text"><p><b>${title}</b> <span class="muted">(a 2to.iQ text)</span></p>${body}</div>`;

  PLATFORM_UNITS.push(
  // ===================== TECHNOLOGY =====================
  { ...TECH, id: "tech7-structures", grade: 7, title: "Strong structures", topic: "Structures: frame and shell structures",
    caps: caps(7, "Technology", "Structures: frame, shell and solid structures, and strengthening with triangulation"),
    intention: "Today I am explaining how structures are made strong and stable.", prompt: "Why do electricity pylons have so many triangles?",
    lesson: [
      { h: "Three kinds of structure", say: "A frame structure has a skeleton of parts, like a pylon. A shell structure has a hard outer skin, like an egg or a cooldrink can. A solid structure is solid all through, like a brick wall.", html: chainRow(["Frame: pylon", "Shell: egg", "Solid: dam wall"]) },
      { h: "Triangulation", say: "A square frame can be pushed out of shape. Adding a diagonal makes two triangles, and triangles don't change shape. This is called triangulation.", html: P("□ wobbles → ⊠ is rigid") },
      { h: "Stability", say: "A structure is stable if it doesn't fall over. A wide base and a low centre of gravity make it more stable.", html: P("Wide base + low centre of gravity = stable") }
    ],
    example: { q: "Why does a pylon use triangles?", steps: ["A pylon is a frame structure.", "Triangles can't be pushed out of shape.", "So the pylon stays rigid in strong wind."] },
    questions: [
      { type: "sort", q: "Sort these structures.", items: ["Electricity pylon", "Egg", "Bicycle frame", "Cooldrink can"], bins: ["Frame", "Shell"], answer: [0, 1, 0, 1], hints: ["Frames are skeletons of parts.", "Shells have a hard outer skin.", "The egg and can are shells."], explain: "Pylons and bicycle frames are frames; eggs and cans are shells." },
      { type: "order", q: "Order the changes when a square frame gains a diagonal brace.", items: ["Start with a square frame", "Join two opposite corners", "Count the two triangles formed"], orderLabel: "first to last", hints: ["A diagonal crosses the frame."], explain: "The brace makes two triangles that resist a change of shape." },
      { type: "mcq", q: "Which makes a structure more stable?", options: ["A wide base", "A narrow base", "A high centre of gravity", "Fewer supports"], answer: 0, hints: ["Think of a cone standing on its base.", "Wide bases resist tipping.", "A wide base."], explain: "A wide base and low centre of gravity make a structure more stable." }
    ],
    reflect: R("The three kinds", "Triangulation", "The pylon example"),
    parent: "Your child learned how structures are made strong. Spot triangles in bridges, roofs and pylons.",
    teacher: "Shows classifying frame and shell structures and explaining triangulation and stability (CAPS Grade 7 Technology: structures).",
    done: "Triangles make frames rigid; a wide, low base makes structures stable." },

  { ...TECH, id: "tech8-levers", grade: 8, title: "Levers", topic: "Mechanical systems: levers",
    caps: caps(8, "Technology", "Mechanical systems and control: levers (first, second and third class) and mechanical advantage"),
    intention: "Today I am identifying the three classes of lever.", prompt: "How can a small push lift something heavy?",
    lesson: [
      { h: "Parts of a lever", say: "A lever is a rigid bar that turns on a pivot called the fulcrum. The effort is the force you apply; the load is what you move.", html: chainRow(["Effort", "Fulcrum", "Load"]) },
      { h: "Three classes", say: "First class: the fulcrum is in the middle, like a see-saw. Second class: the load is in the middle, like a wheelbarrow. Third class: the effort is in the middle, like tweezers.", html: P("Middle part: <b>F</b>ulcrum = 1st · <b>L</b>oad = 2nd · <b>E</b>ffort = 3rd (FLE: 1, 2, 3)") },
      { h: "Mechanical advantage", say: "Mechanical advantage is load divided by effort. A value bigger than 1 means the lever makes the job easier.", html: P("MA = load ÷ effort") }
    ],
    example: { q: "A wheelbarrow lifts 600 N with an effort of 200 N. Find the mechanical advantage.", steps: ["MA = load ÷ effort.", "600 ÷ 200.", "MA = 3."] },
    questions: [
      { type: "sort", q: "Group levers by the middle part.", items: ["Scissors", "Wheelbarrow", "Seesaw"], bins: ["Pivot", "Load"], answer: [0, 1, 0], hints: ["Look for the point that turns."], explain: "Scissors → Pivot. Wheelbarrow → Load. Seesaw → Pivot." },
      { type: "sort", q: "Match the parts of a loaded wheelbarrow.", items: ["Wheel axle", "Cargo", "Lift at handles"], bins: ["Pivot", "Load", "Effort"], answer: [0, 1, 2], hints: ["Identify what is being moved."], explain: "Wheel axle → Pivot. Cargo → Load. Lift at handles → Effort." },
      { type: "num", q: "A crowbar lifts a 900 N rock with 300 N of effort. What is the mechanical advantage?", answer: "3", options: ["3", "1200", "600", "0.3"], hints: ["MA = load ÷ effort.", "900 ÷ 300.", "3."], explain: "900 ÷ 300 = 3." }
    ],
    reflect: R("FLE: 1, 2, 3", "Mechanical advantage", "The wheelbarrow example"),
    parent: "Your child learned the three classes of lever. Find a see-saw, a wheelbarrow and tweezers at home or in the park.",
    teacher: "Shows identifying lever classes and calculating mechanical advantage (CAPS Grade 8 Technology: mechanical systems).",
    done: "Look at what's in the middle to name the lever; MA = load ÷ effort." },

  { ...TECH, id: "tech9-logic-gates", grade: 9, title: "Logic gates", topic: "Electrical systems and control: logic gates",
    caps: caps(9, "Technology", "Electrical systems and control: switches and logic gates (AND, OR, NOT) with truth tables"),
    intention: "Today I am using AND, OR and NOT gates to control a circuit.", prompt: "How does a car know to beep when a door is open and the key is in?",
    lesson: [
      { h: "On and off", say: "In control systems, 1 means on and 0 means off. A logic gate takes inputs and gives an output.", html: P("1 = on · 0 = off") },
      { h: "AND and OR", say: "An AND gate gives 1 only if both inputs are 1, like two switches in series. An OR gate gives 1 if either input is 1, like two switches in parallel.", html: chainRow(["AND: both", "OR: either", "NOT: the opposite"]) },
      { h: "Truth tables", say: "A truth table lists every combination of inputs and the output.", html: P("AND: 0,0→0 · 0,1→0 · 1,0→0 · 1,1→1") }
    ],
    example: { q: "A bank vault opens only if two managers turn their keys. Which gate?", steps: ["Both keys are needed.", "Both inputs must be 1.", "An AND gate."] },
    questions: [
      { type: "sort", q: "Match AND inputs to output.", items: ["0 and 1", "1 and 1", "1 and 0"], bins: ["1", "0"], answer: [1, 0, 1], hints: ["Both inputs must be on."], explain: "0 and 1 → 0. 1 and 1 → 1. 1 and 0 → 0." },
      { type: "sort", q: "Match OR inputs to output.", items: ["0 and 1", "1 and 0", "0 and 0"], bins: ["0", "1"], answer: [1, 1, 0], hints: ["One on input is enough."], explain: "0 and 1 → 1. 1 and 0 → 1. 0 and 0 → 0." },
      { type: "mcq", q: "What does a NOT gate do?", options: ["Gives the opposite of its input", "Needs two inputs", "Always gives 1", "Always gives 0"], answer: 0, hints: ["It has one input.", "It flips it.", "The opposite."], explain: "A NOT gate inverts its input: 1 becomes 0, and 0 becomes 1." },
      { type: "mcq", q: "Two switches in series behave like which gate?", options: ["AND", "OR", "NOT"], answer: 0, fixed: true, hints: ["In series, current must pass both.", "Both must be closed.", "AND."], explain: "Switches in series both have to be closed, like an AND gate." }
    ],
    reflect: R("AND, OR, NOT", "Truth tables", "The vault example"),
    parent: "Your child learned how logic gates make decisions in electronic systems.",
    teacher: "Shows describing AND, OR and NOT gates, completing truth tables and matching gates to real systems (CAPS Grade 9 Technology).",
    done: "AND needs both, OR needs either, NOT flips it." },

  // ===================== EMS =====================
  { ...EMS, id: "ems7-needs-wants", grade: 7, title: "Needs, wants and the economy", topic: "The economy: needs and wants, goods and services",
    caps: caps(7, "Economic and Management Sciences", "The economy: needs and wants, goods and services, and scarcity"),
    intention: "Today I am telling needs from wants and explaining why we must choose.", prompt: "If you had R100, what would you buy first?",
    lesson: [
      { h: "Needs and wants", say: "Needs are things we must have to survive, like food, water, shelter and clothing. Wants are things we would like but can live without.", html: chainRow(["Needs: food, water, shelter", "Wants: games, takeaways"]) },
      { h: "Goods and services", say: "Goods are things you can touch, like bread. Services are things people do for you, like a haircut or a taxi ride.", html: P("Goods: bread, shoes · Services: haircut, taxi ride") },
      { h: "Scarcity and choice", say: "Our money and resources are limited, but our wants are unlimited. This is scarcity, so we must choose what matters most.", html: P("Limited resources + unlimited wants = scarcity → choices") }
    ],
    example: { q: "Lindiwe has R50. She needs bread and wants sweets. What should she buy first?", steps: ["Bread is a need; sweets are a want.", "Needs come first.", "She buys bread, then sweets if money is left."] },
    questions: [
      { type: "sort", q: "Sort these.", items: ["Clean water", "A new phone game", "A warm jacket in winter", "Concert tickets"], bins: ["Need", "Want"], answer: [0, 1, 0, 1], hints: ["Which can you not live without?", "Water and warmth are essential.", "Games and concerts are wants."], explain: "Water and a warm jacket are needs; a phone game and tickets are wants." },
      { type: "sort", q: "Goods or services?", items: ["A loaf of bread", "A haircut", "School shoes", "A taxi ride"], bins: ["Goods", "Services"], answer: [0, 1, 0, 1], hints: ["Can you touch it?", "Bread and shoes are things.", "Haircuts and rides are done for you."], explain: "Bread and shoes are goods; haircuts and taxi rides are services." },
      { type: "mcq", q: "What is scarcity?", options: ["Limited resources but unlimited wants", "Having too much money", "When shops are closed", "When prices fall"], answer: 0, hints: ["Think about limits.", "We can't have everything.", "Limited resources."], explain: "Scarcity means resources are limited while wants are unlimited." }
    ],
    reflect: R("Needs vs wants", "Goods vs services", "The example"),
    parent: "Your child learned about needs, wants and scarcity. Plan a small shopping list together, needs first.",
    teacher: "Shows distinguishing needs from wants and goods from services, and explaining scarcity and choice (CAPS Grade 7 EMS: the economy).",
    done: "Needs before wants; scarcity means we must choose." },

  { ...EMS, id: "ems8-budget", grade: 8, title: "Making a budget", topic: "Financial literacy: income, expenditure and budgets",
    caps: caps(8, "Economic and Management Sciences", "Financial literacy: income and expenditure, and drawing up a personal budget"),
    intention: "Today I am drawing up a budget and checking it balances.", prompt: "Why do some people run out of money before month-end?",
    lesson: [
      { h: "Income and expenditure", say: "Income is money coming in, like pocket money or a wage. Expenditure is money going out, on things like food, transport and airtime.", html: chainRow(["Income: in", "Expenditure: out"]) },
      { h: "A budget", say: "A budget is a plan for your money. List expected income, then planned expenses. Fixed expenses stay the same each month; variable expenses change.", html: P("Fixed: rent, school fees · Variable: food, airtime") },
      { h: "Surplus or deficit", say: "Income minus expenditure gives a surplus if positive and a deficit if negative. A surplus can be saved.", html: P("Income − expenditure = surplus (+) or deficit (−)") }
    ],
    example: { q: "Pocket money R300; transport R120, airtime R80, snacks R60. Surplus or deficit?", steps: ["Expenses: 120 + 80 + 60 = R260.", "300 − 260 = R40.", "A surplus of R40, which can be saved."] },
    questions: [
      { type: "sort", q: "Match each budget to its balance.", items: ["R500 in, R350 out", "R400 in, R550 out", "R300 in, R150 out"], bins: ["Surplus", "Deficit"], answer: [0, 1, 0], hints: ["Subtract spending from income."], explain: "R500 in, R350 out → Surplus. R400 in, R550 out → Deficit. R300 in, R150 out → Surplus." },
      { type: "sort", q: "Fixed or variable expense?", items: ["Monthly rent", "Groceries", "School fees", "Airtime"], bins: ["Fixed", "Variable"], answer: [0, 1, 0, 1], hints: ["Which stay the same every month?", "Rent and fees are set.", "Food and airtime change."], explain: "Rent and school fees are fixed; groceries and airtime vary." },
      { type: "mcq", q: "Expenses are bigger than income. This is called a…", options: ["deficit", "surplus", "profit", "saving"], answer: 0, hints: ["You spend more than you earn.", "It is negative.", "Deficit."], explain: "Spending more than you earn is a deficit." }
    ],
    reflect: R("Income vs expenditure", "Fixed vs variable", "The example"),
    parent: "Your child drew up a budget. Let them plan the spending for a small family outing.",
    teacher: "Shows compiling a personal budget, classifying expenses and calculating surplus or deficit (CAPS Grade 8 EMS: financial literacy).",
    done: "Plan income and expenses; aim for a surplus to save." },

  { ...EMS, id: "ems9-ownership", grade: 9, title: "Forms of business ownership", topic: "Entrepreneurship: forms of ownership",
    caps: caps(9, "Economic and Management Sciences", "Entrepreneurship: forms of ownership (sole trader, partnership, private company) and their features"),
    intention: "Today I am comparing ways to own a business.", prompt: "Would you rather start a business alone or with friends?",
    lesson: [
      { h: "Sole trader", say: "A sole trader is owned by one person, who keeps all the profit but also carries all the risk. Their personal belongings can be used to pay business debts.", html: P("One owner · all profit · unlimited liability") },
      { h: "Partnership", say: "A partnership has two or more owners who share the work, the money and the risk. A written agreement helps avoid conflict.", html: P("Shared skills and money · shared risk") },
      { h: "Private company", say: "A private company, with Pty Ltd in its name, is a separate legal person. Owners have limited liability: they can only lose what they invested.", html: P("Pty Ltd · limited liability") }
    ],
    example: { q: "Thandi bakes cakes alone from home. Which form of ownership?", steps: ["One owner.", "She runs it herself.", "A sole trader."] },
    questions: [
      { type: "sort", q: "Match the business to its owners.", items: ["Partnership", "Sole trader", "Company"], bins: ["One individual", "Partners", "Shareholders"], answer: [1, 0, 2], hints: ["Think of who holds ownership."], explain: "Partnership → Partners. Sole trader → One individual. Company → Shareholders." },
      { type: "sort", q: "Group the ownership features.", items: ["One person takes all profits", "One sole proprietor", "Shared partnership profits"], bins: ["Sole trader", "Partnership"], answer: [0, 0, 1], hints: ["Are there partners?"], explain: "One person takes all profits → Sole trader. One sole proprietor → Sole trader. Shared partnership profits → Partnership." },
      { type: "mcq", q: "Three friends start a car wash together and share profits. What is it?", options: ["A partnership", "A sole trader", "A public company", "A franchise"], answer: 0, hints: ["Several owners.", "They share.", "A partnership."], explain: "Two or more owners sharing a business form a partnership." }
    ],
    reflect: R("Comparing the three", "Liability", "The example"),
    parent: "Your child compared ways of owning a business. Talk about a local business and which form it might be.",
    teacher: "Shows comparing sole traders, partnerships and private companies, including liability (CAPS Grade 9 EMS: entrepreneurship).",
    done: "Sole trader: one owner, all risk. Partnership: shared. Pty Ltd: limited liability." },

  // ===================== GEOGRAPHY =====================
  { ...GEO, id: "geo10-population", grade: 10, title: "Population pyramids", topic: "Population: structure and population pyramids",
    caps: caps(10, "Geography", "Population: population structure and interpreting population pyramids"),
    intention: "Today I am reading population pyramids to describe a country's population.", prompt: "What could a country's age mix tell us about its future?",
    lesson: [
      { h: "What a pyramid shows", say: "A population pyramid is a bar graph of age groups. Males are on one side, females on the other, and the youngest are at the bottom.", html: P("Age groups up the middle · males left · females right") },
      { h: "Two shapes", say: "A wide base and narrow top shows many children and a short life expectancy: a developing country. Straighter sides show low birth rates and longer lives: a developed country.", html: chainRow(["Wide base: young, growing", "Straight sides: older, stable"]) },
      { h: "Dependency", say: "Children under 15 and adults over 64 depend on the economically active group, aged 15 to 64.", html: P("Dependants: 0–14 and 65+") }
    ],
    example: { q: "A pyramid has a very wide base. What does it suggest?", steps: ["Many young children.", "A high birth rate.", "The population is growing and needs schools and clinics."] },
    questions: [
      { type: "sort", q: "Match population pyramid features.", items: ["Narrow top", "Bulging middle", "Wide base"], bins: ["Many children", "Few older adults", "Large working-age group"], answer: [1, 2, 0], hints: ["A wider bar represents more people."], explain: "Narrow top → Few older adults. Bulging middle → Large working-age group. Wide base → Many children." },
      { type: "order", q: "Order life stages by conventional demographic age bands.", items: ["0–14", "15–64", "65 and above"], orderLabel: "first to last", hints: ["Start with the youngest band."], explain: "0–14 → 15–64 → 65 and above." },
      { type: "mcq", q: "A country with straight-sided pyramid is likely to need more…", options: ["care for older people", "primary schools", "maternity clinics", "baby food"], answer: 0, hints: ["Straight sides mean people live longer.", "More older people.", "Elderly care."], explain: "Straight sides show an ageing population that needs more care for older people." }
    ],
    reflect: R("Reading the shape", "Dependants", "The example"),
    parent: "Your child learned to read population pyramids. Look up South Africa's pyramid online together.",
    teacher: "Shows interpreting population pyramids and linking structure to development and planning needs (CAPS Grade 10 Geography: population).",
    done: "Wide base: young and growing. Straight sides: older and stable." },

  { ...GEO, id: "geo11-development", grade: 11, title: "Measuring development", topic: "Development geography: indicators",
    caps: caps(11, "Geography", "Development geography: concepts and indicators of development (economic and social, including the HDI)"),
    intention: "Today I am using indicators to compare how developed places are.", prompt: "Is a country with rich people always a well-developed country?",
    lesson: [
      { h: "What development means", say: "Development means improving people's quality of life: income, health, education and freedom, not only wealth.", html: chainRow(["Income", "Health", "Education", "Freedom"]) },
      { h: "Indicators", say: "Economic indicators include GDP per person. Social indicators include life expectancy, literacy and access to clean water.", html: P("GDP per capita · life expectancy · literacy rate") },
      { h: "The HDI", say: "The Human Development Index combines income, life expectancy and education into one number between 0 and 1. Closer to 1 means more developed.", html: P("HDI: 0 (low) to 1 (very high)") }
    ],
    example: { q: "Country A: GDP per capita high, life expectancy 52. Country B: GDP medium, life expectancy 75. Which is more developed?", steps: ["Wealth alone isn't development.", "B's people live much longer.", "B may be more developed in human terms; the HDI would show this."] },
    questions: [
      { type: "sort", q: "Economic or social indicator?", items: ["GDP per capita", "Life expectancy", "Average income", "Literacy rate"], bins: ["Economic", "Social"], answer: [0, 1, 0, 1], hints: ["Economic indicators are about money.", "Social ones are about people's lives.", "Life expectancy and literacy are social."], explain: "GDP and income are economic; life expectancy and literacy are social." },
      { type: "sort", q: "Match HDI indicators to dimensions.", items: ["Years of schooling", "GNI per person", "Life expectancy"], bins: ["Health", "Education", "Living standard"], answer: [1, 2, 0], hints: ["Separate longevity, learning and income."], explain: "Years of schooling → Education. GNI per person → Living standard. Life expectancy → Health." },
      { type: "mcq", q: "Why is GDP per capita alone not enough to measure development?", options: ["It hides inequality and ignores health and education", "It is too hard to calculate", "It is always zero", "It only counts children"], answer: 0, hints: ["An average can hide big gaps.", "It's only about money.", "Health and education matter."], explain: "GDP per capita is an average of money only; it hides inequality and ignores health and education." }
    ],
    reflect: R("Economic vs social", "The HDI", "The example"),
    parent: "Your child learned how development is measured. Discuss what makes life good in your community.",
    teacher: "Shows distinguishing economic and social indicators and evaluating composite indices such as the HDI (CAPS Grade 11 Geography: development).",
    done: "Development is about quality of life; use several indicators, like the HDI." },

  { ...GEO, id: "geo12-cyclones", grade: 12, title: "Tropical cyclones", topic: "Climate and weather: tropical cyclones",
    caps: caps(12, "Geography", "Climate and weather: tropical cyclones (conditions, development, impacts and management)"),
    intention: "Today I am explaining how tropical cyclones form and how to manage their impact.", prompt: "Why do cyclones hit Mozambique but not Cape Town?",
    lesson: [
      { h: "Conditions", say: "Tropical cyclones form over warm oceans of at least 26.5 degrees Celsius, between about 5 and 25 degrees from the equator, where air is moist and winds don't vary much with height.", html: chainRow(["Warm ocean ≥ 26.5 °C", "5°–25° latitude", "Moist air", "Low wind shear"]) },
      { h: "Structure", say: "A cyclone has a calm eye surrounded by the eye wall, with the strongest winds and heaviest rain. In the Southern Hemisphere, winds spiral clockwise.", html: P("Eye (calm) · eye wall (most violent) · spiral rain bands") },
      { h: "Impacts and management", say: "Cyclones bring storm surges, floods and wind damage. Early warnings, evacuation plans and strong buildings reduce harm.", html: P("Example: Cyclone Idai, 2019, devastated Beira in Mozambique.") }
    ],
    example: { q: "Why do cyclones weaken over land?", steps: ["Their energy comes from warm, moist ocean air.", "Over land that supply is cut off.", "Friction with the land also slows the winds."] },
    questions: [
      { type: "sort", q: "Group tropical cyclone conditions.", items: ["Warm ocean", "Strong vertical wind shear", "Dry air entering the storm"], bins: ["Favourable", "Disruptive"], answer: [0, 1, 1], hints: ["Consider the warm moist air supply."], explain: "Warm ocean → Favourable. Strong vertical wind shear → Disruptive. Dry air entering the storm → Disruptive." },
      { type: "sort", q: "Match cyclone circulation to hemisphere.", items: ["North Atlantic", "East of Madagascar", "Near Mozambique"], bins: ["Clockwise", "Anticlockwise"], answer: [1, 0, 0], hints: ["Identify which side of the equator each lies."], explain: "North Atlantic → Anticlockwise. East of Madagascar → Clockwise. Near Mozambique → Clockwise." },
      { type: "mcq", q: "Which part of a cyclone is calm?", options: ["The eye", "The eye wall", "The rain bands", "The edges"], answer: 0, hints: ["It is in the centre.", "Air sinks there.", "The eye."], explain: "The eye at the centre is calm, with sinking air." },
      { type: "mcq", q: "Which action best reduces loss of life?", options: ["Early warning and evacuation", "Building on the beach", "Ignoring forecasts", "Cutting down mangroves"], answer: 0, hints: ["People need time to move.", "Warnings save lives.", "Early warning."], explain: "Early warning systems and evacuation save lives." }
    ],
    reflect: R("The conditions", "The structure", "The Idai example"),
    parent: "Your child learned how tropical cyclones form and how communities prepare.",
    teacher: "Shows explaining conditions for and structure of tropical cyclones, impacts and management strategies (CAPS Grade 12 Geography: climate and weather).",
    done: "Warm oceans feed cyclones; warnings and planning reduce harm." },

  // ===================== HISTORY =====================
  { ...HIS, id: "his10-sa-war", grade: 10, title: "The South African War", topic: "The South African War and Union",
    caps: caps(10, "History", "The South African War (1899–1902) and Union: causes, the experience of black South Africans and women, and Union in 1910"),
    intention: "Today I am explaining causes of the South African War and who it affected.", prompt: "Who suffers most in a war?",
    lesson: [
      { h: "Causes", say: "The war was fought between Britain and the two Boer republics, the Transvaal and the Orange Free State. Gold on the Witwatersrand, British imperial ambitions and the rights of foreign miners, the uitlanders, were key causes.", html: chainRow(["Gold", "British imperialism", "Uitlander rights"]) },
      { h: "Not a 'white man's war'", say: "Black South Africans fought, scouted and worked on both sides. Over 100 000 were held in concentration camps, where many died, alongside Boer women and children.", html: P("Concentration camps: Boer and black civilians suffered greatly.") },
      { h: "Union, 1910", say: "After the war, the Union of South Africa was formed in 1910. Most black South Africans were denied the vote, which led to the founding of the SANNC, later the ANC, in 1912.", html: P("1910 Union → 1912 SANNC") }
    ],
    example: { q: "Why do historians reject the idea that it was a 'white man's war'?", steps: ["Black South Africans fought and worked in the war.", "Many were held in camps and died.", "So the war deeply affected black South Africans too."] },
    questions: [
      { type: "order", q: "Order the events.", items: ["Witwatersrand gold discovery", "South African War begins", "Treaty of Vereeniging"], orderLabel: "first to last", hints: ["Start in 1886."], explain: "The events occurred in 1886, 1899 and 1902." },
      { type: "mcq", q: "Who were held in concentration camps?", options: ["Boer and black civilians", "Only British soldiers", "Only Boer soldiers", "No one"], answer: 0, hints: ["Civilians, not soldiers.", "Both Boer and black families.", "Boer and black civilians."], explain: "Both Boer and black civilians were held in camps, and many died." },
      { type: "order", q: "Put these events in order.", items: ["Gold discovered on the Witwatersrand", "The South African War begins", "Union of South Africa", "SANNC founded"], orderLabel: "first to last", hints: ["Gold came first (1886).", "War 1899, Union 1910.", "SANNC 1912."], explain: "1886, 1899, 1910, 1912." }
    ],
    reflect: R("The causes", "Whose war?", "The timeline"),
    parent: "Your child learned about the South African War and the formation of the Union.",
    teacher: "Shows explaining causes of the war, its impact on black South Africans and women, and the link to Union and the SANNC (CAPS Grade 10 History).",
    done: "Gold and empire caused the war; it affected all South Africans; Union excluded most." },

  { ...HIS, id: "his11-russia", grade: 11, title: "The Russian Revolution", topic: "Communism in Russia: the 1917 revolutions",
    caps: caps(11, "History", "Communism in Russia, 1900–1940: the 1917 revolutions and the rise of the Bolsheviks"),
    intention: "Today I am explaining why revolution broke out in Russia in 1917.", prompt: "What makes people overthrow a government?",
    lesson: [
      { h: "Long-term causes", say: "Before 1917, Russia was ruled by Tsar Nicholas the Second, with almost total power. Most people were poor peasants and factory workers with few rights.", html: P("Autocracy + poverty + no political voice") },
      { h: "Short-term causes", say: "The First World War brought huge losses, food shortages and inflation. In February 1917, protests in Petrograd forced the Tsar to give up the throne.", html: chainRow(["War losses", "Food shortages", "February Revolution"]) },
      { h: "The Bolsheviks", say: "In October 1917, Lenin's Bolsheviks seized power, promising 'Peace, Land and Bread'. Russia became the first communist state.", html: P("“Peace, Land and Bread”") }
    ],
    example: { q: "Why was 'Peace, Land and Bread' a powerful slogan?", steps: ["Peace: soldiers and families wanted the war to end.", "Land: peasants wanted their own land.", "Bread: cities were starving."] },
    questions: [
      { type: "sort", q: "Long-term or short-term cause?", items: ["Centuries of autocratic rule", "Losses in the First World War", "Peasant poverty", "Food shortages in 1917"], bins: ["Long-term", "Short-term"], answer: [0, 1, 0, 1], hints: ["Long-term causes built up over years.", "Short-term ones triggered the revolution.", "The war and 1917 shortages are short-term."], explain: "Autocracy and poverty are long-term; war losses and 1917 shortages are short-term." },
      { type: "order", q: "Order the events.", items: ["Tsar abdicates", "Bolsheviks take power", "Russian Civil War ends"], orderLabel: "first to last", hints: ["Start with the fall of the monarchy."], explain: "Tsar abdicates → Bolsheviks take power → Russian Civil War ends." },
      { type: "mcq", q: "What happened in February 1917?", options: ["The Tsar gave up the throne", "The Bolsheviks seized power", "The war ended", "Stalin became leader"], answer: 0, hints: ["The first revolution of 1917.", "Protests in Petrograd.", "The Tsar abdicated."], explain: "The February Revolution forced the Tsar to abdicate." }
    ],
    reflect: R("Long- and short-term causes", "The slogan", "Key people"),
    parent: "Your child learned why revolution broke out in Russia in 1917.",
    teacher: "Shows distinguishing long- and short-term causes of the 1917 revolutions and explaining Bolshevik support (CAPS Grade 11 History: communism in Russia).",
    done: "Autocracy and poverty built up; war and hunger triggered revolution." },

  { ...HIS, id: "his12-trc", grade: 12, title: "The Truth and Reconciliation Commission", topic: "The coming of democracy: the TRC",
    caps: caps(12, "History", "Remembering the past: the Truth and Reconciliation Commission (TRC), its aims, debates and legacy"),
    intention: "Today I am evaluating the aims and achievements of the TRC.", prompt: "Can a country heal without punishing everyone who did wrong?",
    lesson: [
      { h: "Why the TRC?", say: "The TRC was set up in 1995, chaired by Archbishop Desmond Tutu, to investigate gross human rights violations from 1960 to 1994, and to help the country move forward.", html: P("Truth · amnesty · reparation · reconciliation") },
      { h: "How it worked", say: "Victims told their stories in public hearings. Perpetrators could apply for amnesty if they made full disclosure and their acts were politically motivated.", html: chainRow(["Human rights hearings", "Amnesty hearings", "Reparations"]) },
      { h: "Debates", say: "Supporters say it uncovered truth peacefully and helped avoid civil war. Critics say many perpetrators were never prosecuted, and reparations to victims were small and slow.", html: SRC("Source: a victim's relative", "<p>“I came to hear the truth. Now I know what happened to my son. But knowing is not the same as justice.”</p>") }
    ],
    example: { q: "What does the source suggest about the TRC?", steps: ["The speaker valued learning the truth.", "But felt justice was not done.", "It shows both a strength and a criticism of the TRC."] },
    questions: [
      { type: "sort", q: "Match roles at a truth commission hearing.", items: ["Interpreter", "Witness", "Chairperson"], bins: ["Leads proceedings", "Gives testimony", "Translates speech"], answer: [2, 1, 0], hints: ["Who communicates across languages?"], explain: "Interpreter → Translates speech. Witness → Gives testimony. Chairperson → Leads proceedings." },
      { type: "mcq", q: "What did perpetrators need to do to get amnesty?", options: ["Fully disclose politically motivated acts", "Pay a fine", "Leave the country", "Apologise on TV only"], answer: 0, hints: ["Truth was the price.", "Full disclosure.", "Political motive."], explain: "Amnesty required full disclosure of politically motivated acts." },
      { type: "sort", q: "Strength or criticism of the TRC?", items: ["Uncovered the truth about many crimes", "Few perpetrators were prosecuted", "Allowed victims to be heard", "Reparations were small and slow"], bins: ["Strength", "Criticism"], answer: [0, 1, 0, 1], hints: ["Which ones helped victims and truth?", "Which ones left people unhappy?", "Truth and being heard are strengths."], explain: "Uncovering truth and hearing victims are strengths; few prosecutions and slow reparations are criticisms." }
    ],
    reflect: R("Aims and process", "Weighing both sides", "The source"),
    parent: "Your child evaluated the Truth and Reconciliation Commission. Ask what they think justice means.",
    teacher: "Shows explaining the TRC's aims and processes and evaluating its legacy using a source (CAPS Grade 12 History).",
    done: "The TRC chose truth and amnesty to build peace, but debates about justice remain." },

  // ===================== ACCOUNTING =====================
  { ...ACC, id: "acc10-equation", grade: 10, title: "The accounting equation", topic: "Accounting concepts: the accounting equation",
    caps: caps(10, "Accounting", "Accounting concepts: the accounting equation (assets = owner's equity + liabilities) and the effect of transactions"),
    intention: "Today I am showing how transactions affect the accounting equation.", prompt: "If a business borrows money, is it richer?",
    lesson: [
      { h: "The equation", say: "Assets are what a business owns. Owner's equity is what the owner has put in plus profits. Liabilities are what the business owes. Assets always equal owner's equity plus liabilities.", html: P("A = OE + L") },
      { h: "Every transaction balances", say: "Each transaction changes at least two items, so the equation still balances.", html: P("Borrow R10 000: assets (bank) +10 000 · liabilities (loan) +10 000") },
      { h: "Income and expenses", say: "Income increases owner's equity. Expenses decrease it.", html: chainRow(["Income ↑ OE", "Expenses ↓ OE"]) }
    ],
    example: { q: "The business pays R2 000 rent in cash. Show the effect.", steps: ["Assets (bank) decrease by R2 000.", "Rent is an expense, so owner's equity decreases by R2 000.", "Both sides fall by R2 000: it balances."] },
    questions: [
      { type: "sort", q: "Match assets less liabilities to equity.", items: ["60 000 less 20 000", "70 000 less 20 000", "80 000 less 30 000"], bins: ["50 000", "40 000"], answer: [1, 0, 0], hints: ["Subtract what is owed."], explain: "60 000 less 20 000 → 40 000. 70 000 less 20 000 → 50 000. 80 000 less 30 000 → 50 000." },
      { type: "sort", q: "Classify accounts.", items: ["Cash", "Equipment", "Bank loan payable"], bins: ["Asset", "Liability"], answer: [0, 0, 1], hints: ["Separate resources from debts."], explain: "Cash → Asset. Equipment → Asset. Bank loan payable → Liability." },
      { type: "mcq", q: "Which is a liability?", options: ["A bank loan", "Equipment", "Cash in the bank", "Stock for sale"], answer: 0, hints: ["Something owed.", "It must be paid back.", "A loan."], explain: "A loan is owed, so it is a liability." }
    ],
    reflect: R("A = OE + L", "Two effects per transaction", "The rent example"),
    parent: "Your child learned the accounting equation. Ask them what happens when a business borrows money.",
    teacher: "Shows applying A = OE + L and analysing the effect of transactions (CAPS Grade 10 Accounting).",
    done: "Assets = owner's equity + liabilities, and every transaction keeps it balanced." },

  { ...ACC, id: "acc11-bank-rec", grade: 11, title: "Bank reconciliation", topic: "Reconciliations: bank reconciliation",
    caps: caps(11, "Accounting", "Reconciliations: comparing the bank statement with the cash journals and preparing a bank reconciliation statement"),
    intention: "Today I am finding why the bank statement and the business's books don't match.", prompt: "Why might your bank balance differ from what you wrote down?",
    lesson: [
      { h: "Why they differ", say: "The business's records and the bank's records are kept separately. Timing differences and errors mean the balances often differ.", html: chainRow(["Cash journals", "Compare", "Bank statement"]) },
      { h: "Common differences", say: "Outstanding deposits are recorded by the business but not yet by the bank. Outstanding cheques have been issued but not yet paid by the bank. Bank charges and interest appear only on the statement until recorded.", html: P("Outstanding deposits · outstanding cheques · bank charges") },
      { h: "The reconciliation", say: "First update the cash journals with items only on the statement, like bank charges. Then prepare a reconciliation statement to explain the remaining timing differences.", html: P("1. Update journals → 2. Reconcile the timing differences") }
    ],
    example: { q: "Bank charges of R85 appear only on the statement. What should the business do?", steps: ["The bank has already deducted them.", "The business must record them in the Cash Payments Journal.", "This reduces the business's bank balance by R85."] },
    questions: [
      { type: "sort", q: "Match timing differences.", items: ["Cheque awaiting payment", "Deposit awaiting bank credit", "Cash lodged but absent from statement"], bins: ["Outstanding deposit", "Unpresented cheque"], answer: [1, 0, 0], hints: ["Is the bank still to record money in or out?"], explain: "Cheque awaiting payment → Unpresented cheque. Deposit awaiting bank credit → Outstanding deposit. Cash lodged but absent from statement → Outstanding deposit." },
      { type: "sort", q: "Match entries to journals.", items: ["Interest received", "Debit order", "Bank charges"], bins: ["Payments", "Receipts"], answer: [1, 0, 0], hints: ["Is money entering the account?"], explain: "Interest received → Receipts. Debit order → Payments. Bank charges → Payments." },
      { type: "mcq", q: "Why do outstanding cheques cause a difference?", options: ["The bank hasn't paid them yet", "They were never written", "They are bank charges", "They are deposits"], answer: 0, hints: ["The business has issued them.", "The person hasn't cashed them yet.", "Not yet paid by the bank."], explain: "The business recorded the cheques, but the bank hasn't paid them yet." }
    ],
    reflect: R("Spotting timing differences", "Updating journals first", "The example"),
    parent: "Your child learned how businesses reconcile their bank records. Compare a bank statement with a spending list together.",
    teacher: "Shows identifying reconciling items and updating cash journals before preparing a bank reconciliation statement (CAPS Grade 11 Accounting).",
    done: "Update the journals, then explain the timing differences." },

  { ...ACC, id: "acc12-ratios", grade: 12, title: "Interpreting financial statements", topic: "Companies: analysis and interpretation with ratios",
    caps: caps(12, "Accounting", "Companies: analysis and interpretation of financial statements using ratios (liquidity, profitability, returns)"),
    intention: "Today I am using ratios to comment on a company's performance.", prompt: "How could you tell if a company is safe to invest in?",
    lesson: [
      { h: "Why ratios?", say: "Ratios turn financial statements into comparable numbers. They help shareholders and lenders judge liquidity, profitability and returns.", html: chainRow(["Liquidity", "Profitability", "Returns"]) },
      { h: "Liquidity", say: "The current ratio is current assets divided by current liabilities. It shows if the company can pay short-term debts. The acid-test ratio leaves out inventory.", html: P("Current ratio = CA ÷ CL") },
      { h: "Profitability", say: "The net profit percentage on sales is net profit divided by sales, times 100. Compare it with last year and with similar companies.", html: P("Net profit % = net profit ÷ sales × 100") }
    ],
    example: { q: "Current assets R600 000; current liabilities R300 000. Comment.", steps: ["Current ratio = 600 000 ÷ 300 000 = 2 : 1.", "Current assets cover current liabilities twice.", "The company can comfortably pay its short-term debts."] },
    questions: [
      { type: "sort", q: "Match current assets and liabilities to current ratios.", items: ["150 and 100", "200 and 100", "300 and 200"], bins: ["1.5 to 1", "2 to 1"], answer: [0, 1, 0], hints: ["Divide assets by liabilities."], explain: "150 and 100 → 1.5 to 1. 200 and 100 → 2 to 1. 300 and 200 → 1.5 to 1." },
      { type: "sort", q: "Match profit to margin on sales of R1 000.", items: ["R100", "R200", "R250"], bins: ["20%", "10%", "25%"], answer: [1, 0, 2], hints: ["Divide by sales and multiply by 100."], explain: "R100 → 10%. R200 → 20%. R250 → 25%." },
      { type: "mcq", q: "Why does the acid-test ratio exclude inventory?", options: ["Inventory may not turn into cash quickly", "Inventory is a liability", "Inventory has no value", "It is required by law to ignore it"], answer: 0, hints: ["Think about how fast it becomes cash.", "Stock must first be sold.", "Not quickly liquid."], explain: "Inventory may take time to sell, so it isn't counted as quickly available cash." }
    ],
    reflect: R("Choosing the right ratio", "Commenting, not only calculating", "The example"),
    parent: "Your child used ratios to judge a company's financial health.",
    teacher: "Shows calculating and interpreting liquidity and profitability ratios (CAPS Grade 12 Accounting: analysis and interpretation).",
    done: "Calculate the ratio, then comment on what it means." },

  // ===================== BUSINESS STUDIES =====================
  { ...BUS, id: "bus10-sectors", grade: 10, title: "Business sectors", topic: "Business environments: business sectors",
    caps: caps(10, "Business Studies", "Business environments: the primary, secondary and tertiary sectors and how they are linked"),
    intention: "Today I am classifying businesses into sectors and showing how they link.", prompt: "How many businesses does it take to get bread onto your table?",
    lesson: [
      { h: "Three sectors", say: "The primary sector takes natural resources from the earth, like farming and mining. The secondary sector makes goods, like bakeries and factories. The tertiary sector provides services, like shops, banks and transport.", html: chainRow(["Primary: farm", "Secondary: mill and bakery", "Tertiary: shop"]) },
      { h: "Linked together", say: "The sectors depend on each other. A wheat farmer sells to a mill, which sells flour to a bakery, which sells bread through shops.", html: P("Wheat → flour → bread → your table") },
      { h: "South Africa", say: "Mining and agriculture remain important, but most South Africans now work in the tertiary sector.", html: P("Tertiary sector: the largest employer") }
    ],
    example: { q: "Classify a coal mine, a steel factory and a truck company.", steps: ["Coal mine: takes resources from the earth → primary.", "Steel factory: makes goods → secondary.", "Truck company: transport service → tertiary."] },
    questions: [
      { type: "sort", q: "Which sector?", items: ["A maize farm", "A clothing factory", "A bank", "A fishing company"], bins: ["Primary", "Secondary", "Tertiary"], answer: [0, 1, 2, 0], hints: ["Primary takes from nature.", "Secondary makes things.", "Tertiary provides services."], explain: "Farming and fishing are primary, factories are secondary and banks are tertiary." },
      { type: "order", q: "Put this chain in order.", items: ["Cotton farm", "Textile factory", "Clothing shop"], orderLabel: "first to last", hints: ["Start with the raw material.", "Then make the product.", "Then sell it."], explain: "Primary (farm), secondary (factory), tertiary (shop)." },
      { type: "mcq", q: "A tourism company belongs to which sector?", options: ["Tertiary", "Primary", "Secondary"], answer: 0, fixed: true, hints: ["Does it grow, make or serve?", "It provides a service.", "Tertiary."], explain: "Tourism is a service, so it's in the tertiary sector." }
    ],
    reflect: R("The three sectors", "The supply chain", "The example"),
    parent: "Your child classified businesses into sectors. Trace an item at home from raw material to shop.",
    teacher: "Shows classifying businesses into primary, secondary and tertiary sectors and explaining their links (CAPS Grade 10 Business Studies).",
    done: "Primary takes, secondary makes, tertiary serves, and they all depend on each other." },

  { ...BUS, id: "bus11-swot", grade: 11, title: "SWOT analysis", topic: "Business opportunities: SWOT analysis",
    caps: caps(11, "Business Studies", "Business opportunity and related factors: using a SWOT analysis to evaluate a business idea"),
    intention: "Today I am using a SWOT analysis to judge a business idea.", prompt: "How would you know if your business idea could work?",
    lesson: [
      { h: "Inside and outside", say: "A SWOT analysis looks at internal factors, which the business controls, and external factors, which it doesn't.", html: chainRow(["Strengths (internal)", "Weaknesses (internal)", "Opportunities (external)", "Threats (external)"]) },
      { h: "An example", say: "A learner wants to start a phone-repair stall. Strength: they have repair skills. Weakness: little start-up money. Opportunity: many people in the area have cracked screens. Threat: a big repair shop is opening nearby.", html: P("Skills · little money · cracked screens · new competitor") },
      { h: "Using it", say: "Use strengths to grab opportunities, and plan how to fix weaknesses and handle threats.", html: P("Build on S, fix W, grab O, plan for T.") }
    ],
    example: { q: "Rising data costs hurt an online business. Which SWOT category?", steps: ["The business can't control data prices.", "So it's external.", "It harms the business: a threat."] },
    questions: [
      { type: "sort", q: "Internal or external?", items: ["Skilled staff", "A new competitor", "Poor record keeping", "A growing market"], bins: ["Internal", "External"], answer: [0, 1, 0, 1], hints: ["Internal factors are inside the business.", "External ones come from outside.", "Staff and records are internal."], explain: "Skilled staff and poor records are internal; competitors and markets are external." },
      { type: "sort", q: "Group external factors.", items: ["New competitor", "Rising supplier costs", "Growing demand"], bins: ["Threat", "Opportunity"], answer: [0, 0, 1], hints: ["Which could help the business?"], explain: "New competitor → Threat. Rising supplier costs → Threat. Growing demand → Opportunity." },
      { type: "mcq", q: "A new mall opening nearby could bring more customers. This is a…", options: ["opportunity", "threat", "weakness", "strength"], answer: 0, hints: ["External.", "Positive.", "Opportunity."], explain: "An external, positive factor is an opportunity." }
    ],
    reflect: R("Internal vs external", "The phone-repair example", "Using the analysis"),
    parent: "Your child used a SWOT analysis to evaluate a business idea. Try one together for a small family project.",
    teacher: "Shows classifying factors in a SWOT analysis and using it to evaluate a business opportunity (CAPS Grade 11 Business Studies).",
    done: "Strengths and weaknesses are inside; opportunities and threats come from outside." },

  { ...BUS, id: "bus12-ethics", grade: 12, title: "Ethics and professionalism", topic: "Ethics and professionalism",
    caps: caps(12, "Business Studies", "Ethics and professionalism: unethical business practices and how businesses deal with them"),
    intention: "Today I am identifying unethical business practices and suggesting how to deal with them.", prompt: "Is everything legal also ethical?",
    lesson: [
      { h: "Ethics and professionalism", say: "Ethics is about doing what is morally right. Professionalism is about doing the job to a high standard. A business can act legally but still unethically.", html: chainRow(["Ethics: right vs wrong", "Professionalism: high standards"]) },
      { h: "Unethical practices", say: "Examples include pricing goods unfairly in poor areas, taking bribes, misusing company time and resources, sexual harassment, and false advertising.", html: P("Unfair pricing · bribery · misuse of resources · false advertising") },
      { h: "Dealing with it", say: "Businesses can adopt a code of ethics, train staff, protect whistle-blowers and take disciplinary action.", html: P("Code of ethics · training · whistle-blowing · discipline") }
    ],
    example: { q: "A shop doubles the price of bread during a crisis. Is this ethical?", steps: ["It may be legal.", "It takes advantage of people in need.", "It is unethical: unfair pricing."] },
    questions: [
      { type: "sort", q: "Group business practices.", items: ["Falsify records", "Disclose conflicts", "Accept a bribe"], bins: ["Unethical", "Ethical"], answer: [0, 1, 0], hints: ["Look for honesty and transparency."], explain: "Falsify records → Unethical. Disclose conflicts → Ethical. Accept a bribe → Unethical." },
      { type: "order", q: "Order the introduction of an ethics code.", items: ["Draft the rules", "Approve the draft", "Train staff on the approved code", "Review how it works"], orderLabel: "first to last", hints: ["Agree on expectations before training."], explain: "Draft the rules → Approve the draft → Train staff on the approved code → Review how it works." },
      { type: "mcq", q: "Can something be legal but unethical?", options: ["Yes", "No"], answer: 0, fixed: true, hints: ["Think about price hikes in a crisis.", "Not every unfair act is illegal.", "Yes."], explain: "Yes: some practices are legal but still morally wrong." }
    ],
    reflect: R("Legal vs ethical", "The examples", "Ways to respond"),
    parent: "Your child discussed ethics in business. Talk about a news story involving business ethics.",
    teacher: "Shows identifying unethical practices and recommending ways businesses can promote ethical, professional conduct (CAPS Grade 12 Business Studies).",
    done: "Legal isn't always ethical; codes, training and whistle-blowing help." }
  );

  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "tech7-structures": w(["🗼", "Frame structure", "a structure built from a skeleton of parts"], ["🥚", "Shell structure", "a structure with a hard outer skin"], ["🔺", "Triangulation", "adding triangles to make a frame rigid"]),
    "tech8-levers": w(["⚖️", "Fulcrum", "the point a lever turns on"], ["💪", "Effort", "the force you apply"], ["🪨", "Load", "the thing being moved"]),
    "tech9-logic-gates": w(["🚪", "Logic gate", "a device that decides an output from its inputs"], ["📋", "Truth table", "a table of every input and the output"], ["🔁", "Input", "a signal going in, on (1) or off (0)"]),
    "ems7-needs-wants": w(["🍞", "Need", "something you must have to survive"], ["🎮", "Want", "something nice to have but not essential"], ["⚖️", "Scarcity", "not enough resources for everything we want"]),
    "ems8-budget": w(["📋", "Budget", "a plan for your money"], ["💵", "Income", "money coming in"], ["🧾", "Expenditure", "money going out"]),
    "ems9-ownership": w(["🧍", "Sole trader", "a business owned by one person"], ["🤝", "Partnership", "a business owned by two or more people"], ["🛡️", "Limited liability", "owners can lose only what they invested"]),
    "geo10-population": w(["📊", "Population pyramid", "a graph of a population's ages and sexes"], ["👶", "Birth rate", "how many babies are born per 1 000 people"], ["👴", "Dependant", "someone who relies on others for support"]),
    "geo11-development": w(["📈", "Development", "improving people's quality of life"], ["📏", "Indicator", "a measure that shows how something is doing"], ["🌍", "HDI", "a score combining income, health and education"]),
    "geo12-cyclones": w(["🌀", "Tropical cyclone", "a huge rotating storm that forms over warm oceans"], ["👁️", "Eye", "the calm centre of a cyclone"], ["🌊", "Storm surge", "a rise in sea level pushed by storm winds"]),
    "his10-sa-war": w(["⚔️", "South African War", "the 1899–1902 war between Britain and the Boer republics"], ["⛺", "Concentration camp", "a camp where civilians were held during the war"], ["🤝", "Union", "joining the colonies into one country in 1910"]),
    "his11-russia": w(["👑", "Tsar", "the emperor of Russia"], ["🔥", "Revolution", "a sudden overthrow of a government"], ["☭", "Communism", "a system where property is owned by the community"]),
    "his12-trc": w(["⚖️", "Amnesty", "being pardoned for a crime"], ["🕊️", "Reconciliation", "rebuilding peace between people who were in conflict"], ["💰", "Reparation", "payment or help to make up for harm done"]),
    "acc10-equation": w(["🏦", "Asset", "something a business owns"], ["📜", "Liability", "something a business owes"], ["👤", "Owner's equity", "the owner's share of the business"]),
    "acc11-bank-rec": w(["🏧", "Bank statement", "the bank's record of an account"], ["⏳", "Outstanding", "recorded by one side but not yet by the other"], ["🔗", "Reconcile", "find and explain why two records differ"]),
    "acc12-ratios": w(["➗", "Ratio", "a comparison of two amounts"], ["💧", "Liquidity", "how easily a business can pay short-term debts"], ["📈", "Profitability", "how well a business makes a profit"]),
    "bus10-sectors": w(["🌾", "Primary sector", "businesses that take resources from nature"], ["🏭", "Secondary sector", "businesses that make goods"], ["🛍️", "Tertiary sector", "businesses that provide services"]),
    "bus11-swot": w(["💪", "Strength", "something the business does well"], ["🎯", "Opportunity", "an outside chance to grow"], ["⚠️", "Threat", "an outside danger to the business"]),
    "bus12-ethics": w(["🧭", "Ethics", "knowing and doing what is morally right"], ["👔", "Professionalism", "doing your job to a high standard"], ["📣", "Whistle-blower", "someone who reports wrongdoing"])
  });
}
