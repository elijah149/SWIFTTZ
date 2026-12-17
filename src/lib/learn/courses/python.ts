import {
  chapter,
  CODE,
  codeLab,
  deep,
  E,
  lesson,
  matchLab,
  orderLab,
  Q,
  TABLE,
  UL,
} from "@/lib/learn/en";
import type { LearnCourse } from "@/lib/learn/types";

export const course: LearnCourse = {
  slug: "python-programming-for-beginners",
  app: "python",
  title: E("Python Programming for Beginners"),
  tagline: E(
    "Learn Python from zero: variables, decisions, loops, functions, lists, dictionaries, files, errors, modules, data and small real projects, writing and running real code in the browser in every lesson.",
  ),
  chapters: [
    chapter("Python basics", "beginner", [
      lesson(
        "py-intro",
        "What Python is and your first program",
        8,
        "Python is a popular, readable programming language used for web apps, data analysis, automation, AI, IoT (MicroPython on ESP32) and teaching.",
        [
          CODE(
            'print("Habari, Tanzania!")\nprint("My first Python program")',
            "print() shows text on the screen",
          ),
          ...deep({
            about: [
              "A program is a list of instructions the computer follows from top to bottom. Python reads each line, runs it, and moves on. print() displays values; text must be inside quotes (\"...\" or '...').",
              "You can run Python in many places: the editor in these lessons (it runs in your browser), the python3 command on Ubuntu (already installed), IDLE, VS Code with the Python extension, Google Colab, or Thonny (great for beginners and MicroPython).",
              "Errors are normal. Python tells you the line and the kind of error (SyntaxError, NameError…). Read the last line of the error message first; it usually explains the problem.",
            ],
            steps: [
              "Open the editor below.",
              'Type print("Hello") and press Run.',
              "Change the text and run again.",
              "Add a second print line.",
              "Make a mistake on purpose (remove a quote) and read the error.",
            ],
            example:
              'A student writes print("Karibu SwiftTech") and sees the message instantly. When she forgets the closing quote, Python shows SyntaxError: unterminated string literal, pointing at the line. Adding the quote fixes it.',
            mistakes: [
              "Forgetting quotes around text.",
              "Writing Print with a capital P (Python is case-sensitive).",
              "Using curly quotes “ ” copied from Word.",
            ],
            practice: [
              "Print your name and your school.",
              "Print three lines of a short poem you wrote.",
              "Run python3 in the Ubuntu terminal and print a message.",
            ],
          }),
        ],
        [
          Q(
            "Which function shows output?",
            ["print()", "show()", "echo()", "display()"],
            0,
            "print() writes to the screen.",
          ),
          Q(
            'Python is case-sensitive. Print("Hi") will…',
            ["Cause an error", "Work the same", "Print in capitals", "Do nothing"],
            0,
            "Print ≠ print.",
          ),
          Q(
            "Text values must be…",
            ["Inside quotes", "In brackets only", "Written in capitals", "Numbers"],
            0,
            "\"text\" or 'text'.",
          ),
        ],
        codeLab(
          'Print two lines: first "Habari, Tanzania!" and then "I am learning Python".',
          'print("Habari")\n',
          [
            {
              type: "outputLines",
              equals: ["Habari, Tanzania!", "I am learning Python"],
              label: "Output is exactly the two lines",
            },
            { type: "codeHas", words: ["print("], label: "Uses print()" },
          ],
          "Use two print() lines with the exact text.",
          'print("Habari, Tanzania!")\nprint("I am learning Python")',
        ),
      ),
      lesson(
        "py-variables",
        "Variables and data types",
        9,
        "A variable is a name that stores a value. Python figures out the type automatically: text (str), whole numbers (int), decimals (float) and True/False (bool).",
        [
          TABLE(
            ["Type", "Example", "Meaning"],
            ["str", 'name = "Asha"', "Text"],
            ["int", "age = 21", "Whole number"],
            ["float", "price = 35000.5", "Decimal number"],
            ["bool", "is_student = True", "True or False"],
          ),
          ...deep({
            about: [
              "Assignment uses = : the value on the right is stored in the name on the left. Variable names should be descriptive and use snake_case: total_price, not tp. They can't start with a number or contain spaces.",
              'type(x) tells you a value\'s type. Types matter: "5" + "5" gives "55" (joining text), while 5 + 5 gives 10. Convert with int(), float() and str().',
              'f-strings make output readable: f"{name} is {age} years old". Anything inside {} is evaluated and inserted. Use :, for thousands separators: f"{price:,}" → 35,000.',
            ],
            steps: [
              "Create name, age and price variables.",
              "Print them with an f-string.",
              "Check their types with type().",
              "Change a value and print again.",
              "Try adding a string and a number to see the error.",
            ],
            example:
              'price = 35000 and qty = 3. total = price * qty gives 105000. print(f"Total: TSh {total:,}") prints Total: TSh 105,000.',
            mistakes: [
              "Spaces in variable names.",
              "Mixing text and numbers without converting.",
              "Using = when you mean == (comparison).",
            ],
            practice: [
              "Store your name, age and city; print a sentence.",
              "Calculate a shopping total with 3 items.",
              "Print a price with thousands separators.",
            ],
          }),
        ],
        [
          Q(
            "Which is a valid variable name?",
            ["total_price", "total price", "2total", "total-price"],
            0,
            "snake_case, no spaces or leading digits.",
          ),
          Q('"5" + "5" gives…', ['"55"', "10", "Error", '"10"'], 0, "Strings join."),
          Q(
            'f"{x:,}" with x = 35000 prints…',
            ["35,000", "35000.0", "{x:,}", "35.000"],
            0,
            "Thousands separator.",
          ),
        ],
        codeLab(
          "A power bank costs 35000 TSh. A customer buys 3. Store price and qty in variables, compute total, and print exactly: Total: TSh 105,000",
          "price = 35000\nqty = 3\n# compute total and print it\n",
          [
            {
              type: "outputLines",
              equals: ["Total: TSh 105,000"],
              label: "Prints Total: TSh 105,000",
            },
            {
              type: "codeHas",
              words: ["price", "qty", "*"],
              label: "Uses the variables and multiplication",
            },
          ],
          'total = price * qty, then print(f"Total: TSh {total:,}")',
          'price = 35000\nqty = 3\ntotal = price * qty\nprint(f"Total: TSh {total:,}")',
        ),
      ),
      lesson(
        "py-math",
        "Numbers and arithmetic",
        8,
        "Python is an excellent calculator: + − * / for basic maths, // for whole division, % for remainder and ** for powers.",
        [
          TABLE(
            ["Operator", "Example", "Result"],
            ["+ − * /", "10 / 4", "2.5"],
            ["//", "10 // 4", "2 (whole part)"],
            ["%", "10 % 4", "2 (remainder)"],
            ["**", "2 ** 3", "8"],
            ["round()", "round(3.14159, 2)", "3.14"],
          ),
          ...deep({
            about: [
              "Order of operations follows maths: brackets, powers, multiplication/division, addition/subtraction. Use brackets to be clear: (a + b) * c.",
              "// and % are useful for real problems: converting minutes to hours and minutes, splitting items into boxes, checking even/odd numbers (n % 2 == 0).",
              "Floats can show tiny rounding effects (0.1 + 0.2 = 0.30000000000000004). Use round() for display, and for money consider working in whole shillings (int).",
            ],
            steps: [
              "Try each operator in the editor.",
              "Calculate VAT at 18% of a price.",
              "Convert 135 minutes to hours and minutes with // and %.",
              "Round a result to 2 decimals.",
              "Use brackets to control order.",
            ],
            example:
              "135 // 60 = 2 and 135 % 60 = 15, so 135 minutes is 2 h 15 min. A 50,000 item with 18% VAT: 50000 * 1.18 = 59000.0.",
            mistakes: [
              "Expecting / to return a whole number.",
              "Forgetting brackets.",
              "Comparing floats exactly.",
            ],
            practice: [
              "Compute area of a 4.5 m × 3.2 m room.",
              "Split 47 students into groups of 6 (groups and leftovers).",
              "Compute 2 to the power 10.",
            ],
          }),
        ],
        [
          Q("17 // 5 =", ["3", "3.4", "2", "5"], 0, "Whole-number division."),
          Q("17 % 5 =", ["2", "3", "3.4", "0"], 0, "Remainder."),
          Q("2 ** 4 =", ["16", "8", "6", "24"], 0, "Power."),
        ],
        codeLab(
          "Convert 135 minutes into hours and minutes using // and %. Print exactly: 2 h 15 min",
          "minutes = 135\n",
          [
            { type: "outputLines", equals: ["2 h 15 min"], label: "Prints 2 h 15 min" },
            { type: "codeHas", words: ["//", "%"], label: "Uses // and %" },
          ],
          "hours = minutes // 60; rest = minutes % 60",
          'minutes = 135\nhours = minutes // 60\nrest = minutes % 60\nprint(f"{hours} h {rest} min")',
        ),
      ),
      lesson(
        "py-strings",
        "Working with text (strings)",
        9,
        "Strings hold text. Python has many tools to change case, find text, replace words, split and join.",
        [
          TABLE(
            ["Method", "Example", "Result"],
            [".upper() / .lower()", '"dar".upper()', '"DAR"'],
            [".title()", '"asha juma".title()', '"Asha Juma"'],
            [".strip()", '"  hi ".strip()', '"hi"'],
            [".replace()", '"0712".replace("0", "+255", 1)', '"+255712"'],
            [".split()", '"a,b,c".split(",")', '["a", "b", "c"]'],
            ["len()", 'len("Python")', "6"],
          ),
          ...deep({
            about: [
              'Strings are sequences: "Python"[0] is "P", "Python"[-1] is "n", and slicing "Python"[0:3] gives "Pyt". Strings can\'t be changed in place; methods return new strings.',
              "Cleaning user input is common: name.strip().title() removes extra spaces and fixes capitals, just like TRIM and PROPER in Excel.",
              'in checks membership: "Dar" in "Dar es Salaam" is True. This is useful for simple searches and validation.',
            ],
            steps: [
              "Store a messy name with spaces.",
              "Clean it with strip() and title().",
              "Count characters with len().",
              "Replace a word.",
              "Split a comma-separated list.",
            ],
            example:
              'A form returns "  neema MOSHI ". name.strip().title() gives "Neema Moshi", ready for a certificate.',
            mistakes: [
              "Forgetting that methods return a new string.",
              "Indexing past the end (IndexError).",
              "Confusing split() and join().",
            ],
            practice: [
              "Clean 3 messy names.",
              "Count letters in your full name.",
              'Convert "0712345678" to "+255712345678".',
            ],
          }),
        ],
        [
          Q('"Python"[0] is…', ['"P"', '"y"', '"n"', "Error"], 0, "Indexing starts at 0."),
          Q(
            '"  hi ".strip() gives…',
            ['"hi"', '"  hi"', '"hi "', '"HI"'],
            0,
            "Removes outer spaces.",
          ),
          Q('len("Dar") =', ["3", "2", "4", "0"], 0, "Three characters."),
        ],
        codeLab(
          "Clean the name so it prints exactly: Neema Moshi. Then print its length (number of characters) on the next line.",
          'raw = "  neema MOSHI  "\n',
          [
            {
              type: "outputLines",
              equals: ["Neema Moshi", "11"],
              label: "Prints Neema Moshi and 11",
            },
            { type: "codeHas", words: ["strip", "title"], label: "Uses strip() and title()" },
          ],
          "clean = raw.strip().title(); print(clean); print(len(clean))",
          'raw = "  neema MOSHI  "\nclean = raw.strip().title()\nprint(clean)\nprint(len(clean))',
        ),
      ),
      lesson(
        "py-input",
        "Input and type conversion",
        8,
        "input() asks the user to type something. It always returns text, so convert to int or float before doing maths.",
        [
          CODE(
            'name = input("Your name: ")\nage = int(input("Your age: "))\nprint(f"{name}, next year you will be {age + 1}")',
            "Convert input before calculating",
          ),
          ...deep({
            about: [
              'input() pauses the program and returns whatever the user typed as a string. "21" is text, so "21" + 1 causes TypeError. Use int("21") or float("3.5").',
              'If the user types something invalid ("abc" for an age), int() raises ValueError. Later you\'ll handle this with try/except.',
              "In these lessons, input() reads prepared answers (shown above the output) so the checks are automatic. On your own computer, you type them.",
            ],
            steps: [
              "Read a name with input().",
              "Read a number and convert with int().",
              "Calculate with the number.",
              "Print a friendly result.",
              "Try entering text where a number is expected (on your PC) to see ValueError.",
            ],
            example:
              "A simple shop calculator reads item price and quantity, converts both with int(), and prints the total.",
            mistakes: [
              "Forgetting to convert input to a number.",
              "Using int() for decimal values (use float()).",
              "No prompt text, so users don't know what to type.",
            ],
            practice: [
              "Ask for two numbers and print their sum.",
              "Ask for temperature in °C and print °F (C × 9/5 + 32).",
              "Ask for a name and greet the user.",
            ],
          }),
        ],
        [
          Q("input() returns…", ["A string", "An int", "A float", "A list"], 0, "Always text."),
          Q(
            'To convert "3.5" to a number use…',
            ["float()", "int()", "str()", "len()"],
            0,
            "Decimals need float.",
          ),
          Q(
            'int("abc") raises…',
            ["ValueError", "NameError", "SyntaxError", "Nothing"],
            0,
            "Not a valid number.",
          ),
        ],
        codeLab(
          "Read a price and a quantity with input(), convert them, and print exactly: Total = 105000",
          'price = input("Price: ")\nqty = input("Qty: ")\n',
          [
            { type: "output", includes: "Total = 105000", label: "Prints Total = 105000" },
            { type: "codeHas", words: ["int(", "input("], label: "Converts input with int()" },
          ],
          "Wrap input() with int(), then multiply.",
          'price = int(input("Price: "))\nqty = int(input("Qty: "))\nprint(f"Total = {price * qty}")',
          ["35000", "3"],
        ),
      ),
      lesson(
        "py-if",
        "Decisions with if, elif, else",
        9,
        "if lets a program choose what to do. Conditions use comparison operators and evaluate to True or False.",
        [
          TABLE(
            ["Operator", "Meaning"],
            ["==", "Equal"],
            ["!=", "Not equal"],
            ["> <", "Greater / less"],
            [">= <=", "Greater or equal / less or equal"],
            ["and / or / not", "Combine conditions"],
          ),
          CODE(
            'mark = 72\nif mark >= 80:\n    print("A")\nelif mark >= 65:\n    print("B")\nelse:\n    print("C or below")',
            "Indentation (4 spaces) shows which lines belong to each branch",
          ),
          ...deep({
            about: [
              "Indentation is part of Python's grammar. Lines inside an if must be indented equally (4 spaces is standard). Wrong indentation causes IndentationError or wrong logic.",
              "Python checks conditions from top to bottom and runs only the first true branch. Order matters: check the highest grade first.",
              'Combine conditions: if age >= 18 and has_id: … ; if day == "Sat" or day == "Sun": … Use not to reverse.',
            ],
            steps: [
              "Write the condition in words first.",
              "Translate it to Python with comparison operators.",
              "Indent the code inside each branch.",
              "Test values at the boundaries (49, 50, 51).",
              "Add elif branches for more cases.",
            ],
            example:
              "A delivery fee rule: free above TSh 100,000, TSh 3,000 for orders above 30,000, otherwise TSh 5,000. if/elif/else implements it in 6 lines.",
            mistakes: [
              "Using = instead of ==.",
              "Missing colon at the end of if lines.",
              "Wrong order of conditions.",
            ],
            practice: [
              "Classify a temperature as cold, warm or hot.",
              "Check if a number is even or odd.",
              "Write a login check with username and PIN.",
            ],
          }),
        ],
        [
          Q("Which compares equality?", ["==", "=", "!=", ":="], 0, "= assigns, == compares."),
          Q(
            "Which line ends with a colon?",
            ["if mark >= 50:", "print(mark):", "mark = 50:", "None"],
            0,
            "if, elif, else, for, while, def lines end with :.",
          ),
          Q(
            "With if/elif/else, how many branches run?",
            ["Only the first true one", "All true ones", "All", "None"],
            0,
            "First match wins.",
          ),
        ],
        codeLab(
          "Set the delivery fee: orders of 100000 or more → 0, orders above 30000 → 3000, otherwise 5000. For order = 45000, print exactly: Delivery fee: 3000",
          "order = 45000\n",
          [
            {
              type: "outputLines",
              equals: ["Delivery fee: 3000"],
              label: "Prints Delivery fee: 3000",
            },
            { type: "codeHas", words: ["if", "elif", "else"], label: "Uses if / elif / else" },
          ],
          "Check >= 100000 first, then > 30000.",
          'order = 45000\nif order >= 100000:\n    fee = 0\nelif order > 30000:\n    fee = 3000\nelse:\n    fee = 5000\nprint(f"Delivery fee: {fee}")',
        ),
      ),
      lesson(
        "py-while",
        "Loops with while",
        8,
        "A while loop repeats while a condition stays true. It's useful when you don't know in advance how many times to repeat.",
        [
          CODE(
            "balance = 100000\nmonth = 0\nwhile balance < 150000:\n    balance = balance * 1.05\n    month += 1\nprint(month, round(balance))",
            "Repeat until a goal is reached",
          ),
          ...deep({
            about: [
              "Every while loop needs something that eventually makes the condition false; otherwise it runs forever (an infinite loop). In the browser editor, an infinite loop can freeze the page, so double-check your update step.",
              "break exits a loop immediately; continue skips to the next round. Use them sparingly to keep code readable.",
              "Typical uses: menus that repeat until the user chooses Exit, retrying a sensor reading, saving until a target is reached.",
            ],
            steps: [
              "Set a starting value.",
              "Write the condition.",
              "Update the value inside the loop.",
              "Count iterations if needed.",
              "Print the result after the loop.",
            ],
            example:
              "Savings of TSh 100,000 growing 5% per month take 9 months to pass TSh 150,000. A while loop counts the months automatically.",
            mistakes: [
              "Forgetting to update the variable (infinite loop).",
              "Off-by-one conditions (< vs <=).",
              "Printing inside the loop when you want one result.",
            ],
            practice: [
              "Count down from 10 to 1.",
              "Double a number until it exceeds 1000.",
              "Sum numbers 1 to 100 with while.",
            ],
          }),
        ],
        [
          Q(
            "What causes an infinite loop?",
            ["The condition never becomes false", "Using print", "Using numbers", "Indentation"],
            0,
            "Update the variable.",
          ),
          Q(
            "break does…",
            ["Exit the loop", "Skip one round", "Restart Python", "Nothing"],
            0,
            "Stops the loop.",
          ),
          Q(
            "A while loop is best when…",
            [
              "You don't know how many repetitions",
              "You have a fixed list",
              "Never",
              "Only for text",
            ],
            0,
            "Condition-based repetition.",
          ),
        ],
        codeLab(
          "Savings start at 100000 and grow 10% each month. Use a while loop to find how many months until the balance is at least 200000. Print exactly: Months: 8",
          "balance = 100000\nmonths = 0\n",
          [
            { type: "outputLines", equals: ["Months: 8"], label: "Prints Months: 8" },
            { type: "codeHas", words: ["while"], label: "Uses a while loop" },
          ],
          "while balance < 200000: balance *= 1.1; months += 1",
          'balance = 100000\nmonths = 0\nwhile balance < 200000:\n    balance *= 1.1\n    months += 1\nprint(f"Months: {months}")',
        ),
      ),
      lesson(
        "py-for",
        "Loops with for and range",
        9,
        "A for loop goes through each item of a sequence: a range of numbers, a string, or a list.",
        [
          TABLE(
            ["Code", "Produces"],
            ["range(5)", "0, 1, 2, 3, 4"],
            ["range(1, 6)", "1, 2, 3, 4, 5"],
            ["range(0, 20, 5)", "0, 5, 10, 15"],
            ['for ch in "Dar"', "D, a, r"],
          ),
          ...deep({
            about: [
              'range(start, stop, step) stops before stop. range(1, 11) gives 1 to 10. This "stop is excluded" rule is the same in slicing.',
              "Accumulator pattern: start a total at 0 and add inside the loop. Counter pattern: start at 0 and add 1 when a condition is true. These two patterns solve many problems.",
              "Nested loops (a loop inside a loop) create tables and grids, for example a multiplication table.",
            ],
            steps: [
              "Loop over range(1, 6) and print each number.",
              "Use an accumulator to sum 1 to 100.",
              "Count even numbers in a range.",
              "Loop over a string's characters.",
              "Build a multiplication table with nested loops.",
            ],
            example:
              "The sum 1 + 2 + … + 100 is 5050. total = 0; for n in range(1, 101): total += n; print(total).",
            mistakes: [
              "Expecting range(1, 10) to include 10.",
              "Resetting the total inside the loop.",
              "Wrong indentation of print.",
            ],
            practice: [
              "Print the 7 times table up to 7 × 10.",
              "Sum all odd numbers below 50.",
              "Count vowels in a sentence.",
            ],
          }),
        ],
        [
          Q(
            "range(1, 5) gives…",
            ["1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "5"],
            0,
            "Stop is excluded.",
          ),
          Q(
            "Accumulator pattern means…",
            [
              "Start at 0 and add inside the loop",
              "Print everything",
              "Delete items",
              "Use while only",
            ],
            0,
            "Running total.",
          ),
          Q(
            "range(0, 10, 2) gives…",
            ["0, 2, 4, 6, 8", "0 to 10", "2, 4, 6, 8, 10", "1, 3, 5, 7, 9"],
            0,
            "Step of 2.",
          ),
        ],
        codeLab(
          "Print the 7 times table from 7 x 1 to 7 x 5, one per line, exactly like: 7 x 1 = 7",
          "",
          [
            {
              type: "outputLines",
              equals: ["7 x 1 = 7", "7 x 2 = 14", "7 x 3 = 21", "7 x 4 = 28", "7 x 5 = 35"],
              label: "Prints the 5 lines exactly",
            },
            { type: "codeHas", words: ["for", "range"], label: "Uses for and range" },
          ],
          'for i in range(1, 6): print(f"7 x {i} = {7 * i}")',
          'for i in range(1, 6):\n    print(f"7 x {i} = {7 * i}")',
        ),
      ),
      lesson(
        "py-lists",
        "Lists",
        10,
        "A list stores many values in order: prices, names, sensor readings. Lists can grow, shrink and be sorted.",
        [
          TABLE(
            ["Operation", "Example"],
            ["Create", "prices = [35000, 3000, 8000]"],
            ["Index", "prices[0] → 35000"],
            ["Add", "prices.append(15000)"],
            ["Remove", "prices.remove(3000)"],
            ["Length", "len(prices)"],
            ["Sum / min / max", "sum(prices), min(prices), max(prices)"],
            ["Sort", "prices.sort() or sorted(prices)"],
          ),
          ...deep({
            about: [
              "Lists are mutable: you can change items in place (prices[1] = 3500). Indexing starts at 0; negative indices count from the end (prices[-1] is the last item).",
              "Looping over lists is the most common pattern: for p in prices: … . Use enumerate() when you need the position too: for i, p in enumerate(prices, start=1).",
              "List comprehensions create new lists concisely: with_vat = [p * 1.18 for p in prices]; cheap = [p for p in prices if p < 10000].",
            ],
            steps: [
              "Create a list of prices.",
              "Print the first and last item.",
              "Append a new price.",
              "Calculate sum, average, min and max.",
              "Create a filtered list with a comprehension.",
            ],
            example:
              "Daily sales [120000, 95000, 180000, 70000, 150000]: total 615000, average 123000, best day 180000. Three built-in functions answer the manager's questions.",
            mistakes: [
              "IndexError from using len(list) as an index.",
              "Modifying a list while looping over it.",
              "Confusing sort() (in place) with sorted() (new list).",
            ],
            practice: [
              "Store 5 marks and print average.",
              "Remove the lowest mark and recalculate.",
              "Make a list of names in capitals with a comprehension.",
            ],
          }),
        ],
        [
          Q(
            "prices[-1] gives…",
            ["The last item", "The first item", "An error always", "The length"],
            0,
            "Negative index from the end.",
          ),
          Q(
            "Which adds an item to the end?",
            ["append()", "add()", "push()", "insert_end()"],
            0,
            "list.append(x).",
          ),
          Q(
            "sorted(prices) …",
            [
              "Returns a new sorted list",
              "Sorts in place and returns None",
              "Deletes items",
              "Reverses only",
            ],
            0,
            "sort() is in place.",
          ),
        ],
        codeLab(
          "For sales = [120000, 95000, 180000, 70000, 150000] print three lines exactly: Total: 615000, Average: 123000, Best: 180000",
          "sales = [120000, 95000, 180000, 70000, 150000]\n",
          [
            {
              type: "outputLines",
              equals: ["Total: 615000", "Average: 123000", "Best: 180000"],
              label: "Prints total, average and best",
            },
            { type: "codeHas", words: ["sum(", "max(", "len("], label: "Uses sum, max and len" },
          ],
          "Average = sum(sales) // len(sales) to keep it a whole number.",
          'sales = [120000, 95000, 180000, 70000, 150000]\nprint(f"Total: {sum(sales)}")\nprint(f"Average: {sum(sales) // len(sales)}")\nprint(f"Best: {max(sales)}")',
        ),
      ),
    ]),
    chapter("Building real programs", "intermediate", [
      lesson(
        "py-functions",
        "Functions",
        10,
        "A function is a named block of code you can reuse. Functions take inputs (parameters) and can return outputs.",
        [
          CODE(
            "def add_vat(price, rate=0.18):\n    return price * (1 + rate)\n\nprint(add_vat(50000))        # 59000.0\nprint(add_vat(50000, 0.16))  # 58000.0",
            "def, parameters, default values and return",
          ),
          ...deep({
            about: [
              "Functions make programs shorter, clearer and easier to test. If you copy-paste the same code twice, it probably belongs in a function.",
              "return sends a value back to the caller; print only shows it on screen. A function without return gives None. Use return when another part of the program needs the result.",
              "Variables created inside a function are local: they don't exist outside. Pass data in through parameters and get it out with return.",
            ],
            steps: [
              "Identify a repeated calculation.",
              "Write def name(parameters):",
              "Indent the body and return the result.",
              "Call the function with different arguments.",
              "Add a default parameter value if useful.",
            ],
            example:
              'def grade(mark): returns "A"/"B"/"C"/"F". The same function grades every student in a list with one loop.',
            mistakes: [
              "Printing instead of returning.",
              "Forgetting to call the function (no brackets).",
              "Using variables from outside instead of parameters.",
            ],
            practice: [
              "Write a function for area of a rectangle.",
              "Write is_even(n) returning True/False.",
              "Write a function converting TSh to USD with a rate parameter.",
            ],
          }),
        ],
        [
          Q(
            "Which keyword defines a function?",
            ["def", "func", "function", "define"],
            0,
            "def name():",
          ),
          Q(
            "A function with no return gives…",
            ["None", "0", "An error", '""'],
            0,
            "Default return value.",
          ),
          Q(
            "Why use functions?",
            ["Reuse and clarity", "To slow code", "Only for maths", "To avoid variables"],
            0,
            "Don't repeat yourself.",
          ),
        ],
        codeLab(
          'Write a function grade(mark) that returns "A" for 80+, "B" for 65–79, "C" for 50–64 and "F" below 50. Then print grade(85), grade(70), grade(50) and grade(30) on separate lines.',
          "def grade(mark):\n    # your code\n    pass\n",
          [
            { type: "outputLines", equals: ["A", "B", "C", "F"], label: "Prints A, B, C, F" },
            {
              type: "codeHas",
              words: ["def grade", "return"],
              label: "Defines grade() with return",
            },
          ],
          "Use if/elif/else inside the function and return the letter.",
          'def grade(mark):\n    if mark >= 80:\n        return "A"\n    elif mark >= 65:\n        return "B"\n    elif mark >= 50:\n        return "C"\n    return "F"\n\nfor m in [85, 70, 50, 30]:\n    print(grade(m))',
        ),
      ),
      lesson(
        "py-dicts",
        "Dictionaries",
        10,
        "A dictionary stores key–value pairs, like a phone book or a price list: look up a value by its key.",
        [
          CODE(
            'prices = {"arduino": 35000, "esp32": 28000, "led": 200}\nprint(prices["esp32"])      # 28000\nprices["servo"] = 9000       # add\nfor item, price in prices.items():\n    print(item, price)',
            "Look up, add and loop over a dictionary",
          ),
          ...deep({
            about: [
              "Keys must be unique and are usually strings or numbers. Values can be anything: numbers, lists or other dictionaries (nested data, like JSON).",
              "Accessing a missing key with d[key] raises KeyError. Use d.get(key, default) to return a default instead. Check membership with key in d.",
              "Dictionaries are perfect for counting: counts[word] = counts.get(word, 0) + 1 counts how many times each word appears.",
            ],
            steps: [
              "Create a price dictionary.",
              "Look up one price.",
              "Add and update items.",
              "Loop with .items().",
              "Use .get() for safe lookups.",
            ],
            example:
              'A shop\'s stock is {"cable": 120, "charger": 15}. After selling 3 chargers: stock["charger"] -= 3. Low-stock items: [k for k, v in stock.items() if v < 20].',
            mistakes: [
              "KeyError from missing keys.",
              "Using lists when you need lookups by name.",
              "Expecting dictionaries to be sorted by value.",
            ],
            practice: [
              "Make a dictionary of 5 students and marks.",
              "Count fruit names in a list.",
              "Find items with stock below 10.",
            ],
          }),
        ],
        [
          Q(
            'd.get("x", 0) returns 0 when…',
            ['"x" is not a key', '"x" is 0 only', "Always", "Never"],
            0,
            "Safe default.",
          ),
          Q(
            "Which loops over keys and values?",
            ["d.items()", "d.keys()", "d.values()", "d.pairs()"],
            0,
            "items() gives pairs.",
          ),
          Q(
            "Dictionary keys must be…",
            ["Unique", "Lists", "Sorted", "Numbers only"],
            0,
            "One value per key.",
          ),
        ],
        codeLab(
          "Count how many times each item appears in orders and print the counts in this exact order: arduino 3, led 2, esp32 1 (one per line, format: arduino 3).",
          'orders = ["arduino", "led", "arduino", "esp32", "led", "arduino"]\ncounts = {}\n',
          [
            {
              type: "outputLines",
              equals: ["arduino 3", "led 2", "esp32 1"],
              label: "Prints the three counts",
            },
            { type: "codeHas", words: ["counts", "get("], label: "Uses a dictionary with get()" },
          ],
          "counts[o] = counts.get(o, 0) + 1, then loop over counts.items().",
          'orders = ["arduino", "led", "arduino", "esp32", "led", "arduino"]\ncounts = {}\nfor o in orders:\n    counts[o] = counts.get(o, 0) + 1\nfor item, n in counts.items():\n    print(item, n)',
        ),
      ),
      lesson(
        "py-tuples-sets",
        "Tuples and sets",
        8,
        "Tuples are fixed sequences (can't change). Sets store unique items and support fast membership and set maths.",
        [
          TABLE(
            ["", "List", "Tuple", "Set"],
            ["Syntax", "[1, 2]", "(1, 2)", "{1, 2}"],
            ["Ordered", "Yes", "Yes", "No"],
            ["Changeable", "Yes", "No", "Yes (add/remove)"],
            ["Duplicates", "Allowed", "Allowed", "Removed"],
            [
              "Typical use",
              "Collections",
              "Fixed records, coordinates",
              "Unique values, membership",
            ],
          ),
          ...deep({
            about: [
              'Tuples are good for records that shouldn\'t change: (latitude, longitude), ("Mon", 9, 17). Functions can return several values as a tuple: return total, average; then t, a = f().',
              'Sets remove duplicates automatically: set(["dar", "dar", "arusha"]) → {"dar", "arusha"}. Set operations: a | b (union), a & b (intersection), a - b (difference).',
              "Membership checks (x in my_set) are very fast even for large sets, useful for checking registered IDs or banned words.",
            ],
            steps: [
              "Create a tuple for a GPS point.",
              "Unpack it into two variables.",
              "Create a set from a list with duplicates.",
              "Find common students between two clubs with &.",
              "Check membership with in.",
            ],
            example:
              'Robotics club {"Asha", "Juma", "Neema"} and coding club {"Juma", "Ali", "Neema"}: both clubs = {"Juma", "Neema"}.',
            mistakes: [
              "Trying to change a tuple item.",
              "Expecting sets to keep order.",
              "Using {} for an empty set (it makes a dict; use set()).",
            ],
            practice: [
              "Return min and max from a function as a tuple.",
              "Remove duplicate phone numbers with a set.",
              "Find students only in one club.",
            ],
          }),
        ],
        [
          Q(
            "Which removes duplicates automatically?",
            ["set", "list", "tuple", "str"],
            0,
            "Sets hold unique items.",
          ),
          Q(
            "An empty set is created with…",
            ["set()", "{}", "[]", "()"],
            0,
            "{} is an empty dict.",
          ),
          Q(
            "a & b with sets gives…",
            ["Items in both", "Items in either", "Items only in a", "Nothing"],
            0,
            "Intersection.",
          ),
        ],
        codeLab(
          "Print the names in both clubs, sorted alphabetically, one per line.",
          'robotics = {"Asha", "Juma", "Neema"}\ncoding = {"Juma", "Ali", "Neema"}\n',
          [
            { type: "outputLines", equals: ["Juma", "Neema"], label: "Prints Juma and Neema" },
            { type: "codeHas", words: ["&", "sorted"], label: "Uses & and sorted()" },
          ],
          "for name in sorted(robotics & coding): print(name)",
          'robotics = {"Asha", "Juma", "Neema"}\ncoding = {"Juma", "Ali", "Neema"}\nfor name in sorted(robotics & coding):\n    print(name)',
        ),
      ),
      lesson(
        "py-errors",
        "Errors and try/except",
        9,
        "Programs meet unexpected input and situations. try/except catches errors so your program can respond instead of crashing.",
        [
          TABLE(
            ["Error", "Typical cause"],
            ["SyntaxError", "Missing colon, bracket or quote"],
            ["NameError", "Variable not defined or misspelled"],
            ["TypeError", 'Wrong types ("5" + 5)'],
            ["ValueError", 'int("abc")'],
            ["IndexError", "List index out of range"],
            ["KeyError", "Missing dictionary key"],
            ["ZeroDivisionError", "Dividing by zero"],
          ),
          CODE(
            'try:\n    qty = int("abc")\nexcept ValueError:\n    print("Please enter a number")',
            "Catch a specific error",
          ),
          ...deep({
            about: [
              "Read error messages from the bottom: the last line names the error type and explains it; the lines above show where it happened (traceback).",
              "Catch specific errors (except ValueError) rather than everything (except:). Catching everything hides real bugs.",
              "else runs if no error occurred; finally runs always (useful for closing files or connections).",
            ],
            steps: [
              "Run code that fails and read the message.",
              "Wrap risky code in try.",
              "Catch the specific error.",
              "Show a helpful message or default.",
              "Re-test with good and bad input.",
            ],
            example:
              'A program dividing total sales by number of days crashes when days = 0. try/except ZeroDivisionError prints "No sales days yet" instead of crashing.',
            mistakes: [
              "Bare except: hiding bugs.",
              "Ignoring the traceback.",
              "Putting too much code inside try.",
            ],
            practice: [
              "Make each error in the table happen once.",
              "Handle ValueError for number input.",
              "Handle ZeroDivisionError safely.",
            ],
          }),
        ],
        [
          Q(
            'int("abc") raises…',
            ["ValueError", "TypeError", "KeyError", "SyntaxError"],
            0,
            "Invalid literal for int.",
          ),
          Q(
            "Why catch specific exceptions?",
            [
              "So real bugs aren't hidden",
              "It's faster to type",
              "Python requires it",
              "No reason",
            ],
            0,
            "Precision.",
          ),
          Q(
            "finally runs…",
            ["Always", "Only on error", "Never", "Only without error"],
            0,
            "Cleanup.",
          ),
        ],
        codeLab(
          "Convert each value in data to int and print it. For values that fail, print exactly: skip abc (using the bad value). Expected output lines: 5, skip abc, 12",
          'data = ["5", "abc", "12"]\n',
          [
            {
              type: "outputLines",
              equals: ["5", "skip abc", "12"],
              label: "Prints 5, skip abc, 12",
            },
            {
              type: "codeHas",
              words: ["try", "except ValueError"],
              label: "Uses try/except ValueError",
            },
          ],
          'Loop, try int(v), except ValueError: print(f"skip {v}")',
          'data = ["5", "abc", "12"]\nfor v in data:\n    try:\n        print(int(v))\n    except ValueError:\n        print(f"skip {v}")',
        ),
      ),
      lesson(
        "py-modules",
        "Modules and the standard library",
        9,
        "Modules are files of ready-made code. Python's standard library includes math, random, datetime, statistics, json, csv and more.",
        [
          TABLE(
            ["Module", "Example use"],
            ["math", "math.sqrt(16), math.pi"],
            ["random", "random.choice(list), random.randint(1, 6)"],
            ["datetime", "date.today(), timedelta(days=30)"],
            ["statistics", "statistics.mean(), median()"],
            ["json", "Read/write JSON data"],
            ["csv", "Read/write spreadsheets as CSV"],
          ),
          ...deep({
            about: [
              "import math makes everything available as math.x; from math import sqrt imports just one name. Avoid from module import * because it hides where names come from.",
              "Third-party packages install with pip (e.g. pip install requests pandas). On Ubuntu, use a virtual environment (python3 -m venv venv) to keep project packages separate.",
              "The standard library saves time: date calculations, statistics, random choices and file formats are already solved and tested.",
            ],
            steps: [
              "Import math and use sqrt and pi.",
              "Use statistics.mean and median on marks.",
              "Use datetime to add 30 days to a date.",
              "Use random to pick a winner.",
              "Look up a module in the Python docs.",
            ],
            example:
              "A loan due date: from datetime import date, timedelta; due = date(2026, 12, 11) + timedelta(days=30) gives 2027-01-10.",
            mistakes: [
              "Naming your file math.py (it hides the real module).",
              "Forgetting to import.",
              "Installing packages globally without a virtual environment.",
            ],
            practice: [
              "Calculate the area of a circle with radius 7.",
              "Find mean and median of 7 marks.",
              "Calculate days until 31 December.",
            ],
          }),
        ],
        [
          Q(
            "Which module gives mean and median?",
            ["statistics", "random", "json", "os"],
            0,
            "statistics.mean().",
          ),
          Q(
            "from datetime import date imports…",
            ["Only date from datetime", "All of Python", "Nothing", "The math module"],
            0,
            "Selective import.",
          ),
          Q(
            "Naming your file random.py can…",
            ["Hide the real random module", "Speed up Python", "Nothing", "Fix errors"],
            0,
            "Name clash.",
          ),
        ],
        codeLab(
          "Using statistics, print the mean and median of marks on two lines exactly: Mean: 66 and Median: 68",
          "marks = [45, 80, 65, 72, 68]\n",
          [
            {
              type: "outputLines",
              equals: ["Mean: 66", "Median: 68"],
              label: "Prints mean 66 and median 68",
            },
            { type: "codeHas", words: ["import statistics"], label: "Imports statistics" },
          ],
          "import statistics; statistics.mean(marks); statistics.median(marks)",
          'import statistics\nmarks = [45, 80, 65, 72, 68]\nprint(f"Mean: {statistics.mean(marks):g}")\nprint(f"Median: {statistics.median(marks)}")',
        ),
      ),
      lesson(
        "py-files",
        "Reading and writing files",
        9,
        "Programs save data in files so it survives after they stop: logs, reports, CSV exports and settings.",
        [
          CODE(
            'with open("notes.txt", "w") as f:\n    f.write("Line 1\\n")\n\nwith open("notes.txt") as f:\n    for line in f:\n        print(line.strip())',
            "with closes the file automatically",
          ),
          ...deep({
            about: [
              'Modes: "r" read (default), "w" write (overwrites!), "a" append, "x" create new. Use encoding="utf-8" for text with Swahili or special characters.',
              "with open(...) as f: closes the file automatically, even if an error occurs. Always prefer it to manual open/close.",
              "The csv module reads and writes spreadsheet data: csv.writer(f).writerow([...]) and csv.DictReader(f) for rows as dictionaries. In the browser editor, files live in a temporary in-memory folder.",
            ],
            steps: [
              "Write 3 lines to a text file.",
              "Read them back and print.",
              "Append a new line.",
              "Write a CSV with a header row.",
              "Read the CSV and total a column.",
            ],
            example:
              'A sensor logger appends "2026-12-11 08:00, 27.4" every reading. Later, another script reads the file and calculates the daily average temperature.',
            mistakes: [
              'Using "w" and accidentally erasing data.',
              "Forgetting newline characters.",
              "Not using with (file left open).",
            ],
            practice: [
              "Save a shopping list to a file.",
              "Count lines in a file.",
              "Write and read a CSV of 3 products.",
            ],
          }),
        ],
        [
          Q(
            'Mode "a" means…',
            ["Append to the end", "Delete the file", "Read only", "Create a folder"],
            0,
            "Adds without erasing.",
          ),
          Q(
            "Why use with open(...)?",
            [
              "Closes the file automatically",
              "Makes files bigger",
              "Required for printing",
              "Encrypts files",
            ],
            0,
            "Safe handling.",
          ),
          Q(
            "Which module helps with spreadsheet files?",
            ["csv", "math", "random", "turtle"],
            0,
            "Comma-separated values.",
          ),
        ],
        codeLab(
          "Write the three products to products.csv (name,price), read the file back with csv, and print the total price exactly: Total: 63200",
          'import csv\nrows = [("arduino", 35000), ("esp32", 28000), ("led", 200)]\n',
          [
            { type: "outputLines", equals: ["Total: 63200"], label: "Prints Total: 63200" },
            { type: "codeHas", words: ["open(", "csv."], label: "Uses open() and the csv module" },
          ],
          "Write with csv.writer, read with csv.reader and sum int(row[1]).",
          'import csv\nrows = [("arduino", 35000), ("esp32", 28000), ("led", 200)]\nwith open("products.csv", "w", newline="") as f:\n    csv.writer(f).writerows(rows)\ntotal = 0\nwith open("products.csv") as f:\n    for name, price in csv.reader(f):\n        total += int(price)\nprint(f"Total: {total}")',
        ),
      ),
      lesson(
        "py-comprehensions",
        "Comprehensions and useful built-ins",
        8,
        "Comprehensions build lists and dictionaries in one readable line. Built-ins like zip, enumerate, sorted and any/all make code concise.",
        [
          TABLE(
            ["Tool", "Example"],
            ["List comprehension", "[p * 1.18 for p in prices]"],
            ["With condition", "[n for n in nums if n % 2 == 0]"],
            ["Dict comprehension", "{name: len(name) for name in names}"],
            ["zip", "for n, m in zip(names, marks)"],
            ["enumerate", "for i, x in enumerate(items, start=1)"],
            ["sorted with key", "sorted(items, key=lambda x: x[1])"],
          ),
          ...deep({
            about: [
              'Comprehensions replace the "empty list + loop + append" pattern. Keep them simple; if one becomes hard to read, use a normal loop.',
              "zip pairs items from several lists; it stops at the shortest. enumerate gives positions with items, avoiding manual counters.",
              "sorted(..., key=...) sorts by any property, e.g. products by price, students by mark; reverse=True for descending.",
            ],
            steps: [
              "Rewrite a loop as a list comprehension.",
              "Filter with a condition.",
              "Pair names and marks with zip.",
              "Number items with enumerate.",
              "Sort records by a field with key.",
            ],
            example:
              "Top students: sorted(zip(names, marks), key=lambda x: x[1], reverse=True)[:3] gives the 3 highest marks with names.",
            mistakes: [
              "Over-complicated nested comprehensions.",
              "Forgetting zip stops at the shortest list.",
              "Sorting tuples without key when you want a specific field.",
            ],
            practice: [
              "Square numbers 1–10 with a comprehension.",
              "Pair products and prices with zip.",
              "Sort students by mark descending.",
            ],
          }),
        ],
        [
          Q(
            "[n for n in range(6) if n % 2 == 0] gives…",
            ["[0, 2, 4]", "[1, 3, 5]", "[0, 1, 2]", "[2, 4, 6]"],
            0,
            "Even numbers below 6.",
          ),
          Q(
            "zip(a, b) …",
            ["Pairs items from a and b", "Compresses files", "Sorts lists", "Deletes items"],
            0,
            "Parallel iteration.",
          ),
          Q(
            "enumerate(items, start=1) gives…",
            ["(position, item) pairs from 1", "Only positions", "Only items", "A dictionary"],
            0,
            "Numbering.",
          ),
        ],
        codeLab(
          "Print the top 2 students by mark, highest first, formatted exactly: 1. Neema 88 then 2. Ali 79",
          'names = ["Asha", "Ali", "Neema", "Juma"]\nmarks = [72, 79, 88, 60]\n',
          [
            {
              type: "outputLines",
              equals: ["1. Neema 88", "2. Ali 79"],
              label: "Prints the top 2 in order",
            },
            { type: "codeHas", words: ["zip", "sorted"], label: "Uses zip and sorted" },
          ],
          "top = sorted(zip(names, marks), key=lambda x: x[1], reverse=True)[:2]; then enumerate.",
          'names = ["Asha", "Ali", "Neema", "Juma"]\nmarks = [72, 79, 88, 60]\ntop = sorted(zip(names, marks), key=lambda x: x[1], reverse=True)[:2]\nfor i, (n, m) in enumerate(top, start=1):\n    print(f"{i}. {n} {m}")',
        ),
      ),
      lesson(
        "py-oop",
        "Classes and objects (intro to OOP)",
        10,
        "A class is a blueprint for objects that combine data (attributes) and behaviour (methods). OOP helps organise bigger programs.",
        [
          CODE(
            'class Product:\n    def __init__(self, name, price, stock=0):\n        self.name = name\n        self.price = price\n        self.stock = stock\n\n    def sell(self, qty):\n        self.stock -= qty\n        return qty * self.price\n\np = Product("ESP32", 28000, 10)\nprint(p.sell(2), p.stock)   # 56000 8',
            "Attributes and methods",
          ),
          ...deep({
            about: [
              "__init__ runs when you create an object and sets its starting attributes. self refers to the specific object, so each product keeps its own name, price and stock.",
              "Methods are functions inside a class. They can read and change the object's data, keeping related logic together (a Product knows how to sell itself).",
              "OOP concepts you'll meet later: inheritance (a Sensor class with TemperatureSensor subclass), encapsulation and polymorphism. For small scripts, functions are often enough; use classes when you model many similar things.",
            ],
            steps: [
              "Define a class with __init__.",
              "Add attributes.",
              "Add a method that uses self.",
              "Create two objects.",
              "Call methods and print attributes.",
            ],
            example:
              "A BankAccount class with deposit() and withdraw() methods prevents overdrafts by checking the balance inside withdraw(). Every account object keeps its own balance.",
            mistakes: [
              "Forgetting self in method definitions.",
              "Using class attributes when you need instance attributes.",
              "Making classes for everything.",
            ],
            practice: [
              "Create a Student class with a method average().",
              "Create a BankAccount with deposit/withdraw.",
              "Make a list of Product objects and total stock value.",
            ],
          }),
        ],
        [
          Q(
            "__init__ is…",
            ["The method that sets up a new object", "A loop", "A module", "An error"],
            0,
            "Constructor.",
          ),
          Q(
            "self refers to…",
            ["The current object", "The class name", "Python itself", "The file"],
            0,
            "Each instance.",
          ),
          Q(
            "A method is…",
            ["A function defined inside a class", "A variable", "A file", "A list"],
            0,
            "Behaviour.",
          ),
        ],
        codeLab(
          "Complete the BankAccount class: deposit adds money; withdraw subtracts only if there is enough balance, otherwise prints Insufficient funds. Then run the given lines so the output is: 70000, Insufficient funds, 70000",
          "class BankAccount:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def deposit(self, amount):\n        pass\n\n    def withdraw(self, amount):\n        pass\n\nacc = BankAccount(50000)\nacc.deposit(40000)\nacc.withdraw(20000)\nprint(acc.balance)\nacc.withdraw(100000)\nprint(acc.balance)\n",
          [
            {
              type: "outputLines",
              equals: ["70000", "Insufficient funds", "70000"],
              label: "Prints 70000, Insufficient funds, 70000",
            },
            {
              type: "codeHas",
              words: ["self.balance +=", "self.balance -="],
              label: "Updates self.balance in both methods",
            },
          ],
          "In withdraw: if amount > self.balance: print(...) else: self.balance -= amount",
          'class BankAccount:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            print("Insufficient funds")\n        else:\n            self.balance -= amount\n\nacc = BankAccount(50000)\nacc.deposit(40000)\nacc.withdraw(20000)\nprint(acc.balance)\nacc.withdraw(100000)\nprint(acc.balance)',
        ),
      ),
    ]),
    chapter("Python in practice", "advanced", [
      lesson(
        "py-debugging",
        "Debugging and testing your code",
        9,
        "Debugging is finding and fixing mistakes. Testing checks that code does what it should, now and after changes.",
        [
          UL(
            "Read the error message and traceback.",
            "Print intermediate values (print debugging).",
            "Use a debugger (VS Code, Thonny) to step through lines.",
            "Test small pieces separately.",
            "Write assert checks for expected results.",
            "Use pytest for larger projects.",
          ),
          ...deep({
            about: [
              "Logic errors don't crash; they give wrong answers. Compare actual output with what you expected by hand for a small example; the first difference points to the bug.",
              'assert condition, "message" stops the program if the condition is false. A few asserts after a function act as quick tests: assert grade(80) == "A".',
              "Rubber-duck debugging: explaining your code line by line (even to an object) often reveals the mistake. Asking for help works better with a minimal example that shows the problem.",
            ],
            steps: [
              "Reproduce the bug with a small input.",
              "Predict the expected result.",
              "Print values at key steps.",
              "Fix one thing at a time.",
              "Add asserts to prevent the bug returning.",
            ],
            example:
              "An average function returns 13 instead of 14 for [12, 14, 16]. Printing reveals it divides by 3 using // (floor division) on a sum that should be 42 → 14; the real bug is that the list was [12, 14, 13] due to a typing error in the data.",
            mistakes: [
              "Changing many things at once.",
              "Ignoring warnings.",
              "Testing only the happy path.",
            ],
            practice: [
              "Add 3 asserts for your grade() function.",
              "Debug a broken average function.",
              "Step through a loop in Thonny's debugger.",
            ],
          }),
        ],
        [
          Q(
            "A logic error…",
            [
              "Gives wrong results without crashing",
              "Always crashes",
              "Is a syntax error",
              "Can't be fixed",
            ],
            0,
            "Needs testing to find.",
          ),
          Q(
            "assert x == 5 does what if x is 4?",
            ["Raises AssertionError", "Prints 4", "Sets x to 5", "Nothing"],
            0,
            "Checks expectations.",
          ),
          Q(
            "Best first step in debugging?",
            [
              "Reproduce with a small example",
              "Rewrite everything",
              "Delete the file",
              "Ask for the answer",
            ],
            0,
            "Isolate the problem.",
          ),
        ],
        codeLab(
          "The function should return the average of a list, but it has a bug. Fix it so the asserts pass and the program prints exactly: All tests passed",
          'def average(nums):\n    total = 0\n    for n in nums:\n        total = n\n    return total / len(nums)\n\nassert average([10, 20, 30]) == 20\nassert average([5]) == 5\nprint("All tests passed")\n',
          [
            { type: "outputLines", equals: ["All tests passed"], label: "All asserts pass" },
            { type: "codeHas", words: ["total +="], label: "Accumulates with total +=" },
          ],
          "total = n replaces the total each time. Use total += n.",
          'def average(nums):\n    total = 0\n    for n in nums:\n        total += n\n    return total / len(nums)\n\nassert average([10, 20, 30]) == 20\nassert average([5]) == 5\nprint("All tests passed")',
        ),
      ),
      lesson(
        "py-data",
        "Working with data: CSV analysis",
        10,
        "Python is widely used for data analysis. Even without extra libraries you can load CSV data, filter, group and summarise.",
        [
          UL(
            "Load CSV rows into a list of dictionaries (csv.DictReader).",
            "Convert numbers with int()/float().",
            "Filter with conditions or comprehensions.",
            "Group and total with a dictionary.",
            "Sort and print a report.",
            "Next step: pandas for big datasets.",
          ),
          ...deep({
            about: [
              "The analysis workflow is the same in Excel, Python or any tool: load → clean → filter → group → summarise → visualise → explain. Python's advantage is automation and scale.",
              'pandas (pip install pandas) loads a CSV with pd.read_csv("sales.csv") and groups with df.groupby("region")["amount"].sum(). Google Colab already has pandas installed.',
              "Always check data quality: missing values, wrong types, duplicates and typos in categories, just like in the Excel cleaning lessons.",
            ],
            steps: [
              "Load the CSV with DictReader.",
              "Convert amount to int.",
              "Group totals by region with a dictionary.",
              "Sort regions by total.",
              "Print a formatted report.",
            ],
            example:
              "From 1,200 sales rows, a 15-line script prints totals per region, the best region, and the share of each. The same script runs every month on the new file.",
            mistakes: [
              "Forgetting to convert strings to numbers.",
              "Not handling missing values.",
              "Analysing without checking data quality.",
            ],
            practice: [
              "Total sales by region.",
              "Find the best-selling product.",
              "Install pandas in Colab and repeat the analysis.",
            ],
          }),
        ],
        [
          Q(
            "csv.DictReader gives each row as…",
            ["A dictionary keyed by header names", "A string", "A tuple", "A number"],
            0,
            "Readable columns.",
          ),
          Q(
            "Grouping totals in plain Python uses…",
            ["A dictionary", "A set", "A tuple only", "print()"],
            0,
            "Key = group.",
          ),
          Q(
            "Which library is standard for big data tables?",
            ["pandas", "turtle", "random", "tkinter"],
            0,
            "DataFrames.",
          ),
        ],
        codeLab(
          "Group the sales by region and print totals sorted by total (highest first), exactly: Dar 270000, Arusha 150000, Mwanza 90000 (one per line, format: Dar 270000).",
          'import csv, io\ndata = """region,amount\nDar,120000\nArusha,150000\nDar,150000\nMwanza,90000\n"""\nrows = list(csv.DictReader(io.StringIO(data)))\n',
          [
            {
              type: "outputLines",
              equals: ["Dar 270000", "Arusha 150000", "Mwanza 90000"],
              label: "Prints the 3 sorted totals",
            },
            { type: "codeHas", words: ["int(", "sorted"], label: "Converts amounts and sorts" },
          ],
          'totals[r["region"]] = totals.get(..., 0) + int(r["amount"]); then sorted(totals.items(), key=..., reverse=True)',
          'import csv, io\ndata = """region,amount\nDar,120000\nArusha,150000\nDar,150000\nMwanza,90000\n"""\nrows = list(csv.DictReader(io.StringIO(data)))\ntotals = {}\nfor r in rows:\n    totals[r["region"]] = totals.get(r["region"], 0) + int(r["amount"])\nfor region, total in sorted(totals.items(), key=lambda x: x[1], reverse=True):\n    print(region, total)',
        ),
      ),
      lesson(
        "py-automation",
        "Automating everyday tasks",
        9,
        "Python can automate boring tasks: renaming files, generating reports, sending emails, filling templates and processing many files at once.",
        [
          TABLE(
            ["Task", "Tools"],
            ["Rename/organise files", "os, pathlib, shutil"],
            ["Fill letters/certificates", "string templates, python-docx"],
            ["Excel reports", "openpyxl, pandas"],
            ["Web data", "requests, BeautifulSoup (respect site rules)"],
            ["Scheduled jobs", "cron (Ubuntu), Task Scheduler (Windows)"],
            ["Messages/emails", "smtplib, APIs"],
          ),
          ...deep({
            about: [
              'pathlib makes file paths easy and cross-platform: Path("reports").glob("*.csv") finds all CSV files; p.rename(...) renames them.',
              "Start automation with a dry run: print what the script would do before actually renaming or deleting. Keep backups when scripts touch important files.",
              "On Ubuntu, cron runs scripts on a schedule (crontab -e). Combined with Python, it can create a daily sales report every evening automatically.",
            ],
            steps: [
              "Describe the manual task step by step.",
              "Write code for one item.",
              "Loop over all items.",
              "Add a dry-run mode that only prints.",
              "Run for real and schedule if needed.",
            ],
            example:
              "A school generates 300 personalised result letters from a CSV using a text template and Python, finishing in seconds instead of two days of copy-pasting.",
            mistakes: [
              "Running destructive scripts without a dry run.",
              "Hard-coding paths that only exist on your PC.",
              "Scraping websites against their terms.",
            ],
            practice: [
              "Generate 5 personalised messages from a list.",
              "List all .pdf files in a folder with pathlib.",
              "Schedule a script with cron on Ubuntu.",
            ],
          }),
        ],
        [
          Q(
            "Before a script renames 500 files you should…",
            [
              "Do a dry run that prints actions",
              "Run it immediately",
              "Delete backups",
              "Disable errors",
            ],
            0,
            "Safety first.",
          ),
          Q(
            "Which tool schedules scripts on Ubuntu?",
            ["cron", "Excel", "Canva", "Paint"],
            0,
            "crontab -e.",
          ),
          Q(
            "pathlib is for…",
            ["Working with file paths", "Drawing", "Sound", "Databases only"],
            0,
            "Files and folders.",
          ),
        ],
        codeLab(
          'Generate personalised reminders from the list. Print exactly 2 lines: "Habari Asha, ada yako ya TSh 50,000 inadaiwa tarehe 15." and the same for Juma with TSh 120,000.',
          'students = [("Asha", 50000), ("Juma", 120000)]\ntemplate = "Habari {name}, ada yako ya TSh {amount:,} inadaiwa tarehe 15."\n',
          [
            {
              type: "outputLines",
              equals: [
                "Habari Asha, ada yako ya TSh 50,000 inadaiwa tarehe 15.",
                "Habari Juma, ada yako ya TSh 120,000 inadaiwa tarehe 15.",
              ],
              label: "Prints both messages exactly",
            },
            {
              type: "codeHas",
              words: ["format(", "for"],
              label: "Uses a loop and template.format()",
            },
          ],
          "for name, amount in students: print(template.format(name=name, amount=amount))",
          'students = [("Asha", 50000), ("Juma", 120000)]\ntemplate = "Habari {name}, ada yako ya TSh {amount:,} inadaiwa tarehe 15."\nfor name, amount in students:\n    print(template.format(name=name, amount=amount))',
        ),
      ),
      lesson(
        "py-json-api",
        "JSON and web APIs",
        10,
        "Most apps exchange data as JSON through APIs. Python reads JSON into dictionaries and lists.",
        [
          CODE(
            'import json\ntext = \'{"device": "esp32", "temp": 27.4, "ok": true}\'\ndata = json.loads(text)\nprint(data["temp"])          # 27.4\nprint(json.dumps(data, indent=2))',
            "json.loads() and json.dumps()",
          ),
          ...deep({
            about: [
              "JSON maps naturally to Python: objects → dictionaries, arrays → lists, true/false → True/False, null → None. json.loads parses text; json.dumps creates text.",
              "APIs are web addresses that return data (weather, exchange rates, your own IoT backend). With requests: r = requests.get(url); data = r.json(). Many APIs need an API key; keep keys secret (environment variables, not in code you share).",
              "In IoT projects, an ESP32 sends JSON readings to a server; a Python script or dashboard reads them, stores them and raises alerts.",
            ],
            steps: [
              "Parse a JSON string into a dictionary.",
              "Access nested values.",
              "Loop over a JSON list of records.",
              "Convert a dictionary back to JSON.",
              "Try a public API with requests on your PC/Colab.",
            ],
            example:
              'A JSON list of sensor readings [{"t": 26.1}, {"t": 31.5}, {"t": 29.0}] is parsed, and the script prints readings above 30 °C as alerts.',
            mistakes: [
              "Using single quotes inside JSON (must be double).",
              "Committing API keys to GitHub.",
              "Assuming keys always exist (use .get()).",
            ],
            practice: [
              "Parse a JSON product list and total prices.",
              "Pretty-print JSON with indent=2.",
              "Call a free public API from Colab.",
            ],
          }),
        ],
        [
          Q(
            "json.loads() converts…",
            [
              "JSON text to Python objects",
              "Python to JSON text",
              "Files to images",
              "Numbers to text",
            ],
            0,
            "Load string.",
          ),
          Q("JSON true becomes in Python…", ["True", '"true"', "1", "None"], 0, "Boolean."),
          Q(
            "API keys should be…",
            [
              "Kept secret (env variables)",
              "Posted publicly",
              "Shared in screenshots",
              "Written in comments",
            ],
            0,
            "Security.",
          ),
        ],
        codeLab(
          "Parse the JSON readings and print each device that is above 30 degrees, exactly: ALERT dev2 31.5",
          'import json\ntext = \'[{"id": "dev1", "t": 26.1}, {"id": "dev2", "t": 31.5}, {"id": "dev3", "t": 29.0}]\'\n',
          [
            { type: "outputLines", equals: ["ALERT dev2 31.5"], label: "Prints the one alert" },
            { type: "codeHas", words: ["json.loads"], label: "Uses json.loads" },
          ],
          'for r in json.loads(text): if r["t"] > 30: print(...)',
          'import json\ntext = \'[{"id": "dev1", "t": 26.1}, {"id": "dev2", "t": 31.5}, {"id": "dev3", "t": 29.0}]\'\nfor r in json.loads(text):\n    if r["t"] > 30:\n        print("ALERT", r["id"], r["t"])',
        ),
      ),
      lesson(
        "py-project-shop",
        "Project: a shop inventory program",
        12,
        "Combine everything: dictionaries, functions, loops, conditions and formatted output to build a small inventory system.",
        [
          UL(
            "Store products in a dictionary: name → {price, stock}.",
            "Functions: sell(), restock(), stock_value(), low_stock().",
            "Validate input (enough stock?).",
            "Print a clean report.",
            "Extension: save to JSON and reload.",
          ),
          ...deep({
            about: [
              "Plan before coding: write the data structure and list the functions with their inputs and outputs. Then implement and test one function at a time.",
              "Separate logic from presentation: functions return values; a report function prints them nicely. This makes testing easy and lets you later add a web or GUI interface.",
              "This project mirrors real systems (POS, stock management). The same ideas power apps you may build with Flask/Django later.",
            ],
            steps: [
              "Design the product dictionary.",
              "Write sell() that checks stock.",
              "Write stock_value() and low_stock().",
              "Write a report.",
              "Test with sample transactions.",
            ],
            example:
              "After selling 3 ESP32s and 2 Arduinos, the report shows remaining stock, total stock value TSh 1,042,000, and flags items below 5 units.",
            mistakes: [
              "One huge block of code.",
              "Not validating stock before selling.",
              "Mixing printing inside calculation functions.",
            ],
            practice: [
              "Add a restock() function.",
              "Save inventory to JSON.",
              "Add a price update function.",
            ],
          }),
        ],
        [
          Q(
            "Why separate calculation functions from printing?",
            ["Easier testing and reuse", "Faster typing", "Python requires it", "No reason"],
            0,
            "Clean design.",
          ),
          Q(
            "sell() should first check…",
            ["That enough stock exists", "The colour", "The date only", "Nothing"],
            0,
            "Validation.",
          ),
          Q(
            "Stock value =",
            ["Sum of price × stock for all items", "Sum of prices", "Number of items", "Max price"],
            0,
            "Inventory valuation.",
          ),
        ],
        codeLab(
          "Complete sell() and stock_value(). After the given sales, the program must print exactly: Sold 3 esp32, Not enough arduino, Value: 446000",
          'inventory = {\n    "esp32": {"price": 28000, "stock": 10},\n    "arduino": {"price": 35000, "stock": 2},\n    "servo": {"price": 9000, "stock": 20},\n}\n\ndef sell(name, qty):\n    pass\n\ndef stock_value():\n    pass\n\nsell("esp32", 3)\nsell("arduino", 5)\nprint(f"Value: {stock_value()}")\n',
          [
            {
              type: "outputLines",
              equals: ["Sold 3 esp32", "Not enough arduino", "Value: 446000"],
              label: "Prints the sales results and stock value",
            },
            {
              type: "codeHas",
              words: ["def sell", "def stock_value", "return"],
              label: "Implements both functions",
            },
          ],
          "In sell: if stock < qty print Not enough…, else subtract and print Sold…; stock_value returns sum(price*stock).",
          'inventory = {\n    "esp32": {"price": 28000, "stock": 10},\n    "arduino": {"price": 35000, "stock": 2},\n    "servo": {"price": 9000, "stock": 20},\n}\n\ndef sell(name, qty):\n    item = inventory[name]\n    if item["stock"] < qty:\n        print(f"Not enough {name}")\n    else:\n        item["stock"] -= qty\n        print(f"Sold {qty} {name}")\n\ndef stock_value():\n    return sum(i["price"] * i["stock"] for i in inventory.values())\n\nsell("esp32", 3)\nsell("arduino", 5)\nprint(f"Value: {stock_value()}")',
        ),
      ),
      lesson(
        "py-iot",
        "Python for electronics: MicroPython basics",
        10,
        "MicroPython runs Python on microcontrollers like ESP32 and Raspberry Pi Pico, letting you read sensors and control LEDs with Python.",
        [
          CODE(
            "from machine import Pin\nimport time\nled = Pin(2, Pin.OUT)\nwhile True:\n    led.value(1)\n    time.sleep(0.5)\n    led.value(0)\n    time.sleep(0.5)",
            "Blink the ESP32 on-board LED (runs on the board, not in the browser)",
          ),
          ...deep({
            about: [
              "MicroPython is a lean version of Python for microcontrollers. You flash its firmware to the board, then use Thonny to write code and see output over USB.",
              "The machine module controls hardware: Pin for digital I/O, ADC for analog sensors, PWM for brightness/servos, I2C/SPI for modules. Logic (if, loops, functions) is ordinary Python, which is why the earlier lessons matter.",
              "Typical projects: temperature logger, soil-moisture watering alert, Wi-Fi sensor sending JSON to a server. The IoT courses go deeper with ESP32.",
            ],
            steps: [
              "Install Thonny on your PC.",
              "Flash MicroPython to an ESP32/Pico.",
              "Run the blink example.",
              "Read a sensor value with ADC.",
              "Add if logic to trigger an alert.",
            ],
            example:
              "A soil sensor returns ADC values; a Python function converts them to a percentage. If moisture < 30%, the board turns on a buzzer and later sends a WhatsApp alert through an API.",
            mistakes: [
              "Expecting machine to work on a PC.",
              "Wrong pin numbers.",
              "No delay in loops (100% CPU, unreadable output).",
            ],
            practice: [
              "Write a function converting ADC 0–4095 to 0–100%.",
              "Simulate threshold alerts in the browser editor.",
              "Blink an LED on a real board.",
            ],
          }),
        ],
        [
          Q(
            "MicroPython runs on…",
            ["Microcontrollers like ESP32 and Pico", "Only Windows", "Only phones", "Only servers"],
            0,
            "Embedded Python.",
          ),
          Q(
            "Which module controls pins in MicroPython?",
            ["machine", "math", "csv", "random"],
            0,
            "machine.Pin.",
          ),
          Q(
            "A good beginner IDE for MicroPython?",
            ["Thonny", "Photoshop", "Excel", "CapCut"],
            0,
            "Simple and supports boards.",
          ),
        ],
        codeLab(
          "Simulate a soil sensor. Write moisture_percent(adc) that converts 0–4095 to 0–100 (rounded to a whole number), then for readings [4095, 1200, 3000] print: 100 OK, 29 WATER NOW, 73 OK (water if below 30).",
          "readings = [4095, 1200, 3000]\n",
          [
            {
              type: "outputLines",
              equals: ["100 OK", "29 WATER NOW", "73 OK"],
              label: "Prints the three statuses",
            },
            {
              type: "codeHas",
              words: ["def moisture_percent", "round("],
              label: "Defines the conversion function with round()",
            },
          ],
          "percent = round(adc / 4095 * 100)",
          'def moisture_percent(adc):\n    return round(adc / 4095 * 100)\n\nreadings = [4095, 1200, 3000]\nfor r in readings:\n    p = moisture_percent(r)\n    print(p, "WATER NOW" if p < 30 else "OK")',
        ),
      ),
      lesson(
        "py-next",
        "Next steps: tools, projects and careers",
        8,
        "You now know Python fundamentals. Grow by building projects, using professional tools and choosing a direction.",
        [
          TABLE(
            ["Direction", "Learn next"],
            ["Web development", "Flask/Django, HTML, databases"],
            ["Data analysis", "pandas, matplotlib, SQL, Jupyter"],
            ["AI/ML", "NumPy, scikit-learn, then deep learning"],
            ["Automation", "openpyxl, APIs, scheduling"],
            ["IoT/embedded", "MicroPython, ESP32, MQTT"],
            ["Testing/DevOps", "pytest, Git, Linux, Docker"],
          ),
          ...deep({
            about: [
              "Professional tools: VS Code with Python extension, virtual environments, Git and GitHub for version control, and reading official documentation. These skills matter as much as syntax.",
              "Projects beat certificates for jobs and freelancing: a GitHub profile with 3–5 complete, documented projects (README, screenshots) shows real ability.",
              "Practise regularly: small daily exercises (Exercism, HackerRank), solving problems from your own life, and contributing to community projects.",
            ],
            steps: [
              "Install VS Code and Python on your PC.",
              "Create a GitHub account and learn basic Git.",
              "Pick one direction.",
              "Build one project per month.",
              "Write a README for each project.",
            ],
            example:
              "A student builds a sales report script, a Flask to-do app and an ESP32 temperature logger, each on GitHub with screenshots. She uses them to win a paid internship.",
            mistakes: [
              "Only watching tutorials without building.",
              "No version control.",
              "Jumping between directions every week.",
            ],
            practice: [
              "Create a GitHub repo for one lesson project.",
              "Choose your next direction and a first project.",
              "Solve one exercise per day for a week.",
            ],
          }),
        ],
        [
          Q(
            "What best shows employers your skill?",
            [
              "Complete projects on GitHub with READMEs",
              "Many unfinished tutorials",
              "Only certificates",
              "Screenshots of code",
            ],
            0,
            "Proof of work.",
          ),
          Q(
            "Which library is used for data tables?",
            ["pandas", "Flask", "turtle", "pytest"],
            0,
            "Data analysis.",
          ),
          Q(
            "Git is for…",
            ["Version control", "Image editing", "Spreadsheets", "Video calls"],
            0,
            "Track code changes.",
          ),
        ],
        orderLab(
          "Order a good workflow for a new Python project.",
          [
            "Define the problem and features",
            "Create a project folder and virtual environment",
            "Initialise a Git repository",
            "Write and test code in small steps",
            "Write a README with how to run it",
            "Push to GitHub and share",
          ],
          "Plan → set up → version → build → document → share.",
        ),
      ),
      lesson(
        "py-capstone",
        "Capstone: student results analyser",
        12,
        "Build a complete program: read results, compute averages and grades, rank students and print a class report.",
        [
          UL(
            "Input: CSV text with name and marks for 3 subjects.",
            "Compute each student's average.",
            "Assign a grade with a function.",
            "Rank students by average.",
            "Print a formatted report with class average.",
          ),
          ...deep({
            about: [
              "A capstone tests whether you can combine skills without step-by-step guidance. Break the problem into small functions and test each one.",
              'Formatting matters for users: align columns with f-strings (f"{name:<8}{avg:>6.1f}"), use clear headings, and round sensibly.',
              "Extend it later: save the report to a file, read real CSV files, plot averages with matplotlib, or turn it into a small web app.",
            ],
            steps: [
              "Parse the CSV into records.",
              "Write average() and grade() functions.",
              "Build a list of (name, avg, grade).",
              "Sort by average descending.",
              "Print the report and class average.",
            ],
            example:
              "For a class of 40, the script prints a ranked table and the class average in under a second. Teachers reuse it every term with a new CSV.",
            mistakes: [
              "Not converting marks to numbers.",
              "Forgetting ties or empty data.",
              "Unformatted, hard-to-read output.",
            ],
            practice: [
              "Add the best subject per student.",
              "Save the report to results.txt.",
              "Count how many students got each grade.",
            ],
          }),
        ],
        [
          Q(
            'f"{avg:.1f}" formats a number to…',
            ["1 decimal place", "1 digit", "A percentage", "An integer"],
            0,
            "Precision formatting.",
          ),
          Q(
            "Best way to structure a capstone?",
            [
              "Small functions tested separately",
              "One giant block",
              "Copy-paste repeatedly",
              "No planning",
            ],
            0,
            "Modular code.",
          ),
          Q(
            "To rank students by average you use…",
            ["sorted(..., key=..., reverse=True)", "set()", "len()", "input()"],
            0,
            "Sorting with a key.",
          ),
        ],
        codeLab(
          "Compute each student's average (3 subjects), rank highest first, and print exactly: 1. Neema 84.0 A / 2. Asha 70.0 B / 3. Juma 55.0 C (one per line), then Class average: 69.7",
          'import csv, io\ndata = """name,math,english,science\nAsha,72,68,70\nJuma,50,60,55\nNeema,88,80,84\n"""\n\ndef grade(avg):\n    if avg >= 80:\n        return "A"\n    if avg >= 65:\n        return "B"\n    if avg >= 50:\n        return "C"\n    return "F"\n',
          [
            {
              type: "outputLines",
              equals: [
                "1. Neema 84.0 A",
                "2. Asha 70.0 B",
                "3. Juma 55.0 C",
                "Class average: 69.7",
              ],
              label: "Prints the ranked report and class average",
            },
            { type: "codeHas", words: ["sort", "grade("], label: "Sorts and uses grade()" },
          ],
          "avg = (int(m)+int(e)+int(s))/3; results.append((name, avg)); sort; print with :.1f.",
          'import csv, io\ndata = """name,math,english,science\nAsha,72,68,70\nJuma,50,60,55\nNeema,88,80,84\n"""\n\ndef grade(avg):\n    if avg >= 80:\n        return "A"\n    if avg >= 65:\n        return "B"\n    if avg >= 50:\n        return "C"\n    return "F"\n\nresults = []\nfor r in csv.DictReader(io.StringIO(data)):\n    avg = (int(r["math"]) + int(r["english"]) + int(r["science"])) / 3\n    results.append((r["name"], avg))\nresults.sort(key=lambda x: x[1], reverse=True)\nfor i, (name, avg) in enumerate(results, start=1):\n    print(f"{i}. {name} {avg:.1f} {grade(avg)}")\nclass_avg = sum(a for _, a in results) / len(results)\nprint(f"Class average: {class_avg:.1f}")',
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "What does print(10 // 3, 10 % 3) output?",
      ["3 1", "3.33 1", "3 0", "1 3"],
      0,
      "Floor division and remainder.",
    ),
    Q(
      'age = input("Age: "); age + 1 fails because…',
      ["input() returns a string", "age is too big", "input needs brackets", "Python can't add"],
      0,
      "Convert with int().",
    ),
    Q(
      "Which loop prints 1 to 5?",
      [
        "for i in range(1, 6): print(i)",
        "for i in range(5): print(i)",
        "for i in range(1, 5): print(i)",
        "while i < 5: print(i)",
      ],
      0,
      "Stop is excluded.",
    ),
    Q(
      'prices = {"led": 200}. prices["servo"] raises…',
      ["KeyError", "IndexError", "ValueError", "Nothing"],
      0,
      "Missing key.",
    ),
    Q(
      "A function prints a total but another part of the program needs the value. Fix?",
      [
        "Use return instead of print",
        "Add more prints",
        "Use a global variable always",
        "Delete the function",
      ],
      0,
      "Return values for reuse.",
    ),
    Q(
      "Best way to remove duplicate phone numbers from a list?",
      ["Convert to a set", "Sort it", "Use len()", "Use print()"],
      0,
      "Sets keep unique values.",
    ),
    Q(
      "Which mode appends to a file without deleting it?",
      ['"a"', '"w"', '"r"', '"x"'],
      0,
      "Append.",
    ),
    Q(
      "A loop never ends. Most likely cause?",
      [
        "The condition variable is never updated",
        "Using print",
        "Using range",
        "Indentation of comments",
      ],
      0,
      "Infinite loop.",
    ),
    Q(
      'json.loads(\'{"ok": true}\')["ok"] gives…',
      ["True", '"true"', "1", "None"],
      0,
      "JSON true → Python True.",
    ),
    Q(
      "You want students sorted by mark, highest first.",
      ["sorted(data, key=lambda s: s[1], reverse=True)", "data.sort()", "set(data)", "max(data)"],
      0,
      "Sort with a key.",
    ),
    Q(
      "A script will rename 500 files. Safest first step?",
      [
        "Dry run that prints the planned changes",
        "Run immediately",
        "Delete the originals",
        "Disable errors",
      ],
      0,
      "Avoid mistakes.",
    ),
    Q(
      "Which code runs on an ESP32 with MicroPython to control a pin?",
      ["from machine import Pin", "import pandas", "import tkinter", "from flask import Flask"],
      0,
      "machine module.",
    ),
  ],
};
