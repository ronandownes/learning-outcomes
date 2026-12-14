// The PDF page is two ahead of the printed page in the combined STEM specification.
// The text below consists of independent planning examples. Null = no separate
// outcome in this cell of the published table. It says nothing about a particular child.
const primaryStrands = [
  ["maths","Number",80,[
    ["uses","Uses of number","Find a number that tells how many. Find another that tells which bus to take.",null,null,null],
    ["count","Numeration and counting","Touch each counter once. What does the last number tell you?","Count the same collection in twos and fives. How could you check the total?",null,null],
    ["place","Place value and base ten","Exchange ten loose sticks for a bundle. Show fourteen.","Compare the two 4s in 44. Estimate roughly where 44 belongs on a line to 100.","Show 346 as 34 tens and 6 units. Can you regroup it a different way?","Order 0.6, 58% and five eighths. Explain how you compared them."],
    ["sets","Sets and operations","Split eight counters between two hands. How many different splits can you show?","Show two ways to work out 43 − 19. How could addition check the result?","Use an array of 24 dots to connect multiplication and division. What additions and subtractions can you see?","Choose a method for 6 × 19. Explain why it works and use an estimate to check the answer."],
    ["fractions","Fractions","Show half of a strip, a rectangle and six counters.","Fold a strip in half, then in half again. Which two names describe the same length?","Order ½, ⅔ and ¾. How could you show ⅔ of 18 in two ways?","Show ¾ as a decimal and a percentage. Split 20 counters in the ratio 3 to 2."]
  ]],
  ["maths","Algebra",77,[
    ["patterns","Patterns, rules and relationships","Continue a pattern of sounds. Invent one that a partner can repeat.","Describe how a row of tiles grows or shrinks at each step.","Use the rule for a growing pattern to predict a later term. Record how two quantities change together.","Explain why a rule always works. Show the same relationship with a diagram, words and symbols."],
    ["equations","Expressions and equations",null,"What must the missing picture stand for in 4 + □ = 9?","Show the same missing amount with a box, a letter and a sentence.","Turn a story about equal groups into an equation. Solve it and check the solution against the story."]
  ]],
  ["maths","Data and Chance",78,[
    ["data","Data","Sort a collection and show which group has most. Tell a partner how you know.","Ask a question about the class, keep a tally and use it to answer the question.","Choose how to collect and display data. Explain one pattern and one limitation.","Compare two groups. Select a useful summary and a graph. Which conclusions does the evidence support?"],
    ["chance","Chance",null,null,"Predict what could happen when you spin a spinner. Test the prediction and describe your uncertainty.","Use a probability to choose between two games. Express the chance as a fraction and a percentage."]
  ]],
  ["maths","Measures",79,[
    ["measure","Measuring","Compare two ribbons, parcels, containers and surfaces. Which property matters each time?","Estimate the length of a desk, choose a tool and record the measurement with its unit.","Measure a box, including its volume. Express a length in two equivalent units.","Find the thickness of a single page using a stack. Give a decimal or fractional measure and discuss precision."],
    ["time","Time","Order familiar events. Which takes longer?","Show half past nine on two clocks. How else can you say it?","Estimate a duration, time it and express it in minutes and seconds.","Plan a journey across midday using a timetable. How long do you have to change buses?"],
    ["money","Money","Play shop. What can we use to pay?","Make €1.20 in two different ways with coins.","Work out the change from €10 for a €6.75 purchase. Explain how you handled the cents.","Compare two offers and plan a purchase within a budget. When would the other offer be better?"]
  ]],
  ["maths","Shape and Space",81,[
    ["location","Spatial awareness and location","Describe a toy’s position and guide a partner to it.","Follow a route on a grid. Use a letter and a number to locate a square.","Write directions, classify turns and compare them with angles in shapes.","Plot positions in all four quadrants. Use the scale on a map to draw a route."],
    ["shape","Shape","Find flat and solid shapes. Which can roll? What do you notice about their faces?","Group shapes by a property, explain your rule and build a model of one.","Classify shapes using more than one property. Sketch a shape and work out a missing length.","Construct a model to given dimensions and use angle properties to solve a problem."],
    ["transform","Transformation","Slide, turn and flip a tile. What changes?","Reflect, rotate and translate a shape or line segment on a grid.","Predict and explain the image of a shape after a movement. Check with tracing paper.","Give steps to transform one figure into another. Show how an enlargement affects lengths."]
  ]],
  ["science","Nature of STEM",22,[
    ["nature","How people investigate and solve problems","Who finds out why a puddle disappears? Try an investigation of your own.","Look at a playground. Where do you see a design that solves a problem?","Trace how a bicycle design has changed. Which discoveries and needs influenced it?","Compare what a scientist, engineer and technologist might ask about a local energy issue."]
  ]],
  ["science","Living things",23,[
    ["body","Human body","Describe how a body part works and how people change as they grow.","Sort living and non-living things. What do people need for growth and energy?","Locate a major organ. Investigate how it responds to activity and discuss how to keep it healthy.","Investigate one body system. Explain how it works with another, for example during exercise."],
    ["plants","Plants, animals and nutrition","Observe local plants and animals. Sort them and describe what each needs to survive.","Compare plants, test a growing condition and describe change during an animal’s life cycle.","Classify organisms by habitat, movement, structure or diet. What happens when you change the rule?","Compare the nutritional value of everyday foods and explain how a varied diet supports the body."],
    ["habitat","Observation, habitats and biodiversity","Use your senses to ask questions about the school grounds.","Record what you can observe in a habitat. How do you know something has changed?","Follow a food chain. How does a feature help an animal survive? Which other species depend on it?","Identify a biodiversity issue. How might a biologist investigate it and test a local response?"]
  ]],
  ["science","Materials",24,[
    ["properties","Properties and uses","What is a raincoat made from? Which feature makes that material useful?","Compare natural and synthetic fabrics. Devise a test to decide which keeps water out.","Group samples by state, by property and by likely environmental impact.","Select materials for a structure, a garment or a food product. Justify the properties you need."],
    ["changes","Changing, mixing and separating","What changed when the ice melted? What might have caused it?","Plan and record what happens to a material when temperature, composition or exposure to weather changes.","Evaluate a heating or cooling investigation. Which changes reverse? Compare conductors and insulators of heat.","Compare natural and manufactured materials. Devise a fair test of a method for mixing, changing or separating them. What would a chemist ask?"]
  ]],
  ["science","Energy and forces",25,[
    ["energy","Energy","Find things that move, light up or make sound. What supplies their energy?","Identify an energy use at home or in school. How could we reduce it?","Compare renewable and finite sources. Trace how energy is stored and transformed.","Weigh evidence on a current energy issue. Who can reduce demand or change how energy is supplied?"],
    ["forces","Forces and movement","Try pushing and pulling. Predict which objects will float or sink and test them.","Investigate how a push changes the movement of a toy.","Explore a simple machine. Fairly test how a force affects speed, direction or shape.","Devise a physics investigation on friction, gravity or moving water. How would you make a fair comparison?"],
    ["circuits","Magnetism, sound, light and electricity","Predict what a magnet will attract. Test different objects and find a use for a magnet.","Trace a sound to a vibration. Compare volume and test sound insulation.","Investigate sources and colours of light. Explore mirrors, refraction and magnification.","Build and investigate circuits. Use evidence from the circuit to classify electrical conductors and insulators."]
  ]],
  ["science","Technology",26,[
    ["systems","Digital and non-digital systems","Find a tool at home or in school. Who does it help and how?","Use two tools for a job. Explain how each one works.","Trace input, processing and output. Create something using a tool and discuss its strengths and limitations.","Choose a digital system. Identify its parts and track what enters, what happens and what comes out."],
    ["algorithms","Algorithms and programming","Break a task into steps with cards or a device. Spot a repeated action or a missing step.","Follow, change and write precise instructions. Find an error by having a partner follow them literally.","Simplify a problem by keeping only relevant details. Write, test and debug a sequence to solve it.","Design an algorithm or program for a real problem. Test it, explain your solution and evaluate what you would change."],
    ["digitaldata","Digital data",null,null,null,"Explain how a digital tool uses data. Collect or select values, process them and present the result."]
  ]],
  ["science","Engineering",27,[
    ["design","Design, test and improve","Imagine a problem, share a plan, make a first model and explain what happened.","Find a need by listening to a user. Sketch options, build one and discuss feedback.","Identify constraints and risks. Test a prototype against the user’s needs and improve it using feedback.","Agree a design brief with others. Sketch, build and test a prototype. Present the evidence behind each revision."]
  ]]
];

