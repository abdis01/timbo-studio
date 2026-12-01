export type LessonLevel = 'Beginner' | 'Core' | 'Intermediate' | 'Higher';

export interface CourseConceptBlock {
  heading: string;
  explanation: string;
  exampleCode?: string;
  keyTakeaway?: string;
}

export interface PythonLesson {
  id: string;
  moduleId: string;
  number: string;
  title: string;
  level: LessonLevel;
  duration: string;
  intro: string;
  concepts: CourseConceptBlock[];
  commonMistake?: {
    title: string;
    note: string;
  };
  codeTitle: string;
  codeExplanation: string;
  codeSnippet: string;
  walkthrough: string[];
  challenge: {
    prompt: string;
    hint: string;
    solutionCode: string;
  };
}

export interface PythonModule {
  id: string;
  title: string;
  level: LessonLevel;
  subtitle: string;
  lessons: PythonLesson[];
}

export const PYTHON_COURSE = {
  id: 'programming-with-python',
  title: 'Programming with Python',
  subtitle: 'From your first line of code to recursion, sorting, and binary search.',
  modules: [
    {
      id: 'mod-beginner',
      title: 'Module 1 · Foundations',
      level: 'Beginner' as LessonLevel,
      subtitle: 'Variables, operators, strings, and making decisions in code',
      lessons: [
        {
          id: 'py-variables-types',
          moduleId: 'mod-beginner',
          number: '1.1',
          title: 'Variables, Data Types & Output',
          level: 'Beginner' as LessonLevel,
          duration: '7 min',
          intro:
            'Every program stores information and displays results. In Python, a variable is simply a named label attached to a value in memory—like sticking a clear label onto a storage box.',
          concepts: [
            {
              heading: '1. Creating and updating variables with =',
              explanation:
                'In Python, a single equals sign (=) does not mean "is equal to" like in algebra. It means "store the value on the right inside the name on the left." You can also overwrite a variable later with a newer value.',
              exampleCode: `points = 10
points = points + 5
print(points)  # 15`,
              keyTakeaway: 'Use descriptive lowercase names with underscores, like student_age or total_score.',
            },
            {
              heading: '2. The four essential data types',
              explanation:
                'Python automatically knows the type of each value: Strings (str) store text inside quotes like "Amina". Integers (int) store whole numbers like 18. Floats (float) store decimals like 3.14. Booleans (bool) store either True or False.',
              exampleCode: `name = "Amina"    # str (text)
age = 18          # int (whole number)
gpa = 3.85        # float (decimal)
enrolled = True   # bool (True or False)`,
            },
            {
              heading: '3. Showing clear output with print()',
              explanation:
                'Calling print(...) writes values to the console. Passing multiple values separated by commas prints them on one line with a neat space in between.',
            },
          ],
          commonMistake: {
            title: 'Watch out for missing quotes on text',
            note: 'Writing name = Amina makes Python look for another variable named Amina. Always wrap text strings in quotes: "Amina" or \'Amina\'.',
          },
          codeTitle: 'Student profile & computed final score',
          codeExplanation:
            'Combines all four core data types and calculates a final grade total before printing each labeled line.',
          codeSnippet: `# Store different types of data in variables
student_name = "Juma"
assignments_done = 4
average_score = 86.5
passed_course = True

# Compute total points with a bonus
bonus = 5
final_score = average_score + bonus

print("Student:", student_name)
print("Assignments:", assignments_done)
print("Final Score:", final_score)
print("Passed:", passed_course)`,
          walkthrough: [
            'Lines 2–5 create four variables holding text, an integer, a float, and a boolean.',
            'Lines 8–9 add bonus (5) to average_score (86.5) and store 91.5 inside final_score.',
            'Lines 11–14 print each label alongside its stored value in the Console Output panel.',
          ],
          challenge: {
            prompt:
              'Create variables item_price = 2500 and quantity = 3, compute total_cost, and print both the quantity and total cost.',
            hint: 'Multiply with *: total_cost = item_price * quantity, then call print("Total cost:", total_cost).',
            solutionCode: `item_price = 2500
quantity = 3
total_cost = item_price * quantity
print("Item price:", item_price)
print("Quantity:", quantity)
print("Total cost:", total_cost)`,
          },
        },
        {
          id: 'py-operators-strings',
          moduleId: 'mod-beginner',
          number: '1.2',
          title: 'Operators, Math & String Basics',
          level: 'Beginner' as LessonLevel,
          duration: '8 min',
          intro:
            'Python works like an expressive scientific calculator and text builder combined. Understanding division operators, remainders, powers, and string tools lets you solve real math and formatting tasks cleanly.',
          concepts: [
            {
              heading: '1. Exact division (/) vs floor division (//)',
              explanation:
                'Standard division / always produces a decimal (7 / 2 gives 3.5). Floor division // drops the remainder and keeps the whole number part (7 // 2 gives 3). The modulo operator % returns only the remainder (7 % 2 gives 1).',
              exampleCode: `print(17 / 5)   # 3.4
print(17 // 5)  # 3 (whole groups)
print(17 % 5)   # 2 (leftover remainder)`,
              keyTakeaway: 'Use n % 2 == 0 to test if any whole number n is even.',
            },
            {
              heading: '2. Exponents & order of operations',
              explanation:
                'Use ** for powers (2 ** 3 equals 8). Python follows standard math precedence (parentheses first, then exponents, then multiplication/division, then addition/subtraction). Use parentheses whenever an expression could look ambiguous.',
            },
            {
              heading: '3. Combining and measuring text strings',
              explanation:
                'The + operator joins two strings together (concatenation), and len(text) counts how many characters—including spaces—are inside a string.',
              exampleCode: `first = "Timbo"
full = first + " Studio"
print(full, "length:", len(full))`,
            },
          ],
          commonMistake: {
            title: 'Mixing text and numbers with +',
            note: 'Writing "Score: " + 95 causes a type error in Python because + cannot glue a string directly to an integer. Either pass them separated by a comma in print("Score:", 95) or convert with str(95).',
          },
          codeTitle: 'Converting total minutes into hours & leftover minutes',
          codeExplanation:
            'Uses // and % together to split a raw minute count into human-readable hours and remaining minutes, plus formats a full label.',
          codeSnippet: `course_title = "Python" + " Track"
total_minutes = 145

hours = total_minutes // 60
remaining_minutes = total_minutes % 60
title_chars = len(course_title)

print("Course:", course_title)
print("Characters in title:", title_chars)
print("Hours:", hours)
print("Remaining minutes:", remaining_minutes)`,
          walkthrough: [
            'course_title joins two strings with + to form "Python Track".',
            '145 // 60 computes 2 full hours; 145 % 60 captures the leftover 25 minutes.',
            'len(course_title) counts 12 characters including the space.',
          ],
          challenge: {
            prompt:
              'Given 38 cookies and boxes that hold 6 cookies each, compute how many full boxes you can fill and how many cookies are left over.',
            hint: 'Use full_boxes = 38 // 6 and leftover = 38 % 6.',
            solutionCode: `cookies = 38
box_size = 6

full_boxes = cookies // box_size
leftover = cookies % box_size

print("Full boxes:", full_boxes)
print("Leftover cookies:", leftover)`,
          },
        },
        {
          id: 'py-conditionals',
          moduleId: 'mod-beginner',
          number: '1.3',
          title: 'Making Decisions (if / elif / else)',
          level: 'Beginner' as LessonLevel,
          duration: '8 min',
          intro:
            'Real programs react differently depending on user input or sensor readings. Conditional statements let Python evaluate a True/False test and pick the matching branch to execute.',
          concepts: [
            {
              heading: '1. Colons and indentation define code blocks',
              explanation:
                'Unlike languages that use curly braces { }, Python uses 4 spaces of indentation after a colon (:) to mark which lines belong inside an if, elif, or else branch.',
              exampleCode: `age = 20
if age >= 18:
    print("Adult ticket")`,
              keyTakeaway: 'Always end if, elif, and else headers with a colon (:) and indent consistently.',
            },
            {
              heading: '2. Ordering checks cleanly with elif',
              explanation:
                'Python evaluates conditions from top to bottom and executes ONLY the first branch that evaluates to True. Always place the strictest or highest threshold first so broader rules do not catch it early.',
            },
            {
              heading: '3. Combining rules with and, or, not',
              explanation:
                'Use == to check equality (not =). Combine tests with "and" (both must be true), "or" (at least one must be true), or flip a condition with "not".',
              exampleCode: `has_pass = True
is_weekend = False
if has_pass and not is_weekend:
    print("Weekday entry granted")`,
            },
          ],
          commonMistake: {
            title: 'Using = instead of == inside an if test',
            note: 'A single = assigns a value, while == compares two values. Inside if score == 100:, always use double equals.',
          },
          codeTitle: 'Multi-tier exam grade evaluator',
          codeExplanation:
            'Evaluates both exam score and attendance percentage, picking exactly one grade category from top to bottom.',
          codeSnippet: `score = 78
attendance = 90
grade = ""

if score >= 80 and attendance >= 75:
    grade = "A (Distinction)"
elif score >= 65:
    grade = "B (Merit)"
elif score >= 50:
    grade = "C (Pass)"
else:
    grade = "D (Needs Review)"

print("Score:", score)
print("Result:", grade)`,
          walkthrough: [
            'grade starts as an empty string "" before the conditional chain.',
            'Line 5 tests score >= 80 and attendance >= 75. Since 78 >= 80 is False, Python skips the A branch.',
            'Line 7 tests score >= 65 (True!), sets grade to "B (Merit)", and skips all remaining branches.',
          ],
          challenge: {
            prompt:
              'Write an if/elif/else check for temperature = 26: print "Hot" if above 30, "Mild" if 20 or above, otherwise "Cool".',
            hint: 'Check > 30 first, then elif temperature >= 20:, and finally else:.',
            solutionCode: `temperature = 26

if temperature > 30:
    print("Weather: Hot")
elif temperature >= 20:
    print("Weather: Mild")
else:
    print("Weather: Cool")`,
          },
        },
      ],
    },
    {
      id: 'mod-core',
      title: 'Module 2 · Loops & Functions',
      level: 'Core' as LessonLevel,
      subtitle: 'Automating repetition, patterns, and modular functions',
      lessons: [
        {
          id: 'py-loops',
          moduleId: 'mod-core',
          number: '2.1',
          title: 'Repetition with for & while Loops',
          level: 'Core' as LessonLevel,
          duration: '8 min',
          intro:
            'Computers shine at doing repetitive calculations reliably thousands of times per second. Loops let you repeat a block of logic cleanly without duplicating code.',
          concepts: [
            {
              heading: '1. Counting cleanly with for and range()',
              explanation:
                'range(1, 6) generates the sequence 1, 2, 3, 4, 5—stopping one step before 6. You can also pass a third step number, like range(0, 10, 2) to count by twos.',
              exampleCode: `for step in range(1, 4):
    print("Lap", step)`,
              keyTakeaway: 'range(start, stop) includes start, but always stops right before stop.',
            },
            {
              heading: '2. When to choose a while loop',
              explanation:
                'Use a for-loop when you know the collection or count ahead of time. Use a while-loop when you want to keep repeating until a changing condition becomes False (for example, doubling until a target is reached).',
            },
            {
              heading: '3. Preventing infinite loops',
              explanation:
                'Every while-loop must change something inside its body that moves it closer to stopping. If the condition never turns False, the program runs forever.',
            },
          ],
          commonMistake: {
            title: 'Off-by-one mistake with range()',
            note: 'Writing range(1, 5) only goes from 1 to 4. Whenever you want to include 5, write range(1, 6).',
          },
          codeTitle: 'Running total with for & doubling with while',
          codeExplanation:
            'Demonstrates both loop styles side by side: counting 1..5 in a for-loop and powers of 2 in a while-loop.',
          codeSnippet: `# 1. Sum numbers from 1 to 5 using a for-loop
total = 0
for n in range(1, 6):
    total += n
    print("Step", n, "-> running total:", total)

# 2. Double a number while it stays under 40
power = 2
while power < 40:
    print("Power of 2:", power)
    power *= 2`,
          walkthrough: [
            'total starts at 0 and adds n (1, 2, 3, 4, 5) on each pass, ending at 15.',
            'power starts at 2 and prints 2, 4, 8, 16, 32.',
            'Once power becomes 64, power < 40 is False and the while-loop exits.',
          ],
          challenge: {
            prompt:
              'Use a for-loop with range(2, 11, 2) to print every even number from 2 to 10 along with their total sum.',
            hint: 'Initialize even_sum = 0 before the loop and add each num inside the loop.',
            solutionCode: `even_sum = 0
for num in range(2, 11, 2):
    print("Even:", num)
    even_sum += num
print("Sum of evens:", even_sum)`,
          },
        },
        {
          id: 'py-loop-patterns',
          moduleId: 'mod-core',
          number: '2.2',
          title: 'Accumulators, Filtering & Nested Loops',
          level: 'Core' as LessonLevel,
          duration: '9 min',
          intro:
            'Real programs combine loops with decisions. By placing an if-statement or another loop inside a loop, you can filter data, count matches, and generate multi-row grids.',
          concepts: [
            {
              heading: '1. The Filter + Count pattern',
              explanation:
                'To count how many items meet a rule, set matches = 0 before the loop, check an if-condition inside the loop, and add 1 only when the condition holds.',
              exampleCode: `div_by_3 = 0
for x in range(1, 13):
    if x % 3 == 0:
        div_by_3 += 1`,
              keyTakeaway: 'Initialize accumulators (sums, counts) OUTSIDE the loop, never inside it.',
            },
            {
              heading: '2. Nested loops for tables and grids',
              explanation:
                'Putting one loop inside another runs the entire inner loop once for every single step of the outer loop. For example, 3 rows × 4 columns executes 12 inner steps.',
              exampleCode: `for row in range(1, 3):
    for col in range(1, 3):
        print(row, "x", col, "=", row * col)`,
            },
          ],
          commonMistake: {
            title: 'Resetting a counter inside the loop',
            note: 'If you put total = 0 inside the for-loop body, total gets wiped back to 0 on every pass. Always initialize accumulators above the loop.',
          },
          codeTitle: 'Counting multiples & building a multiplication snippet',
          codeExplanation:
            'Counts numbers divisible by 3 or 5 below 16, then uses a nested loop to print a clean 3×3 product table.',
          codeSnippet: `# Part A: Filter & sum multiples of 3 up to 15
mult_sum = 0
mult_count = 0
for k in range(1, 16):
    if k % 3 == 0:
        mult_sum += k
        mult_count += 1

print("Multiples of 3 found:", mult_count)
print("Sum of multiples:", mult_sum)

# Part B: Nested loop 3x3 times table
for r in range(1, 4):
    line = ""
    for c in range(1, 4):
        line = line + str(r * c) + " "
    print("Row", r, ":", line)`,
          walkthrough: [
            'The first loop checks 1..15 and catches 3, 6, 9, 12, 15 (5 numbers summing to 45).',
            'In Part B, for each row r (1, 2, 3), the inner loop appends 3 products into line.',
            'When the inner loop finishes a row, print() outputs the completed row string.',
          ],
          challenge: {
            prompt:
              'Loop through numbers 1 to 20 and count how many are even AND greater than 10.',
            hint: 'Combine conditions inside the loop: if num % 2 == 0 and num > 10:',
            solutionCode: `count = 0
for num in range(1, 21):
    if num % 2 == 0 and num > 10:
        count += 1
        print("Matched:", num)

print("Total matched:", count)`,
          },
        },
        {
          id: 'py-functions',
          moduleId: 'mod-core',
          number: '2.3',
          title: 'Reusable Functions, Parameters & Scope',
          level: 'Core' as LessonLevel,
          duration: '9 min',
          intro:
            'As programs grow larger, putting every line at the top level gets hard to read and test. Functions let you package a clear task under a name and reuse it with different inputs.',
          concepts: [
            {
              heading: '1. Defining vs calling a function',
              explanation:
                'Write def function_name(parameters): to define what the tool does. Nothing runs until you actually call it later by writing function_name(arguments).',
              exampleCode: `def greet(person):
    return "Hello, " + person

print(greet("Zainab"))`,
            },
            {
              heading: '2. return vs print()',
              explanation:
                'print() only displays text for humans to read—it gives back None to the program. Using return sends a computed value back to the caller so you can store it in a variable or pass it into another function.',
              keyTakeaway: 'Functions that calculate answers should return values rather than only printing them.',
            },
            {
              heading: '3. Local variable scope',
              explanation:
                'Variables created inside a function belong strictly to that function (local scope). They stay clean and isolated even if other functions use the same variable names.',
            },
          ],
          commonMistake: {
            title: 'Forgetting return at the end of a calculation',
            note: 'If a function computes result = a + b without return result, calling x = add(2, 3) stores None instead of 5.',
          },
          codeTitle: 'Composing speed conversion & kinetic energy functions',
          codeExplanation:
            'Two focused functions work together: one converts km/h to m/s, and its returned value feeds directly into the kinetic energy formula.',
          codeSnippet: `def kmh_to_ms(speed_kmh):
    meters_per_sec = speed_kmh / 3.6
    return round(meters_per_sec * 100) / 100

def kinetic_energy(mass, velocity):
    energy = 0.5 * mass * (velocity ** 2)
    return energy

v_ms = kmh_to_ms(72)
ke = kinetic_energy(10, v_ms)

print("Velocity (m/s):", v_ms)
print("Kinetic Energy (J):", ke)`,
          walkthrough: [
            'kmh_to_ms(72) divides 72 by 3.6, rounds to 2 decimals, and returns 20.',
            'v_ms captures that returned 20, which is passed into kinetic_energy(10, 20).',
            'kinetic_energy computes 0.5 * 10 * 400 and returns 2000.',
          ],
          challenge: {
            prompt:
              'Write a function circle_area(radius) that returns 3.14 * radius ** 2, then print the area for radius 5.',
            hint: 'Define def circle_area(radius): and return 3.14 * (radius ** 2).',
            solutionCode: `def circle_area(radius):
    return 3.14 * (radius ** 2)

area = circle_area(5)
print("Circle area:", area)`,
          },
        },
      ],
    },
    {
      id: 'mod-intermediate',
      title: 'Module 3 · Data Structures',
      level: 'Intermediate' as LessonLevel,
      subtitle: 'Working with lists, strings, and dictionary records',
      lessons: [
        {
          id: 'py-lists',
          moduleId: 'mod-intermediate',
          number: '3.1',
          title: 'Lists, Indexing & Aggregation',
          level: 'Intermediate' as LessonLevel,
          duration: '9 min',
          intro:
            'Instead of creating score1, score2, score3 as separate variables, a Python list holds an ordered sequence of values inside square brackets [ ] so one loop can process all of them.',
          concepts: [
            {
              heading: '1. Zero-based indexing',
              explanation:
                'Python counts positions starting at 0. In nums = [14, 22, 9], nums[0] is 14, nums[1] is 22, and nums[2] is 9. Trying to read index 3 would go past the end.',
              exampleCode: `cities = ["Arusha", "Mwanza", "Dodoma"]
print(cities[0])            # Arusha
print(cities[len(cities) - 1])  # Dodoma`,
              keyTakeaway: 'The last element of any non-empty list is always at index len(items) - 1.',
            },
            {
              heading: '2. Appending and filtering into a new list',
              explanation:
                'Use .append(value) to add an element to the end of a list. To filter items, create an empty list results = [] and append only items that pass your condition.',
            },
          ],
          commonMistake: {
            title: 'Assuming the first item is at index 1',
            note: 'In Python, list[1] is the SECOND item. Always start counting positions from 0.',
          },
          codeTitle: 'Temperature dataset analysis & filtering',
          codeExplanation:
            'Appends a new reading, finds the highest temperature manually, calculates the mean, and builds a filtered list of hot days.',
          codeSnippet: `temps = [24, 27, 29, 25]
temps.append(31)

highest = temps[0]
hot_days = []

for t in temps:
    if t > highest:
        highest = t
    if t >= 28:
        hot_days.append(t)

mean_temp = sum(temps) / len(temps)

print("All readings:", temps)
print("Highest:", highest)
print("Average:", mean_temp)
print("Hot days (>=28):", hot_days)`,
          walkthrough: [
            'temps.append(31) adds 31 to the end, making 5 readings total.',
            'highest starts at temps[0] (24) and updates whenever a larger reading is seen.',
            'hot_days collects only readings >= 28 ([29, 31]).',
          ],
          challenge: {
            prompt:
              'Given marks = [55, 72, 88, 64, 91], build a new list passing = [] containing only marks >= 70 and print both passing and its length.',
            hint: 'Loop for m in marks:, and inside if m >= 70: call passing.append(m).',
            solutionCode: `marks = [55, 72, 88, 64, 91]
passing = []

for m in marks:
    if m >= 70:
        passing.append(m)

print("Passing marks:", passing)
print("Count:", len(passing))`,
          },
        },
        {
          id: 'py-strings-text',
          moduleId: 'mod-intermediate',
          number: '3.2',
          title: 'Strings & Text Processing',
          level: 'Intermediate' as LessonLevel,
          duration: '9 min',
          intro:
            'Strings behave a lot like lists of characters: you can measure their length with len(), inspect any character by index, and loop through them letter by letter to inspect or transform text.',
          concepts: [
            {
              heading: '1. Iterating character by character',
              explanation:
                'Writing for ch in word: visits every character from left to right. Combined with an if-check, you can count vowels, digits, or specific symbols.',
              exampleCode: `word = "python"
for ch in word:
    print(ch)`,
            },
            {
              heading: '2. Reversing or transforming strings',
              explanation:
                'Strings cannot be changed in place, so you build a new string by starting with out = "" and adding characters in your desired order. Prepending ch + out reverses a word naturally.',
              keyTakeaway: 'Adding each new character to the FRONT (ch + reversed_text) reverses any string in one pass.',
            },
          ],
          commonMistake: {
            title: 'Trying to overwrite a single character like a list',
            note: 'Lists allow nums[0] = 9, but strings are immutable—word[0] = "P" is invalid. Always build a new string instead.',
          },
          codeTitle: 'Vowel counter & palindrome checker',
          codeExplanation:
            'Counts vowels in a phrase and reverses a word character by character to verify whether it reads the same forwards and backwards.',
          codeSnippet: `def count_vowels(text):
    vowels = 0
    for ch in text:
        if ch == "a" or ch == "e" or ch == "i" or ch == "o" or ch == "u":
            vowels += 1
    return vowels

def reverse_word(word):
    rev = ""
    for ch in word:
        rev = ch + rev
    return rev

phrase = "algorithm"
reversed_phrase = reverse_word(phrase)
test_word = "level"

print("Vowels in", phrase, ":", count_vowels(phrase))
print("Reversed:", reversed_phrase)
print("Is 'level' palindrome?", test_word == reverse_word(test_word))`,
          walkthrough: [
            'count_vowels("algorithm") inspects each letter and counts a, o, i -> 3 vowels.',
            'reverse_word prepends each character onto rev: "l" -> "el" -> "vel" -> ... -> "mhtirogla".',
            'Comparing "level" == reverse_word("level") evaluates to True.',
          ],
          challenge: {
            prompt:
              'Write a loop that counts how many times the letter "a" appears in "banana boat" and prints the count.',
            hint: 'Initialize a_count = 0, loop for ch in sentence:, and increment when ch == "a".',
            solutionCode: `sentence = "banana boat"
a_count = 0

for ch in sentence:
    if ch == "a":
        a_count += 1

print("Count of 'a':", a_count)`,
          },
        },
        {
          id: 'py-dictionaries',
          moduleId: 'mod-intermediate',
          number: '3.3',
          title: 'Dictionaries & Key-Value Records',
          level: 'Intermediate' as LessonLevel,
          duration: '9 min',
          intro:
            'Lists look items up by numeric position (0, 1, 2). Dictionaries let you look values up by meaningful names called keys—just like looking up a definition by word in a real dictionary.',
          concepts: [
            {
              heading: '1. Storing named fields with {key: value}',
              explanation:
                'Each entry pairs a unique key (usually a string) with any value using a colon. For example: student = {"name": "Neema", "year": 2}.',
              exampleCode: `user = {"name": "Neema", "points": 120}
print(user["name"])`,
            },
            {
              heading: '2. Reading, updating, and totaling records',
              explanation:
                'Access or update any entry directly in constant time using square brackets: user["points"] = user["points"] + 30. Dictionaries are ideal for inventory systems, settings, and structured records.',
              keyTakeaway: 'Use lists for ordered sequences; use dictionaries when each value has a unique label.',
            },
          ],
          commonMistake: {
            title: 'Looking up a key that does not exist',
            note: 'Key names are case-sensitive: stock["Pens"] is different from stock["pens"]. Always check your spelling carefully.',
          },
          codeTitle: 'Storefront inventory tracker & valuation',
          codeExplanation:
            'Updates stock levels after a customer order and calculates the remaining total inventory value.',
          codeSnippet: `stock = {"notebooks": 40, "pens": 120, "rulers": 35}
prices = {"notebooks": 1500, "pens": 300, "rulers": 800}

# Sell 6 notebooks and restock 15 rulers
stock["notebooks"] = stock["notebooks"] - 6
stock["rulers"] = stock["rulers"] + 15

total_units = stock["notebooks"] + stock["pens"] + stock["rulers"]
total_value = stock["notebooks"] * prices["notebooks"] + stock["pens"] * prices["pens"] + stock["rulers"] * prices["rulers"]

print("Notebooks left:", stock["notebooks"])
print("Rulers left:", stock["rulers"])
print("Total units:", total_units)
print("Inventory value:", total_value)`,
          walkthrough: [
            'stock maps item names to quantities; prices maps the same item names to unit prices.',
            'Notebooks drop from 40 to 34; rulers rise from 35 to 50.',
            'Multiplying each stock count by its matching price calculates total inventory worth (127000).',
          ],
          challenge: {
            prompt:
              'Create a dictionary called prices with "apple": 500 and "mango": 800, then compute and print the bill for 3 apples and 2 mangoes.',
            hint: 'Compute bill = prices["apple"] * 3 + prices["mango"] * 2.',
            solutionCode: `prices = {"apple": 500, "mango": 800}

bill = prices["apple"] * 3 + prices["mango"] * 2
print("Total bill:", bill)`,
          },
        },
      ],
    },
    {
      id: 'mod-higher',
      title: 'Module 4 · Higher Level',
      level: 'Higher' as LessonLevel,
      subtitle: 'Recursion, sorting algorithms, and Big-O complexity',
      lessons: [
        {
          id: 'py-recursion',
          moduleId: 'mod-higher',
          number: '4.1',
          title: 'Recursion & Call Stack Thinking',
          level: 'Higher' as LessonLevel,
          duration: '10 min',
          intro:
            'A function can call itself to break a large problem into a smaller copy of the exact same problem. This technique—recursion—powers tree search, compilers, fractals, and divide-and-conquer algorithms.',
          concepts: [
            {
              heading: '1. The two mandatory parts of recursion',
              explanation:
                'First, a base case that returns an answer immediately without calling itself. Second, a recursive step that shrinks the input so it is guaranteed to reach that base case.',
              exampleCode: `def countdown(n):
    if n <= 0:
        return 0
    print(n)
    return countdown(n - 1)`,
              keyTakeaway: 'Always write and verify your base case BEFORE writing the recursive call.',
            },
            {
              heading: '2. Tracing the call stack unwind',
              explanation:
                'Calling factorial(4) pauses and waits on 4 * factorial(3), which waits on 3 * factorial(2), down to factorial(1) = 1. Once the base case returns 1, each waiting frame multiplies cleanly back up to 24.',
            },
          ],
          commonMistake: {
            title: 'Missing or unreachable base case',
            note: 'If factorial(n) called factorial(n) instead of factorial(n - 1), the problem never shrinks and exceeds the recursion/step limit.',
          },
          codeTitle: 'Recursive factorial, Fibonacci & Euclid GCD',
          codeExplanation:
            'Shows three classic recursive algorithms—including Euclid’s 2,300-year-old Greatest Common Divisor method.',
          codeSnippet: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)

print("5! =", factorial(5))
print("Fib(7) =", fib(7))
print("GCD(252, 105) =", gcd(252, 105))`,
          walkthrough: [
            'factorial(5) unwinds as 5 * 4 * 3 * 2 * 1 = 120.',
            'fib(7) computes the 7th Fibonacci number (13) by summing two smaller subproblems.',
            'gcd(252, 105) shrinks via remainders: (252,105) -> (105,42) -> (42,21) -> (21,0) -> 21.',
          ],
          challenge: {
            prompt:
              'Write a recursive function sum_up_to(n) that returns 1 + 2 + ... + n, and print sum_up_to(10).',
            hint: 'Base case: if n <= 1: return n. Recursive step: return n + sum_up_to(n - 1).',
            solutionCode: `def sum_up_to(n):
    if n <= 1:
        return n
    return n + sum_up_to(n - 1)

print("Sum 1..10:", sum_up_to(10))`,
          },
        },
        {
          id: 'py-sorting',
          moduleId: 'mod-higher',
          number: '4.2',
          title: 'Sorting Algorithms: Bubble Sort',
          level: 'Higher' as LessonLevel,
          duration: '10 min',
          intro:
            'Sorting puts chaotic data into order so humans and algorithms can search it effortlessly. Bubble Sort teaches how repeated adjacent comparisons gradually push the largest values into place.',
          concepts: [
            {
              heading: '1. Swapping two elements with a temporary variable',
              explanation:
                'To swap arr[j] and arr[j + 1] without losing either value, save one inside temp first, copy the second over the first, then place temp into the second.',
              exampleCode: `temp = arr[j]
arr[j] = arr[j + 1]
arr[j + 1] = temp`,
              keyTakeaway: 'After each outer pass, the largest unsorted value "bubbles" to its final spot at the end.',
            },
            {
              heading: '2. Why nested sorting costs O(n^2) work',
              explanation:
                'With n items, Bubble Sort makes roughly n passes of up to n comparisons each. Doubling the list size roughly quadruples the number of comparisons—useful for learning and small lists, while faster algorithms handle huge datasets.',
            },
          ],
          commonMistake: {
            title: 'Comparing arr[j] with arr[j + 1] at the very last index',
            note: 'If j reaches len(arr) - 1, then j + 1 goes out of bounds! Always stop the inner loop at len(arr) - 1 - i.',
          },
          codeTitle: 'Bubble Sort with live swap counter',
          codeExplanation:
            'Sorts an unsorted array of exam scores in ascending order while counting total comparisons and swaps performed.',
          codeSnippet: `def bubble_sort(arr):
    n = len(arr)
    swaps = 0
    for i in range(n):
        for j in range(0, n - 1 - i):
            if arr[j] > arr[j + 1]:
                temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
                swaps += 1
    print("Total swaps:", swaps)
    return arr

scores = [64, 34, 25, 12, 22, 11, 90]
print("Before:", scores)
sorted_scores = bubble_sort(scores)
print("After:", sorted_scores)`,
          walkthrough: [
            'The outer loop i runs n passes across the list.',
            'The inner loop compares adjacent neighbors arr[j] and arr[j + 1], shrinking by i each pass because the tail is already sorted.',
            'Whenever the left value is larger, the three-line temp swap flips them into ascending order.',
          ],
          challenge: {
            prompt:
              'Modify the comparison inside bubble_sort so it sorts [5, 1, 9, 3, 7] in DESCENDING order (largest to smallest).',
            hint: 'Change arr[j] > arr[j + 1] to arr[j] < arr[j + 1] so smaller items move right.',
            solutionCode: `def bubble_sort_desc(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - 1 - i):
            if arr[j] < arr[j + 1]:
                temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
    return arr

nums = [5, 1, 9, 3, 7]
print("Descending:", bubble_sort_desc(nums))`,
          },
        },
        {
          id: 'py-binary-search',
          moduleId: 'mod-higher',
          number: '4.3',
          title: 'Binary Search & Big-O Complexity',
          level: 'Higher' as LessonLevel,
          duration: '10 min',
          intro:
            'Once data is sorted, how does a search engine locate one item out of a million entries in 20 steps instead of 1,000,000? Binary Search discards half of the remaining data on every single check.',
          concepts: [
            {
              heading: '1. O(n) Linear vs O(log n) Binary Search',
              explanation:
                'Linear search scans one by one—up to 1,000,000 checks for a million items (O(n)). Binary Search inspects the middle index: if the target is smaller, ignore the entire right half; if larger, ignore the left half (O(log n)).',
              keyTakeaway: 'Doubling a sorted dataset only adds ONE extra step to Binary Search.',
            },
            {
              heading: '2. Narrowing the [low, high] window',
              explanation:
                'Keep two index pointers: low = 0 and high = len(arr) - 1. While low <= high, test mid = (low + high) // 2. Move low = mid + 1 if guess is too small, or high = mid - 1 if guess is too big.',
              exampleCode: `mid = (low + high) // 2
if arr[mid] < target:
    low = mid + 1`,
            },
          ],
          commonMistake: {
            title: 'Running Binary Search on an unsorted list',
            note: 'Binary Search relies on sorted order to safely discard half the array. On unsorted data, always sort first or use linear search.',
          },
          codeTitle: 'Binary Search with live step counter',
          codeExplanation:
            'Locates 54 inside an 11-element sorted array in just 2 comparisons and reports its exact zero-based index.',
          codeSnippet: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    steps = 0

    while low <= high:
        steps += 1
        mid = (low + high) // 2
        guess = arr[mid]
        if guess == target:
            print("Found after steps:", steps)
            return mid
        if guess < target:
            low = mid + 1
        else:
            high = mid - 1

    print("Not found after steps:", steps)
    return -1

sorted_data = [4, 9, 15, 21, 28, 34, 41, 49, 54, 63, 78]
idx = binary_search(sorted_data, 54)
print("Target index:", idx)`,
          walkthrough: [
            'Step 1: low = 0, high = 10 -> mid = 5 -> arr[5] is 34 (< 54), so low jumps to 6.',
            'Step 2: low = 6, high = 10 -> mid = 8 -> arr[8] is 54 (match!), returning index 8 immediately.',
            'If a target is missing, low eventually passes high and the function returns -1.',
          ],
          challenge: {
            prompt:
              'Search for 15 instead of 54 in sorted_data and see how many steps Binary Search takes.',
            hint: 'Update binary_search(sorted_data, 54) to binary_search(sorted_data, 15).',
            solutionCode: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    steps = 0

    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if arr[mid] == target:
            print("Found after steps:", steps)
            return mid
        if arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

sorted_data = [4, 9, 15, 21, 28, 34, 41, 49, 54, 63, 78]
print("Index of 15:", binary_search(sorted_data, 15))`,
          },
        },
      ],
    },
    {
      id: 'mod-applied',
      title: 'Module 5 · Applied & Real-World Python',
      level: 'Higher' as LessonLevel,
      subtitle: 'Memoization, data dictionaries, numerical roots & physics simulation',
      lessons: [
        {
          id: 'py-dp-memo',
          moduleId: 'mod-applied',
          number: '5.1',
          title: 'Dynamic Programming & Memoization',
          level: 'Higher' as LessonLevel,
          duration: '12 min',
          intro:
            'Naive recursion recalculates the same subproblems millions of times. Memoization stores already-computed answers in a dictionary or list so exponential O(2^n) recursion turns into lightning-fast O(n) linear time.',
          concepts: [
            {
              heading: '1. Why naive recursion blows up',
              explanation:
                'Calling fib(40) without memory recomputes fib(5) over 63 million times. Every branching recursive call repeats work that earlier branches already finished.',
              keyTakeaway: 'Overlapping subproblems + optimal substructure = use Dynamic Programming.',
            },
            {
              heading: '2. Bottom-up tabulation with a table list',
              explanation:
                'Instead of recursing downwards, fill an array dp[0..n] from small base cases up to n. Each slot reads the two previous slots in O(1) time, making the whole computation O(n).',
              exampleCode: `dp = [0, 1]
for i in range(2, n + 1):
    dp.append(dp[i - 1] + dp[i - 2])`,
            },
          ],
          commonMistake: {
            title: 'Forgetting base cases when initializing the DP table',
            note: 'If you query dp[i - 2] starting at i = 2, your table MUST already hold dp[0] and dp[1] before the loop starts.',
          },
          codeTitle: 'Climbing Stairs & Fast Tabulated Fibonacci',
          codeExplanation:
            'Computes both the 20th Fibonacci number and the exact number of distinct ways to climb 10 stairs taking 1 or 2 steps at a time.',
          codeSnippet: `def fib_fast(n):
    if n <= 1:
        return n
    dp = [0, 1]
    for i in range(2, n + 1):
        dp.append(dp[i - 1] + dp[i - 2])
    return dp[n]

def climb_ways(steps):
    if steps <= 2:
        return steps
    ways = [1, 1, 2]
    for s in range(3, steps + 1):
        ways.append(ways[s - 1] + ways[s - 2])
    return ways[steps]

print("Fibonacci(20):", fib_fast(20))
print("Ways to climb 10 stairs:", climb_ways(10))`,
          walkthrough: [
            'dp starts with [0, 1] and grows linearly up to index 20 without repeating any work.',
            'climb_ways(s) equals climb_ways(s-1) + climb_ways(s-2) because your final jump was either 1 step or 2 steps.',
          ],
          challenge: {
            prompt:
              'Compute the minimum number of coins from [1, 3, 4] needed to make amount 6 using bottom-up DP.',
            hint: 'Start best = [0, 99, 99, 99, 99, 99, 99] and for each amount a from 1..6 take min(best[a], 1 + best[a - c]).',
            solutionCode: `coins = [1, 3, 4]
target = 6
best = [0, 99, 99, 99, 99, 99, 99]

for a in range(1, target + 1):
    for c in coins:
        if c <= a and 1 + best[a - c] < best[a]:
            best[a] = 1 + best[a - c]

print("Min coins for 6:", best[target])`,
          },
        },
        {
          id: 'py-string-analytics',
          moduleId: 'mod-applied',
          number: '5.2',
          title: 'Data Summarisation & Grade Buckets',
          level: 'Higher' as LessonLevel,
          duration: '11 min',
          intro:
            'Real programs summarise raw exam marks, sensor readings, and survey responses into clear distributions, averages, and pass/distinction counts.',
          concepts: [
            {
              heading: '1. Computing mean, range, and threshold counts in one pass',
              explanation:
                'Track running sums, min/max bounds, and category counters inside a single clean loop over your dataset.',
            },
            {
              heading: '2. Bucket counting with frequency lists',
              explanation:
                'Maintain counters for Grade A (80+), B (65–79), C (50–64), and Below 50 so teachers or dashboards see performance shape instantly.',
            },
          ],
          commonMistake: {
            title: 'Initializing max_val = 0 for negative data',
            note: 'Always initialize tracking min/max variables to the FIRST item scores[0], never to 0.',
          },
          codeTitle: 'Class Mark Sheet Analyzer',
          codeExplanation:
            'Summarises a class list of scores into mean, highest, lowest, and grade bucket totals.',
          codeSnippet: `marks = [88, 72, 95, 54, 67, 43, 81, 76, 61, 90]
total = 0
highest = marks[0]
lowest = marks[0]
grade_a = 0
grade_b = 0
grade_c = 0
other = 0

for m in marks:
    total += m
    if m > highest:
        highest = m
    if m < lowest:
        lowest = m
    if m >= 80:
        grade_a += 1
    elif m >= 65:
        grade_b += 1
    elif m >= 50:
        grade_c += 1
    else:
        other += 1

print("Mean:", round(total / len(marks), 1))
print("Range:", lowest, "to", highest)
print("Grades A/B/C/Other:", grade_a, grade_b, grade_c, other)`,
          walkthrough: [
            'highest and lowest start at marks[0] so negative or high-offset marks still compare accurately.',
            'Single loop computes summary statistics and classifies every mark into A, B, C, or Other.',
          ],
          challenge: {
            prompt:
              'Given temperatures = [24, 29, 31, 22, 27, 33, 25], count how many days were hot (>= 28) and compute the average temperature.',
            hint: 'Keep a hot_days counter inside your for loop and divide total by len(temperatures).',
            solutionCode: `temperatures = [24, 29, 31, 22, 27, 33, 25]
total = 0
hot_days = 0
for t in temperatures:
    total += t
    if t >= 28:
        hot_days += 1

print("Average temp:", round(total / len(temperatures), 1))
print("Hot days (>=28):", hot_days)`,
          },
        },
        {
          id: 'py-numerical-root',
          moduleId: 'mod-applied',
          number: '5.3',
          title: 'Numerical Methods: Bisection Root Finder',
          level: 'Higher' as LessonLevel,
          duration: '12 min',
          intro:
            'Many equations in science and engineering—like x^3 - 2x - 5 = 0 or cos(x) = x—have no tidy quadratic formula. Numerical root-finding uses code to trap and zoom in on the exact solution to any decimal accuracy.',
          concepts: [
            {
              heading: '1. Sign-change bracket theorem',
              explanation:
                'If a continuous function f(x) is negative at x = a and positive at x = b (so f(a)*f(b) < 0), the curve MUST cross zero at least once between a and b.',
              keyTakeaway: 'Halving the bracket [a, b] shrinks uncertainty by 50% on every single iteration.',
            },
            {
              heading: '2. Stopping criteria & precision',
              explanation:
                'Stop after a fixed number of iterations or when (b - a) / 2 is smaller than your tolerance (like 0.0001).',
            },
          ],
          commonMistake: {
            title: 'Updating the wrong endpoint after testing the midpoint',
            note: 'If f(a) and f(mid) have the SAME sign, the root cannot be in [a, mid]—so set a = mid, otherwise set b = mid.',
          },
          codeTitle: 'Solving x^3 - 2x - 5 = 0 via Bisection',
          codeExplanation:
            'Starts with bracket [2.0, 3.0] and halves the interval 16 times to locate the root near 2.0946.',
          codeSnippet: `def f(x):
    return x * x * x - 2 * x - 5

a = 2.0
b = 3.0

for step in range(1, 17):
    mid = (a + b) / 2
    val = f(mid)
    if f(a) * val <= 0:
        b = mid
    else:
        a = mid

root = (a + b) / 2
print("Approx root:", round(root, 5))
print("Residual f(root):", round(f(root), 6))`,
          walkthrough: [
            'f(2) = -1 (< 0) and f(3) = 16 (> 0), guaranteeing a root inside [2, 3].',
            'Each of the 16 iterations cuts the interval width in half (1 / 65536), pinning down 5 decimal digits.',
          ],
          challenge: {
            prompt:
              'Use Bisection on [1.0, 2.0] for 18 steps to approximate sqrt(2) by solving x^2 - 2 = 0.',
            hint: 'Define g(x) = x * x - 2 and check g(a) * g(mid) <= 0.',
            solutionCode: `def g(x):
    return x * x - 2

a = 1.0
b = 2.0
for step in range(1, 19):
    mid = (a + b) / 2
    if g(a) * g(mid) <= 0:
        b = mid
    else:
        a = mid

print("Approx sqrt(2):", round((a + b) / 2, 5))`,
          },
        },
        {
          id: 'py-projectile-sim',
          moduleId: 'mod-applied',
          number: '5.4',
          title: 'Physics Motion Simulation (Euler Steps)',
          level: 'Higher' as LessonLevel,
          duration: '12 min',
          intro:
            'Game engines and spacecraft navigators predict trajectories by advancing position and velocity in tiny time slices dt. This Euler integration loop bridges Physics mechanics directly with Python simulation.',
          concepts: [
            {
              heading: '1. Discrete time-stepping with dt',
              explanation:
                'Every dt seconds (for example dt = 0.05 s), update position using current velocity and update vertical velocity using gravity g = 9.81 m/s^2.',
              exampleCode: `x = x + vx * dt
y = y + vy * dt
vy = vy - g * dt`,
              keyTakeaway: 'Smaller time steps dt give more accurate physics trajectories.',
            },
          ],
          commonMistake: {
            title: 'Forgetting to stop the loop when y drops below ground (y < 0)',
            note: 'Simulate flight while y >= 0, and record max_h whenever y reaches a new peak.',
          },
          codeTitle: 'Simulating a 45-Degree Projectile Launch',
          codeExplanation:
            'Tracks horizontal distance, vertical height, and peak altitude of a ball launched at 20 m/s at 45 degrees.',
          codeSnippet: `speed = 20.0
angle_rad = 45.0 * 3.14159265 / 180.0
vx = speed * cos(angle_rad)
vy = speed * sin(angle_rad)

x = 0.0
y = 0.0
dt = 0.02
g = 9.81
max_y = 0.0
t = 0.0

while y >= 0.0:
    if y > max_y:
        max_y = y
    x = x + vx * dt
    y = y + vy * dt
    vy = vy - g * dt
    t = t + dt

print("Flight time (s):", round(t, 2))
print("Max height (m):", round(max_y, 2))
print("Range (m):", round(x, 2))`,
          walkthrough: [
            'Decomposes launch speed into vx = speed * cos(angle) and vy = speed * sin(angle).',
            'Each 0.02 s step moves (x, y) and subtracts g*dt from vertical velocity until landing.',
          ],
          challenge: {
            prompt:
              'Simulate a dropped ball from height y = 45.0 m (vx = 0, vy = 0) with dt = 0.02 s and print the time it hits the ground.',
            hint: 'Start with y = 45.0, vy = 0.0, and loop while y > 0.0.',
            solutionCode: `y = 45.0
vy = 0.0
dt = 0.02
g = 9.81
t = 0.0

while y > 0.0:
    y = y + vy * dt
    vy = vy - g * dt
    t = t + dt

print("Impact time (s):", round(t, 2))
print("Impact speed (m/s):", round(abs(vy), 2))`,
          },
        },
      ],
    },
  ] as PythonModule[],
};

export const ALL_PYTHON_LESSONS: PythonLesson[] = PYTHON_COURSE.modules.flatMap(
  (m) => m.lessons
);
