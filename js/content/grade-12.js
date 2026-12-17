"use strict";

// ---------- Learn units: Grade 12 (CAPS FET). Original content. ----------
const NOVEL_G12 = `<div class="passage-text"><p><b>From: The Year of Small Rains</b> <span class="muted">(a 2to.iQ novel extract)</span></p>
<p>The letter from the university arrived on the same day the borehole dried up. Nosipho held it in one hand and the empty bucket in the other, and for a moment she could not decide which mattered more.</p>
<p>Her grandmother was sitting on the stoep, shelling peas into a chipped enamel bowl. She did not look up. "So," she said. "You are leaving us."</p>
<p>"I haven't even opened it, Makhulu."</p>
<p>"You don't need to. I can see it in your shoulders." The old woman split another pod with her thumbnail. "Your mother had the same shoulders. Like a bird before it flies."</p>
<p>Nosipho put the bucket down. Somewhere beyond the dry fields, a hadeda cried out, harsh and certain. She tore open the envelope.</p></div>`;
const UNITS_G12 = [
  // ===================== GRADE 12 MATHEMATICS =====================
  { id: "g12-sequences", grade: 12, subject: "Mathematics", title: "Arithmetic and geometric sequences", topic: "Number patterns, sequences and series", domain: "Logical and Analytical Thinking", category: "Pattern Thinking",
    caps: "CAPS Grade 12 Mathematics, Term 1: Number patterns, sequences and series (arithmetic and geometric sequences; general term; sum of series; sigma notation)",
    intention: "Today I am finding the general term of arithmetic and geometric sequences.", prompt: "How do you tell if a sequence is arithmetic or geometric?",
    lesson: [
      { h: "Arithmetic sequences", say: "An arithmetic sequence adds the same number each time, called the common difference, d. The general term is T n equals a plus n minus one, times d.", html: chainRow(["3, 7, 11, 15 …", "d = 4", "Tₙ = a + (n − 1)d"]) + P("a is the first term.") },
      { h: "Geometric sequences", say: "A geometric sequence multiplies by the same number each time, called the common ratio, r. The general term is T n equals a times r to the power n minus one.", html: chainRow(["2, 6, 18, 54 …", "r = 3", "Tₙ = a·rⁿ⁻¹"]) },
      { h: "Sums", say: "Here is the sum of the first n terms of an arithmetic series. It is n over two, times two a plus n minus one d. For a geometric series it is a times r to the n minus one, over r minus one.", html: chainRow(["Sₙ = n/2 [2a + (n − 1)d]", "Sₙ = a(rⁿ − 1)/(r − 1)"]) + P("These are on the <b>formula sheet</b>.") }
    ],
    example: { q: "Find the 20th term of 5, 8, 11, 14 …", steps: ["Arithmetic: a = 5, d = 3.", "T₂₀ = 5 + (20 − 1)(3).", "= 5 + 57 = 62."] },
    questions: [
      { type: "sort", q: "Classify the sequences.", items: ["2, 4, 8, 16", "81, 27, 9, 3", "2, 4, 6, 8"], bins: ["Geometric", "Arithmetic"], answer: [0, 0, 1], hints: ["Compare differences and ratios."], explain: "2, 4, 8, 16 → Geometric. 81, 27, 9, 3 → Geometric. 2, 4, 6, 8 → Arithmetic." },
      { type: "sort", q: "Match term positions to Tₙ = 5n − 3.", items: ["n = 3", "n = 5", "n = 10"], bins: ["47", "22", "12"], answer: [2, 1, 0], hints: ["Multiply the position by five before subtracting."], explain: "n = 3 → 12. n = 5 → 22. n = 10 → 47." },
      { type: "order", q: "Build a geometric sequence starting at 6 with ratio 2.", items: ["6", "12", "24", "48", "96"], orderLabel: "first to last", hints: ["Double each term."], explain: "6 → 12 → 24 → 48 → 96." },
      { type: "num", q: "Find the sum of the first 10 terms of 1, 3, 5, 7 …", answer: "100", options: ["100", "19", "55", "110"], hints: ["a = 1, d = 2.", "S₁₀ = 10/2 [2 + 9 × 2].", "5 × 20."], explain: "S₁₀ = 100." },
      { type: "mcq", q: "What is the common difference of 20, 16, 12, 8 …?", options: ["−4", "4", "−8", "0,8"], answer: 0, hints: ["T₂ − T₁.", "16 − 20.", "−4."], explain: "d = −4." }
    ],
    reflect: { q: "What helped you most?", options: ["Checking differences and ratios", "The formula sheet", "Writing out a, d or r", "Not sure"] },
    parent: "Your child worked with arithmetic and geometric sequences and series.",
    teacher: "Shows identifying sequence type, finding general terms and calculating sums of series.",
    done: "Arithmetic adds a constant difference; geometric multiplies by a constant ratio." },

  { id: "g12-calculus", grade: 12, subject: "Mathematics", title: "Introduction to differentiation", topic: "Differential calculus", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 12 Mathematics, Term 2: Differential calculus (average gradient; derivative from first principles; rules of differentiation; equation of a tangent; cubic graphs; optimisation)",
    intention: "Today I am finding derivatives and understanding what they mean.", prompt: "What does a derivative tell you about a graph?",
    lesson: [
      { h: "What a derivative is", say: "The derivative tells you the gradient of a curve at any point, which is the instantaneous rate of change. For a straight line the gradient is constant. For a curve it changes.", html: chainRow(["Gradient of a curve", "=", "rate of change"]) + P("Written f′(x) or dy/dx.") },
      { h: "The power rule", say: "To differentiate x to the n, multiply by n and reduce the power by one. The derivative of x cubed is three x squared. The derivative of a constant is zero.", html: chainRow(["d/dx (xⁿ) = nxⁿ⁻¹", "d/dx (x³) = 3x²", "d/dx (5) = 0"]) },
      { h: "Using it", say: "At a turning point, the gradient is zero. So set the derivative equal to zero to find maximum and minimum points. This is used in optimisation.", html: chainRow(["f′(x) = 0", "→", "turning point"]) + P("Businesses use this to find <b>maximum profit</b> or <b>minimum cost</b>.") }
    ],
    example: { q: "Find f′(x) if f(x) = 4x³ − 2x² + 7.", steps: ["4x³ → 12x².", "−2x² → −4x.", "7 → 0. So f′(x) = 12x² − 4x."] },
    questions: [
      { type: "sort", q: "Match powers to derivatives.", items: ["x³", "x⁵", "x²"], bins: ["5x⁴", "3x²", "2x"], answer: [1, 0, 2], hints: ["Multiply by the exponent and reduce it by one."], explain: "x³ → 3x². x⁵ → 5x⁴. x² → 2x." },
      { type: "sort", q: "Match terms to derivatives.", items: ["Term 6x", "Term 6", "Term 3x²"], bins: ["6x", "6", "0"], answer: [1, 2, 0], hints: ["Differentiate each term separately."], explain: "Term 6x → 6. Term 6 → 0. Term 3x² → 6x." },
      { type: "sort", q: "Group functions by whether their derivative is identically zero.", items: ["f(x) = x", "f(x) = −3", "f(x) = 7"], bins: ["Zero", "Nonzero"], answer: [1, 0, 0], hints: ["Constants have no change."], explain: "f(x) = x → Nonzero. f(x) = −3 → Zero. f(x) = 7 → Zero." },
      { type: "num", q: "f(x) = x² − 4x. At what x-value is the turning point?", answer: "2", options: ["2", "4", "−2", "0"], hints: ["f′(x) = 2x − 4.", "Set it to zero.", "2x = 4."], explain: "x = 2." },
      { type: "mcq", q: "What does f′(x) represent?", options: ["The gradient of f at x", "The area under f", "The y-intercept", "The maximum value"], answer: 0, hints: ["Rate of change.", "Steepness.", "Gradient."], explain: "f′(x) is the gradient of the curve at x." }
    ],
    reflect: { q: "What helped you most?", options: ["The power rule", "Thinking of gradient", "Setting f′(x) = 0", "Not sure"] },
    parent: "Your child started differential calculus: finding derivatives and turning points.",
    teacher: "Shows interpreting the derivative as gradient, applying the power rule and finding turning points.",
    done: "The derivative gives the gradient. Set it to zero to find turning points." },

  { id: "g12-annuities", grade: 12, subject: "Mathematics", title: "Loans and savings plans", topic: "Finance: annuities", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 12 Mathematics, Term 1: Finance, growth and decay (future value and present value annuities; loans and bond repayments; sinking funds)",
    intention: "Today I am understanding how regular payments build savings and repay loans.", prompt: "Why does a longer loan cost more in total?",
    lesson: [
      { h: "Future value", say: "If you save the same amount regularly, interest makes it grow. The future value formula is F equals x times one plus i to the n, minus one, all over i.", html: chainRow(["F = x[(1 + i)ⁿ − 1] / i"]) + P("x = regular payment, i = interest rate per period, n = number of payments.") },
      { h: "Present value: loans", say: "A loan's present value is how much you borrow today. The formula is P equals x times one minus one plus i to the minus n, all over i. You solve it to find the monthly payment x.", html: chainRow(["P = x[1 − (1 + i)⁻ⁿ] / i"]) + P("Home loans, called <b>bonds</b>, work this way.") },
      { h: "The real cost", say: "The longer the loan, the more interest you pay in total, even if each payment is smaller. Compare the total paid, not only the monthly instalment.", html: chainRow(["Total paid = x × n"]) + P("Interest rate per month = annual rate ÷ 12.") }
    ],
    example: { q: "You repay R3 000 a month for 60 months. How much do you pay in total?", steps: ["Total = payment × number of payments.", "R3 000 × 60.", "R180 000."] },
    questions: [
      { type: "sort", q: "Match questions to the value sought.", items: ["Balance after final deposit", "Savings at retirement", "Loan principal today"], bins: ["Future", "Present"], answer: [0, 0, 1], hints: ["Locate the value on the timeline."], explain: "Balance after final deposit → Future. Savings at retirement → Future. Loan principal today → Present." },
      { type: "sort", q: "Match nominal annual rates to monthly rates.", items: ["6%", "12%", "18%"], bins: ["1%", "0.5%", "1.5%"], answer: [1, 0, 2], hints: ["Divide by twelve."], explain: "6% → 0.5%. 12% → 1%. 18% → 1.5%." },
      { type: "order", q: "Order total contributions of R2 500 per month, least first.", items: ["12 months", "36 months", "72 months"], orderLabel: "first to last", hints: ["Multiply by the number of payments."], explain: "The totals are R30 000, R90 000 and R180 000." },
      { type: "mcq", q: "Why does a 30-year bond cost more in total than a 20-year bond for the same house?", options: ["Interest is charged for longer", "The house is bigger", "Banks charge less", "It doesn't"], answer: 0, hints: ["More months.", "More interest periods.", "Interest for longer."], explain: "Interest accumulates over more years." },
      { type: "mcq", q: "What is the present value of a loan?", options: ["The amount borrowed today", "The total repaid", "The interest only", "The final payment"], answer: 0, hints: ["Present means now.", "What you receive.", "The amount borrowed."], explain: "It is the amount borrowed now." }
    ],
    reflect: { q: "What helped you most?", options: ["Matching formula to situation", "Converting the rate", "Comparing totals", "Not sure"] },
    parent: "Your child learned how regular savings grow and how loan repayments work.",
    teacher: "Shows distinguishing future and present value annuities, converting rates and evaluating total loan cost.",
    done: "Future value builds savings; present value works out loan payments. Always compare the total cost." },

  // ===================== GRADE 12 MATHEMATICAL LITERACY =====================
  { id: "g12-ml-tax", grade: 12, subject: "Mathematical Literacy", title: "VAT, payslips and income tax", topic: "Finance: tax", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 12 Mathematical Literacy: Finance (VAT; payslips and deductions; income tax using tax brackets and rebates)",
    intention: "Today I am working out VAT, net pay and income tax.", prompt: "What would you like to know about your first payslip?",
    lesson: [
      { h: "VAT", say: "Value-added tax, or VAT, is added to most goods and services. This lesson uses South Africa's rate of 15 percent. To add VAT, multiply by 1.15. To find the price before VAT, divide by 1.15.", html: chainRow(["Before VAT × 1,15", "= price with VAT"]) + P("Price with VAT ÷ 1,15 = price before VAT") },
      { h: "Payslips", say: "A payslip shows gross pay, which is what you earn, then deductions such as PAYE income tax, UIF and pension. What you take home is the net pay. Workers pay 1 percent of their pay to UIF.", html: chainRow(["Gross pay", "− deductions", "= net pay"]) },
      { h: "Income tax", say: "Income tax uses brackets: higher incomes are taxed at higher rates. You work out the tax on taxable income, then subtract a rebate. SARS publishes new tables every year, so always use the current ones.", html: P("This lesson uses a <b>made-up, simplified</b> tax table for practice, not SARS's real one.") }
    ],
    example: { q: "Practice table: tax = 18% of taxable income, minus a rebate of R17 000. Annual taxable income is R150 000. What is the tax for the year?", steps: ["18% of 150 000 = R27 000.", "Subtract the rebate: 27 000 − 17 000 = R10 000.", "Tax for the year: R10 000, about R833 a month."] },
    questions: [
      { type: "sort", q: "Match amounts before tax to a 15% charge.", items: ["R1 000", "R600", "R2 300"], bins: ["R345", "R150", "R90"], answer: [1, 2, 0], hints: ["Multiply by 0.15."], explain: "R1 000 → R150. R600 → R90. R2 300 → R345." },
      { type: "order", q: "Recover the original price from R230 including 15% tax.", items: ["Express the total as 115%", "Divide R230 by 1.15", "Record R200"], orderLabel: "first to last", hints: ["The original amount is 100%."], explain: "Express the total as 115% → Divide R230 by 1.15 → Record R200." },
      { type: "sort", q: "Match a flat 10% charge to income.", items: ["R12 000", "R76 500", "R50 000"], bins: ["R7 650", "R5 000", "R1 200"], answer: [2, 0, 1], hints: ["Divide by ten for this example."], explain: "R12 000 → R1 200. R76 500 → R7 650. R50 000 → R5 000." },
      { type: "num", q: "UIF is 1% of gross pay. Gross pay is R9 000. What is the UIF deduction, in rand?", answer: "90", options: ["90", "900", "9", "0,9"], hints: ["1% means divide by 100.", "9 000 ÷ 100.", "90."], explain: "1% of 9 000 = R90." },
      { type: "mcq", q: "Practice table: tax is 18% of taxable income, minus a R17 000 rebate. Someone earns R80 000 a year, and 18% of R80 000 is R14 400. How much tax do they pay?", options: ["R0, because the rebate is more than the tax", "R14 400", "R31 400", "−R2 600"], answer: 0, hints: ["Subtract the rebate from R14 400.", "14 400 − 17 000 is less than zero.", "Tax can't be negative."], explain: "The rebate is bigger than the tax, so they pay no income tax." }
    ],
    reflect: { q: "What helped you most?", options: ["Multiplying or dividing by 1,15", "Seeing gross and net pay", "Subtracting the rebate", "Not sure"] },
    parent: "Your child calculated VAT, read a payslip and used a practice tax table.",
    teacher: "Shows calculating VAT-inclusive and VAT-exclusive amounts, interpreting payslip deductions, and applying tax brackets and rebates (practice table).",
    done: "VAT: × 1,15 or ÷ 1,15. Net pay = gross pay − deductions." },

  { id: "g12-ml-packaging", grade: 12, subject: "Mathematical Literacy", title: "Packing and packaging", topic: "Measurement: surface area and volume", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 12 Mathematical Literacy: Measurement (surface area and volume of rectangular prisms and cylinders; packing problems; cost of materials)",
    intention: "Today I am working out surface area, packing and material costs.", prompt: "Why do you think some boxes have so much empty space?",
    lesson: [
      { h: "Surface area", say: "Surface area is the total area of all the faces of an object. Think of the cardboard needed to make a box. A box has six rectangular faces in three matching pairs.", html: P("Surface area of a box = 2(l × b) + 2(l × h) + 2(b × h)") },
      { h: "Packing", say: "How many small boxes fit in a big box? Divide each length of the big box by the matching length of the small box. Round each answer down to whole boxes. Then multiply the three answers.", html: chainRow(["Length ÷", "Width ÷", "Height ÷", "Round down, then multiply"]) },
      { h: "Costing materials", say: "Once you know the surface area, multiply by the price per square metre to find the cost of material. Add extra for overlaps and waste.", html: P("Packers and builders often add about <b>10%</b> for waste.") }
    ],
    example: { q: "Boxes of 10 cm × 10 cm × 10 cm are packed into a crate 50 cm × 30 cm × 20 cm. How many fit?", steps: ["50 ÷ 10 = 5 along the length.", "30 ÷ 10 = 3 across, and 20 ÷ 10 = 2 high.", "5 × 3 × 2 = 30 boxes."] },
    questions: [
      { type: "sort", q: "Match box dimensions in cm to volume.", items: ["10 × 8 × 2", "8 × 5 × 4", "4 × 5 × 3"], bins: ["160 cm³", "60 cm³"], answer: [0, 0, 1], hints: ["Multiply all three dimensions."], explain: "10 × 8 × 2 → 160 cm³. 8 × 5 × 4 → 160 cm³. 4 × 5 × 3 → 60 cm³." },
      { type: "sort", q: "Match rectangular labels to area.", items: ["3 cm by 10 cm", "5 cm by 6 cm", "3 cm by 8 cm"], bins: ["30 cm²", "24 cm²"], answer: [0, 0, 1], hints: ["Multiply length and width."], explain: "3 cm by 10 cm → 30 cm². 5 cm by 6 cm → 30 cm². 3 cm by 8 cm → 24 cm²." },
      { type: "order", q: "Order boxes by how many 2 cm cubes fit, fewest first.", items: ["4 × 2 × 2 cm", "4 × 4 × 2 cm", "4 × 4 × 4 cm"], orderLabel: "first to last", hints: ["Divide each dimension by two then multiply."], explain: "The boxes fit 2, 4 and 8 cubes." },
      { type: "num", q: "A box needs 2 m² of cardboard. Cardboard costs R12 per m². What does the cardboard cost, in rand?", answer: "24", options: ["24", "14", "6", "12"], hints: ["Cost = area × price per m².", "2 × 12.", "24."], explain: "2 × R12 = R24." },
      { type: "mcq", q: "Which job needs surface area rather than volume?", options: ["Wrapping paper for a gift", "Water in a tank", "Sand in a truck", "Milk in a bottle"], answer: 0, hints: ["Surface area covers the outside.", "Volume is what is inside.", "Which one covers the outside?"], explain: "Wrapping paper covers the outside: surface area." }
    ],
    reflect: { q: "What helped you most?", options: ["Working face by face", "Rounding down to whole boxes", "Costing the material", "Not sure"] },
    parent: "Your child worked out surface area, packing and material costs.",
    teacher: "Shows calculating surface area, solving packing problems with whole objects, and costing materials.",
    done: "Outside: surface area. Inside: volume. Pack in whole boxes only." },

  { id: "g12-ml-building", grade: 12, subject: "Mathematical Literacy", title: "Building from plans", topic: "Maps, plans and other representations", domain: "Inquiry and Systems Thinking", category: "Planning and Organisation",
    caps: "CAPS Grade 12 Mathematical Literacy: Maps, plans and other representations (floor plans and elevation plans; scale drawings; calculating quantities of building materials)",
    intention: "Today I am using building plans to work out the materials needed.", prompt: "What would you need to build a room?",
    lesson: [
      { h: "Plans and elevations", say: "A floor plan shows a building from above. An elevation shows it from the front, back or side, so you can see heights, doors and windows.", html: chainRow(["Floor plan: from above", "Elevation: from the side"]) },
      { h: "Quantities from plans", say: "Builders use plans to work out how much material is needed. For a wall, first find its area. Subtract the area of the windows and doors. Then multiply by the number of bricks that cover one square metre.", html: chainRow(["Wall area", "− windows and doors", "× bricks per m²"]) },
      { h: "Rounding up", say: "You can't buy part of a bag of cement. When ordering materials, always round up to whole units.", html: P("23,2 bags means you buy <b>24</b> bags.") }
    ],
    example: { q: "A wall is 5 m long and 2,4 m high, with a 1 m² window. About 50 bricks cover 1 m². How many bricks are needed?", steps: ["Wall area: 5 × 2,4 = 12 m².", "Subtract the window: 12 − 1 = 11 m².", "11 × 50 = 550 bricks."] },
    questions: [
      { type: "sort", q: "Match construction drawings to views.", items: ["Section", "Floor plan", "Elevation"], bins: ["From above", "From the side", "Cut through"], answer: [2, 0, 1], hints: ["Imagine the viewing direction."], explain: "Section → Cut through. Floor plan → From above. Elevation → From the side." },
      { type: "sort", q: "Match lengths at scale 1 to 100.", items: ["4 cm", "10 cm", "5 cm"], bins: ["10 m", "5 m", "4 m"], answer: [2, 0, 1], hints: ["A centimetre represents a metre."], explain: "4 cm → 4 m. 10 cm → 10 m. 5 cm → 5 m." },
      { type: "order", q: "Order square tiles by area, smallest first.", items: ["Side 10 cm", "Side 20 cm", "Side 30 cm"], orderLabel: "first to last", hints: ["Square each length."], explain: "The areas are 100, 400 and 900 cm²." },
      { type: "num", q: "You need 13,4 bags of cement. How many bags must you buy?", answer: "14", options: ["14", "13", "13,4", "15"], hints: ["You can't buy part of a bag.", "13 bags is not enough.", "Round up."], explain: "Round up to 14 whole bags." },
      { type: "num", q: "Scale 1 : 50. A window is 3 cm wide on the elevation. How wide is it really, in metres?", answer: "1,5", options: ["1,5", "150", "15", "0,15"], hints: ["3 × 50 = 150 cm.", "100 cm = 1 m.", "150 ÷ 100."], explain: "150 cm = 1,5 m." }
    ],
    reflect: { q: "What helped you most?", options: ["Telling plans and elevations apart", "Subtracting the openings", "Rounding up to whole units", "Not sure"] },
    parent: "Your child read building plans and worked out the materials needed.",
    teacher: "Shows distinguishing plan and elevation views, calculating areas less openings, applying scale, and rounding quantities up in context.",
    done: "Find the area, take away the openings, and always round materials up." },

  { id: "g12-ml-compare", grade: 12, subject: "Mathematical Literacy", title: "Comparing data sets", topic: "Data handling: quartiles and claims", domain: "Inquiry and Systems Thinking", category: "Reflection",
    caps: "CAPS Grade 12 Mathematical Literacy: Data handling (quartiles and box-and-whisker plots; comparing two data sets; evaluating claims made with data)",
    intention: "Today I am comparing two sets of data and checking claims.", prompt: "What makes you believe or doubt a statistic in the news?",
    lesson: [
      { h: "Quartiles", say: "Order the data. The median splits it in half. The lower quartile is the middle of the lower half. The upper quartile is the middle of the upper half.", html: chainRow(["Minimum", "Q1", "Median", "Q3", "Maximum"]) + P("Interquartile range (IQR) = Q3 − Q1") },
      { h: "Box-and-whisker plots", say: "A box-and-whisker plot draws the five-number summary. The box shows the middle half of the data. Comparing two boxes shows which group is higher, and which is more spread out.", html: P("A <b>longer box</b> means more spread in the middle half.") },
      { h: "Checking claims", say: "When someone uses data to make a claim, ask three questions. How big was the sample? Who was asked? Does the average hide a big spread?", html: P("Ask: <b>who was asked, how many, and how spread out?</b>") }
    ],
    example: { q: "Class A test marks: Q1 = 45, median = 60, Q3 = 70. Class B: Q1 = 55, median = 62, Q3 = 66. Compare them.", steps: ["The medians are close: 60 and 62.", "Class A's IQR is 70 − 45 = 25. Class B's is 66 − 55 = 11.", "Similar averages, but Class B's marks are much more consistent."] },
    questions: [
      { type: "order", q: "Order the values to locate the median.", items: ["3", "7", "8", "12", "15", "18", "20"], orderLabel: "first to last", hints: ["Start with the smallest."], explain: "The middle of seven values is the fourth, 12." },
      { type: "sort", q: "Match quartile pairs (Q1, Q3) to IQR.", items: ["20, 35", "5, 25", "10, 25"], bins: ["15", "20"], answer: [0, 1, 0], hints: ["Subtract Q1 from Q3."], explain: "20, 35 → 15. 5, 25 → 20. 10, 25 → 15." },
      { type: "order", q: "Order routes from most to least consistent by IQR.", items: ["IQR 5 minutes", "IQR 10 minutes", "IQR 20 minutes"], orderLabel: "first to last", hints: ["A tighter middle half means less variation."], explain: "IQR 5 minutes → IQR 10 minutes → IQR 20 minutes." },
      { type: "mcq", q: "A shop says 9 out of 10 customers prefer its bread, after asking 10 people in its own shop. What is the main problem?", options: ["The sample is small, and only includes its own customers", "9 out of 10 is too high to be real", "Bread can't be surveyed", "Nothing: the claim is proven"], answer: 0, hints: ["How many people were asked?", "Who were they?", "Small and one-sided."], explain: "10 of its own customers is a small, biased sample." },
      { type: "mcq", q: "On a box-and-whisker plot, what does the box show?", options: ["The middle half of the data", "All the data", "Only the outliers", "The mean"], answer: 0, hints: ["The box goes from Q1 to Q3.", "That covers 50% of the data.", "The middle half."], explain: "The box spans Q1 to Q3, the middle half." }
    ],
    reflect: { q: "What helped you most?", options: ["Ordering the data first", "Comparing the IQRs", "Asking who was surveyed", "Not sure"] },
    parent: "Your child compared two sets of data using quartiles, and checked claims made with data.",
    teacher: "Shows calculating quartiles and IQR, interpreting box-and-whisker plots to compare data sets, and critiquing sampling behind claims.",
    done: "Compare the centre and the spread, and ask who was asked and how many." },

  { id: "g12-ml-fair", grade: 12, subject: "Mathematical Literacy", title: "Fair games and expected results", topic: "Probability: fairness and expected value", domain: "Logical and Analytical Thinking", category: "Flexible Thinking",
    caps: "CAPS Grade 12 Mathematical Literacy: Probability (theoretical and experimental probability; fairness of games; risk and expected outcomes in lotteries and insurance)",
    intention: "Today I am judging whether games are fair, and what to expect over many plays.", prompt: "Why do you think lotteries make money?",
    lesson: [
      { h: "Theory and experiment", say: "Theoretical probability is what should happen, like a half for heads. Experimental probability is what actually happened in trials. With more trials, the results usually get closer to the theory.", html: chainRow(["10 tosses: 7 heads", "1 000 tosses: about 500 heads"]) },
      { h: "Is the game fair?", say: "A game is fair if every player has the same chance of winning. For example, player A wins on a 1 or 2. Player B wins on a 3, 4, 5 or 6. Then player B is twice as likely to win.", html: chainRow(["A: 2/6", "B: 4/6"]) + P("Not fair: B is twice as likely to win.") },
      { h: "Expected results", say: "Expected winnings are the average result over many plays: the chance of winning times the prize. Compare that with what you pay. Lotteries are designed so that players lose money on average.", html: P("A R5 ticket with a 1 in 1 000 chance of winning R2 000: expected winnings are R2 a ticket, so on average you lose <b>R3</b>.") }
    ],
    example: { q: "A spinner has 4 equal parts. 1 part wins R10, and 3 parts win nothing. It costs R3 to play. Is it worth playing?", steps: ["Chance of winning: 1/4.", "Expected winnings: 1/4 × R10 = R2,50.", "You pay R3, so on average you lose 50c a game."] },
    questions: [
      { type: "order", q: "Order fair coin experiments by sample size, smallest first.", items: ["Two sets of five flips", "Five sets of ten flips", "Ten sets of twenty flips"], orderLabel: "first to last", hints: ["Multiply sets by flips."], explain: "Two sets of five flips → Five sets of ten flips → Ten sets of twenty flips." },
      { type: "sort", q: "Group two-player games by fairness with equal prizes.", items: ["One wins 70%", "One wins 90%", "Each wins half the time"], bins: ["Fair", "Unequal"], answer: [1, 1, 0], hints: ["Compare winning probabilities."], explain: "One wins 70% → Unequal. One wins 90% → Unequal. Each wins half the time → Fair." },
      { type: "sort", q: "Match the expected payout for a 1 in 10 chance and zero otherwise.", items: ["R50 prize", "R100 prize", "R20 prize"], bins: ["R5", "R10", "R2"], answer: [0, 1, 2], hints: ["Multiply the prize by 0.1."], explain: "R50 prize → R5. R100 prize → R10. R20 prize → R2." },
      { type: "mcq", q: "The same ticket costs R10, and the expected winnings are R5. What happens on average?", options: ["You lose R5 a ticket", "You win R5 a ticket", "You break even", "You win R500"], answer: 0, hints: ["Compare what you pay with what you expect to win.", "10 − 5.", "A loss of R5."], explain: "You pay R10 and get back R5 on average: a R5 loss." },
      { type: "mcq", q: "Which is a fair game for two players with one dice?", options: ["Each player wins on 3 of the 6 numbers", "Player A wins on 1 to 4", "Player B wins only on a 6", "Player A wins on 1 and 2, and B on 6"], answer: 0, hints: ["Fair means the same chance.", "Count each player's numbers.", "3 and 3."], explain: "Only the first gives both players the same chance." }
    ],
    reflect: { q: "What helped you most?", options: ["Counting each player's chances", "Chance × prize", "Comparing with the cost", "Not sure"] },
    parent: "Your child tested whether games are fair, and saw why lotteries lose money on average.",
    teacher: "Shows distinguishing theoretical and experimental probability, judging fairness, and calculating expected value in context.",
    done: "Fair means equal chances. Expected winnings = chance × prize." },

  // ===================== GRADE 12 ENGLISH HOME LANGUAGE =====================
  { id: "g12-novel", grade: 12, subject: "English Home Language", title: "Novel extract: The Year of Small Rains", topic: "Character, symbol and theme", domain: "Communication and Expression", category: "Reflection",
    caps: "CAPS Grade 12 English Home Language: Literature (novel: characterisation, symbolism, setting, theme; contextual questions and literary essay)",
    intention: "Today I am analysing character, symbolism and theme in a novel extract.", prompt: "What do you think Nosipho should choose?",
    passage: NOVEL_G12,
    lesson: [
      { h: "Read the extract", say: "Read the extract, or press Read aloud to hear it part by part.", html: NOVEL_G12 },
      { h: "Symbolism", say: "A symbol is an object that stands for an idea. The letter represents opportunity and the future. The empty bucket and dried borehole represent hardship and the needs of home.", html: chainRow(["Letter: the future", "Empty bucket: hardship at home", "Bird: freedom, leaving"]) + P("Holding both shows Nosipho's <b>conflict</b>.") },
      { h: "Characterisation and theme", say: "Makhulu does not look up, which suggests she is hiding her feelings. Her comparison to a bird before it flies shows she understands and accepts that Nosipho will leave. Themes include sacrifice, family, and the pull between home and ambition.", html: chainRow(["Sacrifice", "Family", "Home vs ambition"]) }
    ],
    example: { q: "What is the effect of the borehole drying up on the same day the letter arrives?", steps: ["The two events happen together.", "Opportunity arrives just as home needs her most.", "It sharpens Nosipho's dilemma and creates tension."] },
    questions: [
      { type: "sort", q: "Separate object from symbolic reading.", items: ["Hardship", "Needs of home", "Empty bucket"], bins: ["Object", "Meaning"], answer: [1, 1, 0], hints: ["Which detail can be touched?"], explain: "Hardship → Meaning. Needs of home → Meaning. Empty bucket → Object." },
      { type: "sort", q: "Classify details about Makhulu.", items: ["She does not look up.", "She hides her feelings.", "She may be sad."], bins: ["Observation", "Inference"], answer: [0, 1, 1], hints: ["Which statement can be seen directly?"], explain: "She does not look up. → Observation. She hides her feelings. → Inference. She may be sad. → Inference." },
      { type: "sort", q: "Match figures of speech.", items: ["Home was an anchor", "Like a bird before it flies", "As quiet as dust"], bins: ["Simile", "Metaphor"], answer: [1, 0, 0], hints: ["Look for explicit comparison."], explain: "Home was an anchor → Metaphor. Like a bird before it flies → Simile. As quiet as dust → Simile." },
      { type: "mcq", q: "Which theme is most clearly shown?", options: ["Tension between home and ambition", "Sport", "Science fiction", "Crime"], answer: 0, hints: ["The letter versus the bucket.", "Leaving versus staying.", "Home and ambition."], explain: "The extract explores home versus ambition." },
      { type: "mcq", q: "What does a hadeda cried out, harsh and certain suggest about Nosipho's decision?", options: ["It mirrors a firm, perhaps painful, decision", "It means she will stay", "It is random detail", "It means it is raining"], answer: 0, hints: ["Certain.", "Right before she opens the letter.", "A decision."], explain: "The harsh, certain cry mirrors her decision." }
    ],
    reflect: { q: "How did you analyse the extract?", options: ["Finding symbols", "Studying the characters", "Thinking about the theme", "Not sure"] },
    parent: "Your child analysed a novel extract for character, symbolism and theme.",
    teacher: "Shows interpreting symbolism, indirect characterisation, figurative language and theme.",
    done: "Symbols, characters and setting work together to build a theme." },

  { id: "g12-comprehension", grade: 12, subject: "English Home Language", title: "Exam comprehension skills", topic: "Answering comprehension questions", domain: "Communication and Expression", category: "Planning and Organisation",
    caps: "CAPS Grade 12 English Home Language: Reading and Viewing (comprehension: literal, inferential, evaluative and appreciative questions; quoting; own words)",
    intention: "Today I am learning how to answer different types of comprehension questions.", prompt: "Which type of question do you find hardest?",
    lesson: [
      { h: "Question levels", say: "Literal questions ask for facts found in the text. Inferential questions ask you to read between the lines. Evaluative questions ask for your judgement, with reasons.", html: chainRow(["Literal: find it", "Inferential: work it out", "Evaluative: judge it"]) },
      { h: "Read the instruction", say: "Look at the key word in the question. Quote means copy exact words in quotation marks. In your own words means do not copy. Explain means give a reason.", html: chainRow(["Quote", "Own words", "Explain", "Discuss"]) + P("Check the <b>mark allocation</b>: 2 marks usually needs 2 points.") },
      { h: "Answer well", say: "Answer in full sentences. Do not repeat the question. For evaluative questions, say whether you agree or not, then justify with evidence from the text.", html: chainRow(["Answer", "Evidence", "Reason"]) }
    ],
    example: { q: "Question: Explain what Makhulu means by I can see it in your shoulders. (2 marks)", steps: ["Explain needs a reason. 2 marks needs two points.", "Point 1: Makhulu reads Nosipho's body language.", "Point 2: Nosipho's posture shows she is ready and eager to leave."] },
    questions: [
      { type: "sort", q: "Match instructions to reading skills.", items: ["Infer a motive", "Judge the argument", "Name the speaker"], bins: ["Literal", "Inferential", "Evaluative"], answer: [1, 2, 0], hints: ["Does the answer require a judgement?"], explain: "Infer a motive → Inferential. Judge the argument → Evaluative. Name the speaker → Literal." },
      { type: "order", q: "Order the steps for quoting evidence.", items: ["Locate the relevant words", "Copy them in quotation marks", "Check against the original"], orderLabel: "first to last", hints: ["Preserve the wording."], explain: "Locate the relevant words → Copy them in quotation marks → Check against the original." },
      { type: "sort", q: "Group instructions by expected response.", items: ["Paraphrase", "Quote", "Summarise"], bins: ["Exact words", "Own words"], answer: [1, 0, 1], hints: ["Look at the command verb."], explain: "Paraphrase → Own words. Quote → Exact words. Summarise → Own words." },
      { type: "mcq", q: "Do you think Makhulu is a sympathetic character? What type of question is this?", options: ["Evaluative", "Literal", "Quote", "Multiple choice"], answer: 0, hints: ["It asks your judgement.", "You must justify it.", "Evaluative."], explain: "It asks for your judgement with reasons." },
      { type: "mcq", q: "Which is the best way to start an answer?", options: ["Answer directly in a full sentence", "Repeat the whole question", "Write yes only", "Draw a picture"], answer: 0, hints: ["Save time.", "Be direct.", "Answer directly."], explain: "Answer directly in a clear sentence." }
    ],
    reflect: { q: "What will you do in the exam?", options: ["Check the key word", "Use the mark allocation", "Quote correctly", "Justify my opinion"] },
    parent: "Your child practised answering literal, inferential and evaluative comprehension questions.",
    teacher: "Shows distinguishing question levels, responding to instruction words and using mark allocation.",
    done: "Read the instruction word, check the marks, and support answers with evidence." },

  { id: "g12-speech", grade: 12, subject: "English Home Language", title: "Formal speech and interviews", topic: "Listening and speaking", domain: "Communication and Expression", category: "Communication",
    caps: "CAPS Grade 12 English Home Language: Listening and Speaking (prepared formal speech; interview skills; body language; register)",
    intention: "Today I am preparing for a formal speech and a job or university interview.", prompt: "What makes a speaker confident?",
    lesson: [
      { h: "Structure a speech", say: "A good speech starts with something that gets the audience's attention. This is called a hook. Then it gives three clear points with examples. It ends strongly, so the audience remembers it.", html: chainRow(["Hook", "Point 1", "Point 2", "Point 3", "Memorable ending"]) + P("Use cue cards with keywords, not full sentences.") },
      { h: "Delivery", say: "Make eye contact, vary your pace and tone, pause for effect, stand still and use natural gestures. Practise out loud, not just in your head.", html: chainRow(["Eye contact", "Pace", "Pauses", "Posture"]) + P("Nerves are normal. <b>Breathe</b> slowly before you start.") },
      { h: "Interviews", say: "Research the organisation. Prepare answers to common questions, like tell me about yourself. Use examples from your life. Prepare a question to ask them at the end.", html: chainRow(["Research", "Prepare examples", "Dress appropriately", "Ask a question"]) + P("Use the <b>STAR</b> method: Situation, Task, Action, Result.") }
    ],
    example: { q: "Interview question: Tell me about a time you solved a problem. How could you answer using STAR?", steps: ["Situation and task: our school garden had no water during the drought.", "Action: I organised learners to collect grey water.", "Result: the garden survived and fed the school's nutrition programme."] },
    questions: [
      { type: "order", q: "Order a speech.", items: ["Attention-grabbing hook", "Main points", "Closing appeal"], orderLabel: "first to last", hints: ["Win attention before developing points."], explain: "Attention-grabbing hook → Main points → Closing appeal." },
      { type: "sort", q: "Group speaking aids.", items: ["Full transcript", "Keywords", "Topic heading"], bins: ["Brief cue", "Detailed text"], answer: [1, 0, 0], hints: ["Which can be read at a glance?"], explain: "Full transcript → Detailed text. Keywords → Brief cue. Topic heading → Brief cue." },
      { type: "order", q: "Order an interview answer using STAR.", items: ["Situation", "Task", "Action", "Result"], orderLabel: "first to last", hints: ["Explain the context before the outcome."], explain: "Situation → Task → Action → Result." },
      { type: "mcq", q: "Which is good delivery?", options: ["Making eye contact and pausing", "Reading fast without looking up", "Mumbling", "Pacing nervously"], answer: 0, hints: ["Connect with the audience.", "Pauses help.", "Eye contact."], explain: "Eye contact and pauses improve delivery." },
      { type: "mcq", q: "Why prepare a question for the interviewer?", options: ["It shows interest and preparation", "It wastes time", "It is rude", "It is not allowed"], answer: 0, hints: ["Shows you researched.", "Shows interest.", "Interest and preparation."], explain: "It shows genuine interest and preparation." }
    ],
    reflect: { q: "What will you practise?", options: ["My hook", "Eye contact", "STAR answers", "Calm breathing"] },
    parent: "Your child learned how to structure and deliver a speech and prepare for interviews.",
    teacher: "Shows speech structure, delivery techniques and interview preparation using STAR.",
    done: "Hook your audience, deliver with confidence, and use STAR in interviews." },

  // ===================== GRADE 12 LIFE SCIENCES =====================
  { id: "g12-dna", grade: 12, subject: "Life Sciences", title: "DNA and protein synthesis", topic: "DNA: the code of life", domain: "Inquiry and Systems Thinking", category: "Pattern Thinking",
    caps: "CAPS Grade 12 Life Sciences, Term 1: DNA, the code of life (structure of DNA and RNA; DNA replication; protein synthesis: transcription and translation; DNA profiling)",
    intention: "Today I am learning how DNA carries instructions to make proteins.", prompt: "Why does a change in DNA sometimes change a protein?",
    lesson: [
      { h: "Structure of DNA", say: "DNA is a double helix, like a twisted ladder. The sides are sugar and phosphate. The rungs are pairs of bases: adenine pairs with thymine, and guanine pairs with cytosine.", html: chainRow(["A–T", "G–C"]) + P("The order of bases is the <b>genetic code</b>.") },
      { h: "Transcription", say: "In transcription, a section of DNA, a gene, is copied into messenger RNA in the nucleus. RNA uses uracil instead of thymine.", html: chainRow(["DNA", "→ transcription →", "mRNA"]) + P("In RNA, A pairs with <b>U</b>.") },
      { h: "Translation", say: "In translation, the mRNA moves to a ribosome. Every three bases, called a codon, code for one amino acid. Transfer RNA brings the amino acids, which join to form a protein.", html: chainRow(["mRNA codons", "→ ribosome →", "protein"]) }
    ],
    example: { q: "A DNA strand reads TAC GGA. What is the mRNA?", steps: ["Pair each base: T→A, A→U, C→G, G→C.", "TAC → AUG. GGA → CCU.", "mRNA: AUG CCU."] },
    questions: [
      { type: "sort", q: "Match DNA bases to partners.", items: ["Thymine", "Cytosine", "Adenine", "Guanine"], bins: ["T", "A", "G", "C"], answer: [1, 2, 0, 3], hints: ["Use complementary pairing."], explain: "Thymine → A. Cytosine → G. Adenine → T. Guanine → C." },
      { type: "mcq", q: "Where does transcription happen?", options: ["In the nucleus", "In the ribosome", "In the cell wall", "Outside the cell"], answer: 0, hints: ["DNA stays here.", "Copying happens where DNA is.", "Nucleus."], explain: "Transcription happens in the nucleus." },
      { type: "sort", q: "Classify bases in standard DNA and RNA.", items: ["Adenine", "Thymine", "Uracil"], bins: ["RNA only", "DNA only", "Both"], answer: [2, 1, 0], hints: ["Which base replaces thymine?"], explain: "Adenine → Both. Thymine → DNA only. Uracil → RNA only." },
      { type: "mcq", q: "What is a codon?", options: ["Three bases that code for one amino acid", "A whole gene", "A protein", "A chromosome"], answer: 0, hints: ["A triplet.", "On mRNA.", "Three bases."], explain: "A codon is three bases coding for one amino acid." },
      { type: "order", q: "Put protein synthesis in order.", items: ["DNA is transcribed to mRNA", "mRNA moves to the ribosome", "tRNA brings amino acids", "Amino acids join into a protein"], orderLabel: "first to last", hints: ["Copy first.", "Then move.", "Then build."], explain: "Transcription, move to ribosome, tRNA brings amino acids, protein forms." }
    ],
    reflect: { q: "What helped you most?", options: ["Base-pairing rules", "The DNA → RNA → protein flow", "Working an example", "Not sure"] },
    parent: "Your child learned how DNA is copied into RNA and used to make proteins.",
    teacher: "Shows DNA structure, base pairing, transcription and translation.",
    done: "DNA is transcribed to mRNA, which is translated into protein." },

  { id: "g12-genetics", grade: 12, subject: "Life Sciences", title: "Genetics and inheritance", topic: "Monohybrid crosses", domain: "Inquiry and Systems Thinking", category: "Problem Solving",
    caps: "CAPS Grade 12 Life Sciences, Term 2: Genetics and inheritance (genes, alleles, genotype, phenotype; dominance; monohybrid crosses; Punnett squares; blood groups)",
    intention: "Today I am using Punnett squares to predict inheritance.", prompt: "Why can two brown-eyed parents have a blue-eyed child?",
    lesson: [
      { h: "Key terms", say: "Genes come in versions called alleles. You inherit one allele from each parent. The genotype is the alleles you have. The phenotype is the trait you see.", html: chainRow(["Allele", "Genotype: Bb", "Phenotype: brown eyes"]) },
      { h: "Dominant and recessive", say: "A dominant allele shows even if there is only one copy. A recessive allele only shows if there are two copies. Capital letter for dominant, small letter for recessive.", html: chainRow(["BB: brown", "Bb: brown", "bb: blue"]) + P("<b>Homozygous</b>: two the same. <b>Heterozygous</b>: two different.") },
      { h: "Punnett squares", say: "A Punnett square shows possible offspring. If two Bb parents have children, there is a one in four chance of bb.", html: `<div class="passage-text"><p>&nbsp;&nbsp;&nbsp;&nbsp;B&nbsp;&nbsp;&nbsp;b</p><p>B&nbsp;&nbsp;BB&nbsp;Bb</p><p>b&nbsp;&nbsp;Bb&nbsp;&nbsp;bb</p></div>` + P("Ratio: 3 brown : 1 blue.") }
    ],
    example: { q: "A Tt plant (tall) is crossed with a tt plant (short). What fraction of offspring will be short?", steps: ["Tt gives T or t. tt gives t only.", "Offspring: Tt, Tt, tt, tt.", "Half are tt, so 1/2 are short."] },
    questions: [
      { type: "sort", q: "Separate genotype from phenotype.", items: ["Aa", "aa", "Brown eyes"], bins: ["Genotype", "Phenotype"], answer: [0, 0, 1], hints: ["Look for allele symbols."], explain: "Aa → Genotype. aa → Genotype. Brown eyes → Phenotype." },
      { type: "sort", q: "Classify the genotypes.", items: ["aa", "AA", "Aa"], bins: ["Homozygous", "Heterozygous"], answer: [0, 0, 1], hints: ["Do the alleles match?"], explain: "aa → Homozygous. AA → Homozygous. Aa → Heterozygous." },
      { type: "sort", q: "Match genotypes to probabilities for Aa × Aa.", items: ["Aa", "aa", "AA"], bins: ["¼", "½"], answer: [1, 0, 0], hints: ["List four equally likely combinations."], explain: "Aa → ½. aa → ¼. AA → ¼." },
      { type: "mcq", q: "Bb has brown eyes. What does this tell you?", options: ["Brown is dominant", "Blue is dominant", "Both show equally", "Nothing"], answer: 0, hints: ["B shows over b.", "Capital letter.", "Brown is dominant."], explain: "Only one B is needed, so brown is dominant." },
      { type: "mcq", q: "Crossing AA with aa gives offspring that are all …", options: ["Aa", "AA", "aa", "Half AA, half aa"], answer: 0, hints: ["AA gives A. aa gives a.", "Every child gets one of each.", "Aa."], explain: "All offspring are Aa." }
    ],
    reflect: { q: "What helped you most?", options: ["The Punnett square", "Learning the terms", "Capital and small letters", "Not sure"] },
    parent: "Your child used Punnett squares to predict inherited traits.",
    teacher: "Shows using genetic terminology, distinguishing dominance, and solving monohybrid crosses with Punnett squares.",
    done: "Use a Punnett square to predict the chance of each genotype and phenotype." },

  { id: "g12-evolution", grade: 12, subject: "Life Sciences", title: "Evolution by natural selection", topic: "Evolution", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    caps: "CAPS Grade 12 Life Sciences, Term 2: Evolution by natural selection (variation; Darwin's theory; artificial selection; speciation; evidence for evolution; human evolution and the Cradle of Humankind)",
    intention: "Today I am learning how natural selection causes species to change over time.", prompt: "How does antibiotic resistance show natural selection?",
    lesson: [
      { h: "Variation", say: "Individuals in a population vary. Some variation is inherited, coming from mutations and sexual reproduction.", html: PICS("🐞🐞🐞", "Ladybirds with different patterns") + P("Without variation, selection cannot happen.") },
      { h: "Natural selection", say: "More offspring are born than can survive. Individuals with helpful traits survive and reproduce more. They pass these traits on. Over many generations, the population changes.", html: chainRow(["Variation", "Competition", "Survival of the fittest", "Inheritance", "Change over time"]) + P("Charles Darwin and Alfred Russel Wallace described this in the 1850s.") },
      { h: "Evidence and South Africa", say: "Evidence comes from fossils, comparing anatomy, and DNA. South Africa's Cradle of Humankind is a World Heritage Site. It has important hominin fossils, such as Mrs Ples and Little Foot.", html: chainRow(["Fossils", "Anatomy", "DNA"]) + P("The <b>Cradle of Humankind</b> is near Johannesburg.") }
    ],
    example: { q: "Why do some bacteria survive antibiotics?", steps: ["Some bacteria have a mutation that gives resistance.", "The antibiotic kills the others; the resistant ones survive and multiply.", "Over time, the population becomes resistant. This is natural selection."] },
    questions: [
      { type: "order", q: "Order a natural selection explanation.", items: ["Individuals vary in a heritable trait", "Some leave more offspring because of the trait", "The trait becomes more common over generations"], orderLabel: "first to last", hints: ["Variation comes first."], explain: "Individuals vary in a heritable trait → Some leave more offspring because of the trait → The trait becomes more common over generations." },
      { type: "sort", q: "Group examples by selection pressure.", items: ["Drought favours tolerant plants", "Breeders choose cattle", "Farmer chooses seed parents"], bins: ["Artificial", "Natural"], answer: [1, 0, 0], hints: ["Who or what influences reproductive success?"], explain: "Drought favours tolerant plants → Natural. Breeders choose cattle → Artificial. Farmer chooses seed parents → Artificial." },
      { type: "mcq", q: "What is artificial selection?", options: ["Humans choosing which organisms breed", "Selection by weather", "Random mutation", "Extinction"], answer: 0, hints: ["Farmers and breeders.", "People choose.", "Humans select."], explain: "Humans choose which individuals reproduce." },
      { type: "mcq", q: "Where is the Cradle of Humankind?", options: ["Near Johannesburg, Gauteng", "Cape Town", "Durban", "Kimberley"], answer: 0, hints: ["Gauteng.", "Sterkfontein Caves.", "Near Johannesburg."], explain: "It is near Johannesburg." },
      { type: "order", q: "Put natural selection in order.", items: ["Variation exists", "Competition for survival", "Better-adapted individuals survive and reproduce", "Traits become more common"], orderLabel: "first to last", hints: ["Start with differences.", "Then struggle.", "Then inheritance."], explain: "Variation, competition, survival and reproduction, more common traits." }
    ],
    reflect: { q: "What helped you most?", options: ["The step-by-step process", "The bacteria example", "Fossil evidence", "Not sure"] },
    parent: "Your child learned how natural selection works and the evidence for evolution, including South Africa's Cradle of Humankind.",
    teacher: "Shows explaining natural selection, distinguishing artificial selection and identifying lines of evidence.",
    done: "Natural selection favours helpful traits, changing populations over many generations." },

  // ===================== GRADE 12 LIFE ORIENTATION =====================
  { id: "g12-exams", grade: 12, subject: "Life Orientation", title: "Exam writing strategies", topic: "Study skills: exam preparation", domain: "Creativity and Metacognition", category: "Planning and Organisation",
    caps: "CAPS Grade 12 Life Orientation: Study skills (exam writing skills; time management; managing exam stress)",
    intention: "Today I am planning how to prepare for and write final exams.", prompt: "Which strategy will help you most this exam season?",
    lesson: [
      { h: "Make a study timetable", say: "Work backwards from your exam dates. Give more time to harder subjects. Plan short sessions with breaks, and include rest days.", html: chainRow(["Exam dates", "Topics", "Daily plan", "Rest"]) + P("Use <b>past papers</b>: they show question styles and timing.") },
      { h: "In the exam", say: "Read the whole paper first. Plan your time using the marks. Start with questions you know to build confidence. Answer what is asked, and check your work at the end.", html: chainRow(["Read all", "Plan time", "Start strong", "Check"]) + P("About 1 minute per mark is a useful guide.") },
      { h: "Look after yourself", say: "Sleep matters more than late-night cramming. Eat regularly, drink water, move every day and take breaks. If you feel overwhelmed, talk to someone.", html: chainRow(["Sleep", "Eat", "Move", "Breaks", "Talk"]) }
    ],
    example: { q: "A paper is 150 marks in 3 hours. How much time for a 30-mark question?", steps: ["3 hours = 180 minutes for 150 marks.", "About 1,2 minutes per mark.", "30 marks ≈ 36 minutes."] },
    questions: [
      { type: "order", q: "Plan past-paper practice.", items: ["Attempt under timed conditions", "Mark against the guide", "Review missed skills", "Retry missed questions"], orderLabel: "first to last", hints: ["Try independently before checking."], explain: "Attempt under timed conditions → Mark against the guide → Review missed skills → Retry missed questions." },
      { type: "order", q: "Order exam actions.", items: ["Read instructions", "Allocate time by marks", "Write answers", "Review your work"], orderLabel: "first to last", hints: ["Check the requirements before starting."], explain: "Read instructions → Allocate time by marks → Write answers → Review your work." },
      { type: "sort", q: "Group preparation tasks.", items: ["Check exam venue", "Pack stationery", "Review formulas"], bins: ["Practical", "Revision"], answer: [0, 0, 1], hints: ["Separate logistics from studying."], explain: "Check exam venue → Practical. Pack stationery → Practical. Review formulas → Revision." },
      { type: "num", q: "A 100-mark paper lasts 2 hours. About how many minutes for a 25-mark section?", answer: "30", options: ["30", "25", "50", "60"], hints: ["120 minutes for 100 marks.", "1,2 minutes per mark.", "25 × 1,2."], explain: "About 30 minutes." },
      { type: "mcq", q: "Why start with questions you know?", options: ["To build confidence and secure marks", "To finish early", "It is required", "To confuse the marker"], answer: 0, hints: ["Easy marks first.", "Calm nerves.", "Confidence and marks."], explain: "It builds confidence and secures marks." }
    ],
    reflect: { q: "Which strategy will you use?", options: ["A study timetable", "Past papers", "Time per mark", "Sleep and breaks"] },
    parent: "Your child planned exam preparation and strategies for writing exams. Support with a quiet space and regular sleep.",
    teacher: "Shows planning a study timetable, exam time management and self-care strategies.",
    done: "Plan your study, manage time in the exam, and look after yourself." },

  { id: "g12-afterschool", grade: 12, subject: "Life Orientation", title: "Life after school", topic: "Careers: unemployment, entrepreneurship and change", domain: "Inquiry and Systems Thinking", category: "Flexible Thinking",
    caps: "CAPS Grade 12 Life Orientation: Careers and career choices (reasons for unemployment; innovative solutions; entrepreneurship; coping with change and the transition after school)",
    intention: "Today I am planning for life after school, including if things do not go to plan.", prompt: "What is your plan A, and what is your plan B?",
    lesson: [
      { h: "Many paths", say: "After school you might study, work, do a learnership, volunteer, or start a business. Many people combine paths, and plans often change.", html: chainRow(["Study", "Work", "Learnership", "Volunteer", "Business"]) + P("Have a <b>plan A</b> and a <b>plan B</b>.") },
      { h: "Facing unemployment", say: "Youth unemployment in South Africa is very high. While searching, keep building skills: volunteer, do free online courses, take short courses and network. Register on government youth employment platforms.", html: chainRow(["Volunteer", "Learn online", "Network", "Register"]) + P("A gap is not wasted if you keep <b>growing</b>.") },
      { h: "Entrepreneurship", say: "An entrepreneur spots a need and creates a business to meet it. Start small, test your idea with real customers, keep records, and learn from mistakes.", html: chainRow(["Spot a need", "Test small", "Keep records", "Learn"]) + P("Many successful businesses started with very little money.") }
    ],
    example: { q: "Lwando did not get into university this year. What could he do?", steps: ["Find out why: marks, late application, or space.", "Plan B: apply to a TVET college, a learnership, or improve marks with a supplementary or rewrite.", "Meanwhile: volunteer, do a free course, and reapply on time next year."] },
    questions: [
      { type: "order", q: "Plan two routes after school.", items: ["Identify your goal", "Compare routes to that goal", "Choose a first option and backup"], orderLabel: "first to last", hints: ["Start with the outcome."], explain: "Identify your goal → Compare routes to that goal → Choose a first option and backup." },
      { type: "sort", q: "Match activities to opportunities.", items: ["Starting a business", "Unpaid community work", "Work with formal learning"], bins: ["Volunteering", "Learnership", "Entrepreneurship"], answer: [2, 0, 1], hints: ["Look for the main purpose."], explain: "Starting a business → Entrepreneurship. Unpaid community work → Volunteering. Work with formal learning → Learnership." },
      { type: "order", q: "Order a small business trial.", items: ["Identify a customer need", "Make a sample for that need", "Ask customers to test it", "Revise using feedback"], orderLabel: "first to last", hints: ["Test before investing more."], explain: "Identify a customer need → Make a sample for that need → Ask customers to test it → Revise using feedback." },
      { type: "mcq", q: "What is networking?", options: ["Building relationships that can lead to opportunities", "Fixing computers", "Using only social media", "Applying online only"], answer: 0, hints: ["People you know.", "Contacts and connections.", "Relationships."], explain: "Networking means building helpful connections." },
      { type: "mcq", q: "Why test a business idea small first?", options: ["To learn cheaply before investing more", "To fail on purpose", "It is required by law", "To avoid customers"], answer: 0, hints: ["Less risk.", "Learn what works.", "Test cheaply."], explain: "Testing small reduces risk and teaches you quickly." }
    ],
    reflect: { q: "What will your next step be?", options: ["Write plan A and B", "Register for opportunities", "Start a small business idea", "Volunteer"] },
    parent: "Your child planned for life after school, including backup plans and entrepreneurship.",
    teacher: "Shows awareness of post-school pathways, strategies for unemployment, and entrepreneurial thinking.",
    done: "Have a plan A and a plan B, keep building skills, and consider starting something." },

  { id: "g12-citizen", grade: 12, subject: "Life Orientation", title: "Responsible citizenship", topic: "Democracy and human rights: voting and participation", domain: "Inquiry and Systems Thinking", category: "Reflection",
    caps: "CAPS Grade 12 Life Orientation: Democracy and human rights (responsible citizenship; participation in civic life; voting; the role of the IEC)",
    intention: "Today I am learning how to take part in democracy as an adult citizen.", prompt: "Why might some young people not vote, and what could change that?",
    lesson: [
      { h: "Voting", say: "South African citizens can register to vote from age 16 and vote from age 18. The Electoral Commission of South Africa, the IEC, runs elections and keeps them free and fair.", html: chainRow(["Register from 16", "Vote from 18", "IEC"]) + P("You need your <b>ID</b> to register and vote.") },
      { h: "Beyond voting", say: "Citizens also take part through ward committees, public participation in municipal plans, petitions, peaceful protest, and community organisations.", html: chainRow(["Ward committees", "Municipal plans", "Petitions", "Peaceful protest"]) + P("Your <b>ward councillor</b> represents your area in the municipality.") },
      { h: "Responsibilities", say: "Responsible citizens obey the law, pay taxes when they earn, respect others' rights, and stay informed.", html: chainRow(["Obey the law", "Pay taxes", "Respect rights", "Stay informed"]) }
    ],
    example: { q: "Thabo, 18, is unhappy that his street has no lights. What can he do?", steps: ["Contact his ward councillor and report it to the municipality.", "Attend a ward committee meeting or comment on the municipal plan.", "Make sure he is registered so he can vote in the next local election."] },
    questions: [
      { type: "mcq", q: "From what age can you vote in South Africa?", options: ["18", "16", "21", "25"], answer: 0, hints: ["You can register earlier.", "But vote at…", "18."], explain: "You can vote from 18." },
      { type: "sort", q: "Match civic roles.", items: ["Ward councillor", "IEC", "Voter"], bins: ["Manages elections", "Local representation", "Casts a ballot"], answer: [1, 0, 2], hints: ["Which role administers the process?"], explain: "Ward councillor → Local representation. IEC → Manages elections. Voter → Casts a ballot." },
      { type: "order", q: "Order a local service request.", items: ["Record the issue", "Submit the report", "Save the reference number", "Follow up using that number"], orderLabel: "first to last", hints: ["Collect details first."], explain: "Record the issue → Submit the report → Save the reference number → Follow up using that number." },
      { type: "sort", q: "Group participation methods.", items: ["Sign a petition", "Cast a ballot", "Submit a joint letter"], bins: ["Collective request", "Voting"], answer: [0, 1, 0], hints: ["Separate elections from requests."], explain: "Sign a petition → Collective request. Cast a ballot → Voting. Submit a joint letter → Collective request." },
      { type: "mcq", q: "Which is a citizen's responsibility?", options: ["Respecting other people's rights", "Ignoring the law", "Avoiding all taxes", "Only caring about yourself"], answer: 0, hints: ["Rights come with duties.", "Others have rights too.", "Respect."], explain: "Respecting others' rights is a key responsibility." }
    ],
    reflect: { q: "How will you take part?", options: ["Register to vote", "Contact my councillor", "Join a community group", "Stay informed"] },
    parent: "Your child learned how citizens take part in democracy, including registering to vote.",
    teacher: "Shows knowledge of voting rights, the IEC, local government participation and civic responsibilities.",
    done: "Register, vote, and take part in your community's decisions." }
];
const WORDS_G12 = {
  "g12-sequences": { words: [["➕", "Common difference", "the amount added each time"], ["✖️", "Common ratio", "the number multiplied each time"]] },
  "g12-calculus": { words: [["📈", "Derivative", "the gradient of a curve at a point"], ["🔄", "Turning point", "where the graph changes direction"]] },
  "g12-annuities": { words: [["💰", "Annuity", "a series of equal payments"], ["🏠", "Bond", "a home loan"]] },
  "g12-novel": { words: [["🔣", "Symbol", "an object that stands for an idea"], ["👵", "Makhulu", "isiXhosa for grandmother"], ["🏡", "Stoep", "a veranda"], ["🐦", "Hadeda", "a large, noisy South African ibis"]] },
  "g12-comprehension": { words: [["🔍", "Inferential", "reading between the lines"], ["⚖️", "Evaluative", "giving your judgement with reasons"]] },
  "g12-speech": { words: [["🪝", "Hook", "an opening that grabs attention"], ["⭐", "STAR", "Situation, Task, Action, Result"]] },
  "g12-dna": { words: [["🧬", "Double helix", "the twisted-ladder shape of DNA"], ["📝", "Transcription", "copying DNA into mRNA"], ["🔤", "Codon", "three bases that code for an amino acid"]] },
  "g12-genetics": { words: [["🧬", "Allele", "a version of a gene"], ["🔡", "Genotype", "the alleles you have"], ["👁️", "Phenotype", "the trait you can see"]] },
  "g12-evolution": { words: [["🦕", "Fossil", "remains of ancient life preserved in rock"], ["🧭", "Natural selection", "better-adapted individuals survive and reproduce more"]] },
  "g12-exams": { words: [["📅", "Study timetable", "a plan of what to study and when"], ["📄", "Past paper", "a previous exam used for practice"]] },
  "g12-afterschool": { words: [["💡", "Entrepreneur", "someone who starts a business to meet a need"], ["🤝", "Networking", "building helpful connections"]] },
  "g12-citizen": { words: [["🗳️", "IEC", "the Electoral Commission of South Africa"], ["🏘️", "Ward councillor", "the person who represents your area in the municipality"]] }
};
Object.assign(WORDS, WORDS_G12);
