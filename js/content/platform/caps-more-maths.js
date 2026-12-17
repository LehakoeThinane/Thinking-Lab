"use strict";

// ---------- More CAPS Mathematics, Grades R to 9, for the new app only. Original content. ----------
// One extra lesson per grade, each on a CAPS content area the shared set didn't cover yet at that grade (data handling,
// shape and space, measurement). Shared CAPS-aligned lessons (no curriculum tag). Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const MA = { subject: "Mathematics", domain: "Logical and Analytical Thinking" };
  const caps = (grade, focus) => `CAPS Grade ${grade === 0 ? "R" : grade} Mathematics: ${focus}`;
  const BIG = t => `<p style="font-size:2rem;margin:0">${t}</p>`;

  PLATFORM_UNITS.push(
  { ...MA, id: "mr-sorting-data", grade: 0, title: "Sorting and counting", topic: "Data handling: sorting objects",
    category: "Pattern Thinking", caps: caps(0, "Data handling: sort a collection of objects and count how many in each group"),
    intention: "Today I am sorting things into groups and counting them.", prompt: "How could you sort your toys?",
    lesson: [
      { h: "Sorting", say: "We can sort things into groups that are the same in some way, like by colour or by shape.", html: BIG("🍎🍎🍌🍌🍌") },
      { h: "Counting each group", say: "After sorting, count each group. Here there are two apples and three bananas.", html: P("Apples: 2. Bananas: 3.") },
      { h: "Which has more?", say: "Now we can say which group has more. Three bananas is more than two apples.", html: P("3 is more than 2.") }
    ],
    example: { q: "🔴🔴🔵: how many red?", steps: ["Look for the red ones.", "Count them: one, two.", "There are 2 red."] },
    questions: [
      { type: "num", q: "🍎🍎🍎🍌: how many apples?", answer: "3", options: ["3", "1", "4", "2"], hints: ["Point to each apple.", "One, two, three.", "3."], explain: "There are 3 apples." },
      { type: "sort", q: "Sort by shape.", items: ["⚪", "🟥", "⚪", "🟥"], bins: ["Circles", "Squares"], answer: [0, 1, 0, 1], hints: ["Circles are round.", "Squares have corners.", "Round ones go together."], explain: "The round ones are circles; the ones with corners are squares." },
      { type: "sort", q: "Sort the animals. Then count each group.", items: ["Puppy", "Kitten", "Dog"], bins: ["Cats", "Dogs"], answer: [1, 0, 1], hints: ["A puppy is a young dog."], explain: "There are two in the dog group and one in the cat group." }
    ],
    reflect: R("Sorting first", "Counting each group", "The pictures"),
    parent: "Your child sorted objects into groups and counted them. Sort laundry or toys together and count each group.",
    teacher: "Shows sorting a collection by one attribute and comparing group sizes (CAPS Grade R Mathematics: data handling).",
    done: "Sort into groups, then count each group." },

  { ...MA, id: "m1-2d-shapes", grade: 1, title: "2-D shapes", topic: "Space and shape: 2-D shapes",
    category: "Pattern Thinking", caps: caps(1, "Space and shape: recognise and name 2-D shapes (circles, triangles, squares and rectangles)"),
    intention: "Today I am naming shapes by counting their sides and corners.", prompt: "What shapes can you see around you?",
    lesson: [
      { h: "Sides and corners", say: "Flat shapes have sides and corners. Count them to name the shape.", html: chainRow(["Count the sides", "Count the corners", "Name the shape"]) },
      { h: "Four shapes", say: "A triangle has 3 sides. A square has 4 sides that are all the same length. A rectangle has 4 sides, two long and two short. A circle is round and has no corners.", html: BIG("🔺 🟥 ▬ ⚪") },
      { h: "Shapes around us", say: "A window may be a rectangle. A clock may be a circle. A slice of sandwich may be a triangle.", html: P("Look for shapes at home and at school.") }
    ],
    example: { q: "A shape has 3 sides and 3 corners. What is it?", steps: ["Count the sides: 3.", "A shape with 3 sides is a triangle.", "It is a triangle."] },
    questions: [
      { type: "sort", q: "Match each shape to its number of straight sides.", items: ["Square", "Triangle", "Circle", "Rectangle"], bins: ["0", "3", "4"], answer: [2, 1, 0, 2], hints: ["Trace the edge and count the straight sides."], explain: "A circle has no straight sides, a triangle has three and both a square and a rectangle have four." },
      { type: "mcq", q: "Which shape has no corners?", options: ["Circle", "Square", "Triangle", "Rectangle"], answer: 0, hints: ["It is round.", "Like a coin.", "Circle."], explain: "A circle is round and has no corners." },
      { type: "mcq", q: "A shape has 4 sides: two long and two short. What is it?", options: ["Rectangle", "Square", "Triangle", "Circle"], answer: 0, hints: ["4 sides: square or rectangle.", "The sides are not all the same.", "Rectangle."], explain: "A rectangle has two long sides and two short sides." },
      { type: "sort", q: "Sort these shapes.", items: ["🔺", "⚪", "🟥", "🔵"], bins: ["Has corners", "No corners"], answer: [0, 1, 0, 1], hints: ["Round shapes have no corners.", "Triangles and squares have corners.", "Circles go together."], explain: "The triangle and square have corners; the circles don't." }
    ],
    reflect: R("Counting sides", "The shape pictures", "Shapes around us"),
    parent: "Your child named circles, triangles, squares and rectangles by counting sides and corners. Go on a shape hunt at home.",
    teacher: "Shows recognising and naming 2-D shapes using sides and corners (CAPS Grade 1 Mathematics: space and shape).",
    done: "Count the sides and corners to name a shape." },

  { ...MA, id: "m2-tally", grade: 2, title: "Tallies and pictographs", topic: "Data handling: tallies and pictographs",
    category: "Pattern Thinking", caps: caps(2, "Data handling: collect and organise data with tally marks, and read pictographs"),
    intention: "Today I am counting with tally marks and reading a pictograph.", prompt: "How could you find out the class's favourite fruit?",
    lesson: [
      { h: "Tally marks", say: "A tally mark is a short line for each thing you count. The fifth line crosses the first four, so you can count in fives.", html: `<svg role="img" aria-label="Four upright marks crossed by a fifth, then two single marks" viewBox="0 0 128 48" width="160"><path d="M8 6V42 M24 6V42 M40 6V42 M56 6V42 M2 38L62 10 M88 6V42 M104 6V42" fill="none" stroke="currentColor" stroke-width="3"/></svg>` + P("That is 5 + 2 = 7.") },
      { h: "A pictograph", say: "A pictograph uses small pictures to show data. Each picture stands for one, or sometimes for more than one.", html: P("🍎🍎🍎 apple · 🍌🍌 banana") },
      { h: "Reading it", say: "To read a pictograph, count the pictures in each row. The longest row is the most popular.", html: P("Most popular: apple (3).") }
    ],
    example: { q: "There is one crossed tally group and three single marks. How many marks are there?", steps: ["The crossed group is 5.", "Then 3 more.", "5 + 3 = 8."] },
    questions: [
      { type: "sort", q: "Each full tally group is five. Match the groups to their totals.", items: ["Two full groups", "One full group", "Three full groups"], bins: ["15", "10", "5"], answer: [1, 2, 0], hints: ["Count in fives. Say one number for each full group."], explain: "One full group is five, two make ten and three make fifteen." },
      { type: "order", q: "Put the tally counts in order. Start with the fewest marks.", items: ["Four single marks", "One full group of five", "One full group and one more", "Two full groups of five"], orderLabel: "first to last", hints: ["A full group is worth five marks."], explain: "The counts go from four to five to six to ten." },
      { type: "mcq", q: "Pictograph: 🍊🍊🍊🍊 oranges, 🍇🍇 grapes. Which fruit is more popular?", options: ["Oranges", "Grapes"], answer: 0, fixed: true, hints: ["Count each row.", "4 and 2.", "4 is more."], explain: "4 oranges is more than 2 grapes." },
      { type: "num", q: "In a pictograph, each ⭐ means 2 children. A row has ⭐⭐⭐. How many children?", answer: "6", options: ["6", "3", "5", "2"], hints: ["Each star is 2.", "Count in twos: 2, 4, 6.", "6."], explain: "3 stars × 2 = 6 children." }
    ],
    reflect: R("Counting in fives", "The pictograph", "The example"),
    parent: "Your child counted with tally marks and read a pictograph. Make a tally of cars of different colours passing your home.",
    teacher: "Shows recording with tally marks in groups of five and interpreting pictographs, including a 1:2 key (CAPS Grade 2 Mathematics: data handling).",
    done: "Cross every fifth tally, and count the pictures in each row." },

  { ...MA, id: "m3-symmetry", grade: 3, title: "Lines of symmetry", topic: "Space and shape: symmetry",
    category: "Pattern Thinking", caps: caps(3, "Space and shape: recognise lines of symmetry in 2-D shapes and pictures"),
    intention: "Today I am finding lines of symmetry.", prompt: "What do you notice about a butterfly's wings?",
    lesson: [
      { h: "Two matching halves", say: "A shape is symmetrical if you can fold it so the two halves match exactly. The fold line is called the line of symmetry.", html: BIG("🦋") },
      { h: "More than one line", say: "Some shapes have more than one line of symmetry. A square has four. A circle has many.", html: P("Square: 4 lines of symmetry.") },
      { h: "No line", say: "Some shapes have no line of symmetry, because no fold makes the halves match.", html: P("Try folding: do the halves match?") }
    ],
    example: { q: "Does the letter A have a line of symmetry?", steps: ["Imagine folding A down the middle, top to bottom.", "The left and right halves match.", "Yes, it has a vertical line of symmetry."] },
    questions: [
      { type: "mcq", q: "What is a line of symmetry?", options: ["A fold line where both halves match", "The longest side of a shape", "A line that goes round the shape", "Any line inside a shape"], answer: 0, hints: ["Think about folding.", "Both sides are the same.", "Matching halves."], explain: "A line of symmetry divides a shape into two matching halves." },
      { type: "sort", q: "Match each shape to its number of lines of symmetry.", items: ["Square", "Non-square rectangle", "Equilateral triangle"], bins: ["3", "4", "2"], answer: [1, 2, 0], hints: ["Imagine folding the shape so both halves match exactly."], explain: "A square has four matching folds, a non-square rectangle has two and an equilateral triangle has three." },
      { type: "sort", q: "Which letters have a line of symmetry?", items: ["A", "F", "M", "J"], bins: ["Symmetrical", "Not symmetrical"], answer: [0, 1, 0, 1], hints: ["Fold each letter down the middle.", "A and M match.", "F and J don't."], explain: "A and M have a line of symmetry; F and J don't." },
      { type: "mcq", q: "Which of these is symmetrical?", options: ["A butterfly", "A hand print of one hand", "The letter G", "A question mark"], answer: 0, hints: ["Look at both wings.", "They match.", "A butterfly."], explain: "A butterfly's wings match on both sides." }
    ],
    reflect: R("Imagining the fold", "The square example", "Sorting the letters"),
    parent: "Your child found lines of symmetry in shapes and letters. Fold paper shapes together to test them.",
    teacher: "Shows identifying lines of symmetry in 2-D shapes and letters (CAPS Grade 3 Mathematics: space and shape).",
    done: "Fold it in your mind: if both halves match, that's a line of symmetry." },

  { ...MA, id: "m4-time", grade: 4, title: "Time: clocks and calendars", topic: "Measurement: time",
    category: "Problem Solving", caps: caps(4, "Measurement: time, including analogue and digital clocks, 12- and 24-hour time, and calendars"),
    intention: "Today I am reading 12-hour and 24-hour time and working out how long things take.", prompt: "What time does school start, and how long is a school day?",
    lesson: [
      { h: "12-hour and 24-hour time", say: "In 12-hour time we say a.m. before midday and p.m. after midday. In 24-hour time, afternoon hours continue past 12: 1 p.m. is 13:00.", html: P("3:30 p.m. = 15:30") },
      { h: "Elapsed time", say: "To find how long something takes, count on from the start time to the end time, in hours and then minutes.", html: chainRow(["Start 08:15", "+ 2 h → 10:15", "+ 30 min → 10:45"]) },
      { h: "Calendars", say: "A calendar shows days, weeks and months. There are 7 days in a week and 12 months in a year.", html: P("1 week = 7 days · 1 year = 12 months") }
    ],
    example: { q: "A film starts at 14:00 and ends at 15:45. How long is it?", steps: ["14:00 to 15:00 is 1 hour.", "15:00 to 15:45 is 45 minutes.", "1 hour 45 minutes."] },
    questions: [
      { type: "sort", q: "Match each afternoon or evening time to the 24-hour clock.", items: ["4 p.m.", "7 p.m.", "2 p.m."], bins: ["14:00", "16:00", "19:00"], answer: [1, 2, 0], hints: ["Add twelve to an afternoon hour after noon."], explain: "Four becomes 16, seven becomes 19 and two becomes 14." },
      { type: "mcq", q: "A lesson starts at 09:10 and lasts 45 minutes. When does it end?", options: ["09:55", "10:55", "09:45", "10:10"], answer: 0, hints: ["Add 45 minutes to 09:10.", "10 + 45 = 55.", "09:55."], explain: "09:10 + 45 minutes = 09:55." },
      { type: "num", q: "How many days are in 3 weeks?", answer: "21", options: ["21", "10", "14", "30"], hints: ["1 week is 7 days.", "3 × 7.", "21."], explain: "3 × 7 = 21 days." },
      { type: "order", q: "Put these times on the same day in order, earliest first.", items: ["7:30 a.m.", "12 noon", "16:00", "7:30 p.m."], orderLabel: "first to last", hints: ["Convert both half past seven times to 24-hour time."], explain: "07:30 comes before noon. 16:00 comes before 19:30." }
    ],
    reflect: R("Adding 12 for p.m.", "Counting on", "The example"),
    parent: "Your child converted between 12-hour and 24-hour time and calculated how long things take. Ask them to read times on a phone or bus timetable.",
    teacher: "Shows converting between 12- and 24-hour time, calculating elapsed time and using calendar facts (CAPS Grade 4 Mathematics: time).",
    done: "Add 12 for p.m. times, and count on hours then minutes." },

  { ...MA, id: "m5-perimeter-area", grade: 5, title: "Perimeter and area", topic: "Measurement: perimeter and area",
    category: "Problem Solving", caps: caps(5, "Measurement: perimeter of polygons and area by counting square units"),
    intention: "Today I am finding the perimeter and area of shapes.", prompt: "How much fencing would you need around a garden?",
    lesson: [
      { h: "Perimeter", say: "Perimeter is the distance all the way around a shape. Add the lengths of all the sides.", html: P("Rectangle 5 cm by 3 cm: 5 + 3 + 5 + 3 = 16 cm") },
      { h: "Area", say: "Area is the amount of flat space inside a shape. We measure it in square units, like square centimetres.", html: P("Count the squares inside: that is the area.") },
      { h: "Rectangles", say: "For a rectangle, you can find the area by multiplying the length by the breadth.", html: P("5 cm × 3 cm = 15 cm²") }
    ],
    example: { q: "A square has sides of 4 cm. Find its perimeter and area.", steps: ["Perimeter: 4 + 4 + 4 + 4 = 16 cm.", "Area: 4 × 4 = 16 cm².", "Same number, different units and meaning."] },
    questions: [
      { type: "sort", q: "Match each rectangle to its perimeter. Sides are in centimetres.", items: ["6 by 2", "5 by 2", "4 by 5"], bins: ["14 cm", "18 cm", "16 cm"], answer: [2, 0, 1], hints: ["Double the sum of two adjacent sides."], explain: "The side sums are 8, 7 and 9. Doubling them gives 16, 14 and 18 cm." },
      { type: "num", q: "What is the area of that 6 cm by 2 cm rectangle, in cm²?", answer: "12", options: ["12", "16", "8", "36"], hints: ["Area = length × breadth.", "6 × 2.", "12."], explain: "6 × 2 = 12 cm²." },
      { type: "mcq", q: "You want to put a fence around a garden. Do you need the perimeter or the area?", options: ["Perimeter", "Area"], answer: 0, fixed: true, hints: ["A fence goes around the edge.", "Around means perimeter.", "Perimeter."], explain: "A fence goes around the edge, so you need the perimeter." },
      { type: "sort", q: "Group the units by what they measure.", items: ["cm²", "m", "cm", "m²"], bins: ["Length", "Area"], answer: [1, 0, 0, 1], hints: ["Look for the small raised two."], explain: "Area uses square units. Length uses metres or centimetres." }
    ],
    reflect: R("Around vs inside", "Length × breadth", "The example"),
    parent: "Your child found the perimeter and area of rectangles. Measure a table or room together.",
    teacher: "Shows distinguishing perimeter and area and calculating each for rectangles (CAPS Grade 5 Mathematics: measurement).",
    done: "Perimeter goes around the edge; area is the space inside." },

  { ...MA, id: "m6-angles", grade: 6, title: "Angles", topic: "Space and shape: angles",
    category: "Pattern Thinking", caps: caps(6, "Space and shape: recognise, describe and compare angles (acute, right, obtuse, straight and reflex)"),
    intention: "Today I am naming angles by comparing them with a right angle.", prompt: "Where can you see a square corner?",
    lesson: [
      { h: "The right angle", say: "A right angle is a square corner, like the corner of a page. It measures 90 degrees.", html: P("Right angle = 90°") },
      { h: "Smaller and bigger", say: "An acute angle is smaller than a right angle. An obtuse angle is bigger than a right angle but smaller than a straight line.", html: chainRow(["Acute: less than 90°", "Right: 90°", "Obtuse: 90° to 180°"]) },
      { h: "Straight and reflex", say: "A straight angle is 180 degrees, a straight line. A reflex angle is bigger than 180 degrees.", html: P("Straight = 180° · Reflex: more than 180°") }
    ],
    example: { q: "An angle measures 120°. What kind is it?", steps: ["It is more than 90°.", "It is less than 180°.", "It is obtuse."] },
    questions: [
      { type: "mcq", q: "What kind of angle is 45°?", options: ["Acute", "Right", "Obtuse", "Reflex"], answer: 0, hints: ["Compare with 90°.", "It is smaller.", "Acute."], explain: "45° is less than 90°, so it is acute." },
      { type: "sort", q: "Match each angle to its type.", items: ["200°", "90°", "120°"], bins: ["Right", "Obtuse", "Reflex"], answer: [2, 0, 1], hints: ["Compare each angle with a right angle and a straight angle."], explain: "A right angle is 90°. An angle of 120° is obtuse and 200° is reflex." },
      { type: "sort", q: "Sort these angles.", items: ["30°", "150°", "80°", "100°"], bins: ["Acute", "Obtuse"], answer: [0, 1, 0, 1], hints: ["Acute is less than 90°.", "Obtuse is between 90° and 180°.", "30° and 80° are acute."], explain: "30° and 80° are acute; 150° and 100° are obtuse." },
      { type: "num", q: "How many degrees is a straight angle?", answer: "180", options: ["180", "90", "360", "100"], hints: ["Two right angles make a straight line.", "90 + 90.", "180."], explain: "A straight angle is 180°." }
    ],
    reflect: R("Comparing with 90°", "The angle chain", "The example"),
    parent: "Your child named angles as acute, right, obtuse, straight or reflex. Spot angles in doors opening at different widths.",
    teacher: "Shows classifying angles by comparison with right and straight angles (CAPS Grade 6 Mathematics: space and shape).",
    done: "Compare with 90° and 180° to name an angle." },

  { ...MA, id: "m7-area-triangle", grade: 7, title: "Area of triangles", topic: "Measurement: area and perimeter of 2-D shapes",
    category: "Problem Solving", caps: caps(7, "Measurement: area and perimeter of squares, rectangles and triangles, including converting units"),
    intention: "Today I am calculating the area of triangles.", prompt: "How is a triangle related to a rectangle?",
    lesson: [
      { h: "Half a rectangle", say: "Cut a rectangle along its diagonal and you get two equal triangles. So a triangle's area is half of base times height.", html: P("Area of △ = ½ × base × height") },
      { h: "The height", say: "The height must be perpendicular to the base: it meets the base at a right angle. It is not always a side of the triangle.", html: P("Height ⟂ base") },
      { h: "Units", say: "Area is in square units. If the base and height are in centimetres, the area is in square centimetres.", html: P("cm × cm = cm²") }
    ],
    example: { q: "A triangle has a base of 10 cm and a height of 6 cm. Find its area.", steps: ["½ × base × height.", "½ × 10 × 6.", "30 cm²."] },
    questions: [
      { type: "order", q: "Order the calculation for a triangle with base 8 cm and height 5 cm.", items: ["8 × 5 ÷ 2", "40 ÷ 2", "20 cm²"], orderLabel: "first to last", hints: ["Multiply the base and height first."], explain: "The triangle covers half the corresponding rectangle." },
      { type: "sort", q: "Match each rectangle to the area of half of it.", items: ["12 cm × 4 cm", "6 cm × 4 cm", "8 cm × 4 cm"], bins: ["12 cm²", "16 cm²", "24 cm²"], answer: [2, 0, 1], hints: ["Multiply the dimensions and halve the result."], explain: "Half of 48 is 24. Half of 24 is 12 and half of 32 is 16." },
      { type: "mcq", q: "The height of a triangle must be…", options: ["perpendicular to the base", "the longest side", "parallel to the base", "half the base"], answer: 0, hints: ["It meets the base at a right angle.", "Perpendicular means at 90°.", "Perpendicular."], explain: "The height is measured perpendicular to the base." },
      { type: "num", q: "A triangle has an area of 18 cm² and a base of 6 cm. What is its height in cm?", answer: "6", options: ["6", "3", "12", "108"], hints: ["18 = ½ × 6 × h.", "18 = 3 × h.", "h = 6."], explain: "18 = ½ × 6 × h = 3h, so h = 6 cm." }
    ],
    reflect: R("Half a rectangle", "Finding the height", "The example"),
    parent: "Your child calculated the area of triangles as half of base times height.",
    teacher: "Shows deriving and applying A = ½bh, including identifying the perpendicular height and solving for a missing dimension (CAPS Grade 7 Mathematics).",
    done: "Area of a triangle = ½ × base × perpendicular height." },

  { ...MA, id: "m8-averages", grade: 8, title: "Mean, median and mode", topic: "Data handling: summarising data",
    category: "Problem Solving", caps: caps(8, "Data handling: summarise data with measures of central tendency (mean, median, mode) and the range"),
    intention: "Today I am finding the mean, median, mode and range of a data set.", prompt: "What does 'average' really mean?",
    lesson: [
      { h: "Mean", say: "The mean is the total of all the values divided by how many values there are.", html: P("Mean = total ÷ number of values") },
      { h: "Median and mode", say: "The median is the middle value when the data is in order. The mode is the value that appears most often.", html: chainRow(["Order the data", "Middle → median", "Most often → mode"]) },
      { h: "Range", say: "The range is the highest value minus the lowest. It shows how spread out the data is.", html: P("Range = highest − lowest") }
    ],
    example: { q: "Test marks: 4, 7, 7, 8, 9. Find the mean, median, mode and range.", steps: ["Mean: 35 ÷ 5 = 7.", "Median: the middle value is 7. Mode: 7 appears twice.", "Range: 9 − 4 = 5."] },
    questions: [
      { type: "order", q: "Find the mean of 3, 5 and 7.", items: ["Add the values", "Divide 15 by the number of values", "Record 5"], orderLabel: "first to last", hints: ["The mean shares the total equally."], explain: "Add the values → Divide 15 by the number of values → Record 5." },
      { type: "order", q: "Put the values in ascending order to find the median.", items: ["2", "4", "5", "8", "12"], orderLabel: "first to last", hints: ["Find the middle after sorting."], explain: "The median is 5." },
      { type: "num", q: "Find the mode of 2, 3, 3, 4, 3, 5.", answer: "3", options: ["3", "4", "2", "5"], hints: ["Which value appears most?", "3 appears three times.", "3."], explain: "3 appears most often, so the mode is 3." },
      { type: "num", q: "Find the range of 12, 5, 20, 8.", answer: "15", options: ["15", "20", "5", "45"], hints: ["Highest is 20.", "Lowest is 5.", "20 − 5."], explain: "20 − 5 = 15." }
    ],
    reflect: R("Ordering first", "The four measures", "The example"),
    parent: "Your child found the mean, median, mode and range. Try them on the family's ages.",
    teacher: "Shows calculating mean, median, mode and range for a small data set (CAPS Grade 8 Mathematics: data handling).",
    done: "Mean shares out the total, median is the middle, mode is most common, range is the spread." },

  { ...MA, id: "m9-volume", grade: 9, title: "Volume and surface area of prisms", topic: "Measurement: surface area and volume of 3-D objects",
    category: "Problem Solving", caps: caps(9, "Measurement: surface area and volume of cubes, rectangular prisms, triangular prisms and cylinders"),
    intention: "Today I am calculating the volume and surface area of prisms.", prompt: "How much water fits in a fish tank?",
    lesson: [
      { h: "Volume of a prism", say: "The volume of any prism is the area of its base multiplied by its height.", html: P("V = area of base × height") },
      { h: "Rectangular prism", say: "For a rectangular prism, that is length times breadth times height. Volume is in cubic units.", html: P("V = l × b × h (cm³)") },
      { h: "Surface area", say: "Surface area is the total area of all the faces. A rectangular prism has six faces, in three matching pairs.", html: P("SA = 2(lb + lh + bh)") }
    ],
    example: { q: "A box is 5 cm long, 4 cm wide and 3 cm high. Find its volume.", steps: ["V = l × b × h.", "5 × 4 × 3.", "60 cm³."] },
    questions: [
      { type: "order", q: "Order cubes by volume, smallest first.", items: ["Side 2 cm", "Side 3 cm", "Side 5 cm"], orderLabel: "first to last", hints: ["Cube each edge length."], explain: "Volumes are 8, 27 and 125 cm³." },
      { type: "sort", q: "Match dimensions in cm to volume.", items: ["2 × 3 × 4", "4 × 5 × 4", "2 × 4 × 10"], bins: ["80 cm³", "24 cm³"], answer: [1, 0, 0], hints: ["Multiply all three lengths."], explain: "2 × 3 × 4 → 24 cm³. 4 × 5 × 4 → 80 cm³. 2 × 4 × 10 → 80 cm³." },
      { type: "num", q: "What is the surface area of a cube with sides of 2 cm, in cm²?", answer: "24", options: ["24", "8", "12", "16"], hints: ["A cube has 6 faces.", "Each face is 2 × 2 = 4 cm².", "6 × 4."], explain: "6 faces × 4 cm² = 24 cm²." },
      { type: "mcq", q: "You want to know how much water a tank holds. Do you need the volume or the surface area?", options: ["Volume", "Surface area"], answer: 0, fixed: true, hints: ["Water fills the space inside.", "Space inside is volume.", "Volume."], explain: "The space inside is the volume." }
    ],
    reflect: R("Base area × height", "Counting faces", "The example"),
    parent: "Your child calculated the volume and surface area of boxes. Measure a cereal box together.",
    teacher: "Shows calculating volume and surface area of rectangular prisms and cubes (CAPS Grade 9 Mathematics: measurement).",
    done: "Volume = base area × height; surface area adds up every face." }
  );

  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "mr-sorting-data": w(["🧺", "Sort", "put things that are the same together"], ["🔢", "Count", "say one number for each thing"], ["⬆️", "More", "a bigger number"]),
    "m1-2d-shapes": w(["📐", "Side", "a straight edge of a shape"], ["📍", "Corner", "where two sides meet"], ["🔺", "Triangle", "a shape with 3 sides"]),
    "m2-tally": w(["✏️", "Tally mark", "a short line drawn for each thing you count"], ["🖼️", "Pictograph", "a chart that uses pictures to show how many"], ["🗝️", "Key", "tells you what each picture stands for"]),
    "m3-symmetry": w(["🦋", "Symmetry", "both halves match exactly"], ["📏", "Line of symmetry", "the fold line where both halves match"], ["🪞", "Match", "look exactly the same"]),
    "m4-time": w(["🕰️", "Analogue clock", "a clock with hands"], ["⌚", "24-hour time", "time written from 00:00 to 23:59"], ["⏳", "Elapsed time", "how much time has passed"]),
    "m5-perimeter-area": w(["🔲", "Perimeter", "the distance all the way around a shape"], ["⬛", "Area", "the flat space inside a shape"], ["📏", "Breadth", "how wide something is"]),
    "m6-angles": w(["📐", "Right angle", "a square corner of 90 degrees"], ["🔪", "Acute", "smaller than a right angle"], ["🪭", "Obtuse", "bigger than a right angle but less than a straight line"]),
    "m7-area-triangle": w(["⬇️", "Base", "the side a shape stands on"], ["↕️", "Perpendicular height", "the straight-up distance at a right angle to the base"], ["½", "Half", "one of two equal parts"]),
    "m8-averages": w(["➗", "Mean", "the total shared equally between all the values"], ["🎯", "Median", "the middle value when the data is in order"], ["🔁", "Mode", "the value that appears most often"]),
    "m9-volume": w(["📦", "Prism", "a 3-D shape with the same shape all the way through"], ["🧊", "Volume", "how much space is inside a 3-D shape"], ["🎁", "Surface area", "the total area of all the faces"])
  });
}