// Separate from the STEM table. The relevant primary geography sits in SEE.
const geography = ["see","Social and Environmental Education",26,[
  ["earth","Earth and its neighbours","Explore the Sun, Moon and planets. Describe a pattern you notice across the seasons.","Ask how the Sun and Moon affect the Earth, including tides and temperature.","Investigate how sunlight or the Moon affects living things and daily routines.","Examine how Earth relates to other bodies in the solar system."],
  ["environment","Our changing environment",null,"Keep a weather record and compare the Irish climate with another country.","Compare natural features and habitats in Ireland, elsewhere in Europe and further afield.","Investigate a landscape change. What part did natural processes and human activity play?"]
]];

// Each row is a planning choice, not a curriculum equivalence.
// Code | brief focus | possible starting points | relationship | teacher question
const connections = {
  maths: [
    ["U.1","Concepts and procedures","sets fractions","Skill","Show ¾ of 12 with counters. Which part of the calculation does each action represent?"],
    ["U.2","Choosing an efficient procedure","sets","Skill","How would you calculate 49 × 6 without writing out a long multiplication?"],
    ["U.3","Equality","equations sets","Builds on","What belongs in 8 + 4 = □ + 5? How do you know both sides agree?"],
    ["U.4","Representations","patterns fractions","Skill","Can you show the same three quarters with a strip, a number line and a number?"],
    ["U.5","Connections within maths","shape fractions","Skill","How can the diagonal of a rectangle help you find half its area?"],
    ["U.6","Mathematics in context","uses money measure","Skill","Which pack is better value? What units should we compare?"],
    ["U.7","Formulating a problem","measure time","Skill","We need to paint the classroom. What must we find out before we buy paint?"],
    ["U.8","Breaking down a problem","measure shape","Skill","Where would you draw a line to work out the area of an L-shaped floor?"],
    ["U.9","Interpreting a solution","sets","Skill","Twenty-six pupils fit six to a table. What does the remainder mean for the number of tables?"],
    ["U.10","Evaluating a solution","measure money","Skill","A desk is recorded as 1.2 cm high. What would you check first?"],
    ["U.11","Conjecture","patterns","Skill","What do you notice when you add consecutive odd numbers starting at one?"],
    ["U.12","Justification and proof","patterns shape","Skill","Can you show with pairs of counters why the sum of two odd numbers must be even?"],
    ["U.13","Mathematical communication","data","Skill","What can you say from this graph? Point to the evidence for each claim."],
    ["N.1","Number and the four operations","count place sets","Builds on","Show two ways to work out 36 ÷ 4. How would you check each one?"],
    ["N.2","Equivalent forms of rational numbers","fractions place","Builds on","Mark ⅗, 0.6 and 60% on one number line. How many points did you mark?"],
    ["N.3","Proportional reasoning","fractions money","Builds on","Three tickets cost €12. When would six tickets cost €24? What if the price includes one booking fee?"],
    ["N.4","Number patterns","patterns","Builds on","Make a table for 3, 7, 11, 15, … . What changes by four each time?"],
    ["N.5","Sets, Venn diagrams and notation","shape sets","New formalism","One card shows 6. With hoops for multiples of 2 and of 3, how can the same card belong to both?"],
    ["GT.1","Units and time","measure time","Builds on","How many minutes pass from 11:48 to 12:15? Show it on a time line."],
    ["GT.2","Plane shapes and solids","shape measure location","Builds on","Sketch a net for a box. Which faces will be opposite when you fold it?"],
    ["GT.3","Construction and geometric proof","shape location","New formalism","You measured the angles of one triangle. What would convince you about every triangle?"],
    ["GT.4","Trigonometric ratios","shape fractions","New formalism","Double every side of a right triangle. What changes? Which ratios stay the same?"],
    ["GT.5","Coordinate geometry","location patterns","Builds on","Plot (−2, 1) and (4, 1). Where is the point halfway between them?"],
    ["GT.6","Transformations","transform","Builds on","Can you give a partner instructions that take one triangle exactly onto its image?"],
    ["AF.1","Patterns and relationships","patterns","Builds on","Draw a growing pattern. How can we predict the twentieth figure without drawing all twenty?"],
    ["AF.2","Letters as variables","equations patterns","Builds on","Three bags contain n counters each, with two loose counters. What changes if n doubles?"],
    ["AF.3","Equivalent expressions and factorisation","sets patterns equations","Builds on","Show 3 × 14 as three tens and three fours. Replace 10 with x. Where is the 12 in the drawing?"],
    ["AF.4","Solving equations","equations sets","Builds on","I doubled a number and added 3 to get 17. How could you work backwards and check?"],
    ["AF.5","Quadratics from roots","equations","New formalism","What could make a product zero? Use whole numbers before introducing factors containing a letter."],
    ["AF.6","Rearranging formulae","sets equations","New formalism","If you know a rectangle’s area and width, how can you recover the missing length?"],
    ["AF.7","Functions","patterns equations","New formalism","A machine doubles each input, then adds one. Can a single input give two different outputs?"],
    ["SP.1","Possible outcomes of experiments","chance data","Builds on","How would you list all results of tossing two different coins without repeating or missing any?"],
    ["SP.2","Probability and random events","chance fractions","Builds on","Is a bag with two red and three blue counters as favourable for red as one with four red and six blue?"],
    ["SP.3","Statistical investigation","data","Builds on","Would surveying only the school bus answer a question about how the whole year travels?"]
  ],
  science: [
    ["NOS.1","How science changes","nature","Builds on","What new evidence could persuade you to change an explanation?"],
    ["NOS.2","Testable questions and hypotheses","plants changes","Skill","How could we turn ‘plants grow better in light’ into a prediction we can measure?"],
    ["NOS.3","Planning an investigation","changes forces","Skill","Compare paper spinners. What will you vary, keep the same and measure more than once?"],
    ["NOS.4","Interpreting evidence","data digitaldata","Skill","One result is very different. What would you check before deciding what it means?"],
    ["NOS.5","Review and transfer","design changes","Skill","Which part of your investigation would you change if a different group had to repeat it?"],
    ["NOS.6","Evaluating sources","nature energy","Skill","Who collected these figures and what information would you need before using them?"],
    ["NOS.7","Communicating findings","digitaldata data","Skill","How would you explain the same results to another first year and to a younger child?"],
    ["NOS.8","Claims in the media","nature energy","Skill","A headline says that a device saves electricity. Compared with what, and under what conditions?"],
    ["NOS.9","Scientists and discoveries","nature","Builds on","Choose one invention. What discovery helped make it possible and who benefited?"],
    ["NOS.10","Science and society","nature habitat","Builds on","Who might influence which local environmental question gets investigated first?"],
    ["E&S.1","Objects in space","earth","Builds on","How are the Moon, Earth and Sun related? Which of them is a star?"],
    ["E&S.2","Origin of the universe","earth nature","New content","What is the difference between a model of the solar system and a model of the universe?"],
    ["E&S.3","Comparing planets and moons","earth data","Builds on","Which figures would you need to compare a planet’s size with Earth’s?"],
    ["E&S.4","Earth, Sun and Moon models","earth circuits","Builds on","Show day and night with a ball and a light. What else would the model need to explain seasons?"],
    ["E&S.5","Cycles of matter","changes habitat","New content","Water disappears from a puddle. Where might that same water be tomorrow?"],
    ["E&S.6","Future energy needs","energy","Builds on","Which evidence would help a community compare two possible energy sources?"],
    ["E&S.7","Climate and human activity","environment energy","Builds on","Would a week of cold weather be enough to draw a conclusion about climate?"],
    ["E&S.8","Space exploration","earth nature","New content","Choose a satellite. What benefit does it offer and what risk should we consider?"],
    ["CW.1","Conservation of mass","changes measure","New content","If ice melts inside a sealed container, what reading do you predict for the whole container on a balance?"],
    ["CW.2","A particle model for matter","changes properties","New formalism","Salt has dissolved. Draw where you think the salt is. What would you expect to recover if the water evaporated?"],
    ["CW.3","Atomic structure","properties","New content","How is a drawing of a piece of copper different from a model of a single copper atom?"],
    ["CW.4","Classifying substances","properties changes","Builds on","What rule have you used to group water, salt and salt water? Can a different rule give different groups?"],
    ["CW.5","Periodic Table and combining ratios","fractions","New content","Make groups of two red counters and one blue. How many blue counters go with six red?"],
    ["CW.6","Material properties","properties changes","Builds on","How could you compare the solubility of two materials while keeping the test fair?"],
    ["CW.7","Rate of reaction","changes time","New content","How would you decide which of two changes was happening more quickly?"],
    ["CW.8","Acids, bases and pH","properties","New content","What observation would let us sort two clear liquids without relying on appearance?"],
    ["CW.9","Energy in reactions","energy changes","New content","What temperature readings would tell you that the surroundings had warmed during a change?"],
    ["CW.10","Materials and sustainability","properties environment","Builds on","What happens to the material in a drinks can before and after we use it?"],
    ["PW.1","Choosing measuring instruments","measure","Skill","How could you measure the thickness of a sheet of paper with a ruler?"],
    ["PW.2","Physical quantities and units","measure time forces","Builds on","What two measurements would you need to compare the speeds of two toy cars?"],
    ["PW.3","Patterns between quantities","data forces","Skill","Which two quantities would you plot to check whether a steeper ramp changes travel time?"],
    ["PW.4","Physics in technology","systems nature","Builds on","How does a bicycle light make a journey safer? What costs come with producing it?"],
    ["PW.5","Simple electronic circuits","circuits design","Builds on","Sketch a complete circuit that lights a bulb. Where could you put a switch?"],
    ["PW.6","Energy changes and dissipation","energy","Builds on","A rolling toy stops. What happened to its energy?"],
    ["PW.7","Energy conversion in a device","design energy","Builds on","What would count as an improvement to a wind-driven model? How would you measure it?"],
    ["PW.8","Energy choices and sustainability","energy environment","Builds on","Who benefits from a new power source and who might bear the costs?"],
    ["BW.1","Cells and their functions","body plants","New content","A leaf is an organ. What do you think you would see if you magnified a tiny part of it?"],
    ["BW.2","Reproduction and inheritance","plants","New content","Which differences between two plants might be explained by growing conditions?"],
    ["BW.3","Evolution by natural selection","habitat plants","New formalism","How might a feature help some members of a population survive when the habitat changes?"],
    ["BW.4","Human organ systems","body","Builds on","Why might both your breathing rate and your pulse change after exercise?"],
    ["BW.5","Habitats and interdependence","habitat plants","Builds on","How would you compare the plants growing in shaded and sunny parts of the school grounds?"],
    ["BW.6","Health and micro-organisms","plants body","Builds on","What information on a food label helps compare the nutritional value of two portions?"],
    ["BW.7","Photosynthesis and respiration","plants energy","New formalism","A seedling gains mass. Where do you think the material came from?"],
    ["BW.8","Matter and energy in ecosystems","habitat energy","Builds on","In a food chain, what does the arrow from grass to rabbit mean?"],
    ["BW.9","Human reproduction and society","body","New content","On a life-cycle diagram, which changes are you able to explain and which raise questions?"],
    ["BW.10","Biodiversity and food production","habitat environment","Builds on","What evidence could show whether a wildflower strip is helping local pollinators?"]
  ],
  coding: [
    ["1.1","Computers in society","systems nature","Builds on","What job does a computer do at a supermarket checkout? Who benefits?"],
    ["1.2","Computer components","systems","Builds on","Where does an input go after you press a key? What part produces the visible output?"],
    ["1.3","Executing programs","algorithms systems","Builds on","If a computer gives an unexpected result, what instructions would you check first?"],
    ["1.4","Ethical and legal choices","systems","New content","Before using someone else’s photograph in an app, what would you need to check?"],
    ["1.5","Pseudocode and flowcharts","algorithms","New formalism","Write unambiguous directions for drawing a square. Where does a step repeat?"],
    ["1.6","Turning a plan into code","algorithms","Builds on","Which command would you use for each step in your drawing instructions?"],
    ["1.7","Variables, decisions, loops and modules","algorithms patterns","New formalism","What stays the same each time you draw a side? What could we store or repeat?"],
    ["1.8","Testing and fixing errors","algorithms","Builds on","Predict the route, trace it and mark the first instruction that leads you astray."],
    ["1.9","Reviewing code together","algorithms design","Skill","Could your partner simplify the instructions without changing the result? How would you check?"],
    ["2.1","The internet","systems","New content","What parts of a device still work when it loses its internet connection?"],
    ["2.2","Sending data across networks","systems digitaldata","New content","How could you reassemble a message if pieces arrived out of order?"],
    ["2.3","Browsers and search engines","systems","New content","What would you open to visit a web address you already knew? Would you need a search?"],
    ["2.4","How search results are selected","digitaldata","New content","How would you decide which page to show first if several matched the same words?"],
    ["2.5","Web pages with HTML and CSS","systems digitaldata","New content","Which parts of a page are content and which decisions concern how it looks?"],
    ["2.6","Binary representation","digitaldata patterns","New content","How many different signals could you make with three lights that can each be on or off?"],
    ["2.7","Representing images","digitaldata location","New content","Can a partner reconstruct a small grid drawing from your list of filled squares?"],
    ["2.8","AI models in coding","systems","New content","Which parts of a programming task might a digital tool help you with? What would you still need to check?"],
    ["2.9","Evaluating AI use","systems algorithms","New content","A tool suggests code that looks plausible. Which tests would you run before trusting it?"],
    ["2.10","Choosing a challenge","design","Skill","What small problem at school would you like a program to solve?"],
    ["2.11","Investigating constraints","design systems","Skill","Whose information would your solution use? Could it work with less?"],
    ["2.12","Presenting a proposal","design","Skill","Show your idea to a potential user. What question would help you improve it?"],
    ["2.13","Justifying a decision","design","Skill","Which piece of feedback most changed your plan? Why continue with it?"],
    ["3.1","Operators and logic","algorithms sets","New formalism","How does testing for multiples of 2 AND 3 differ from testing for multiples of 2 OR 3?"],
    ["3.2","Lists and arrays","digitaldata algorithms","New formalism","How could you keep a week of temperatures in order and retrieve Tuesday’s value?"],
    ["3.3","Functions and procedures","algorithms patterns","New formalism","Which sequence could be named once and reused when drawing several squares?"],
    ["3.4","Flow of control","algorithms","New formalism","Which jobs can run at the same time and which depend on a previous result?"],
    ["3.5","Responsible programming","design digitaldata","New content","Does a quiz need a pupil’s name in order to give feedback?"],
    ["3.6","Documenting code","algorithms","Skill","Which instruction would be hardest for a new reader to understand? Explain its purpose."],
    ["3.7","Explaining code to peers","algorithms design","Skill","Talk a partner through one test case and let them predict the result."],
    ["3.8","Testing with users","design","Builds on","Observe a new user without giving hints. Where did the design cause confusion?"],
    ["3.9","Analysing code","algorithms","Builds on","What is this sequence supposed to do? Can you find an input that exposes a bug?"],
    ["3.10","Reflecting on development","design algorithms","Skill","Compare your first and final versions. What did a failed test teach you?"]
  ]
};
