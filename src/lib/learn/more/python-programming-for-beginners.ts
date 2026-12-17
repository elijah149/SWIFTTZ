import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "py-intro": M(
    "Python is an interpreted language: the Python interpreter reads your code line by line and executes it, so you see results immediately without a separate compile step. Code is organised by indentation rather than braces, which forces readable structure. Programs can run from a file (python3 app.py), interactively in the REPL (the >>> prompt) or in notebooks such as Jupyter and Google Colab.",
    "Python powers data analysis at banks and telecoms, automation scripts in IT departments, web backends (Django, Flask, FastAPI), AI and machine learning, and even microcontrollers through MicroPython. Many Tanzanian startups use it for mobile money integrations and dashboards.",
    [
      ["Interpreter", "Program that runs Python code directly"],
      ["REPL", "Read-Eval-Print Loop: interactive Python prompt"],
      ["Script", "A .py file containing a Python program"],
    ],
    "Install Python 3 from python.org or with sudo apt install python3 on Ubuntu, and use a code editor such as VS Code with the Python extension.",
  ),
  "py-variables": M(
    "A variable is a name that refers to a value stored in memory. Python is dynamically typed: the type belongs to the value, not the name, so the same name can later refer to a different type. Core types are int, float, str and bool, plus None for 'no value'. Use type() to check a value's type and choose descriptive snake_case names such as total_price instead of tp.",
    "In a shop app, item_name = 'Sugar', price = 3500, quantity = 2 and in_stock = True hold the data needed to calculate a bill and decide whether the sale is allowed.",
    [
      ["Dynamic typing", "Types are checked while the program runs"],
      ["snake_case", "Naming style using lowercase words joined by underscores"],
      ["None", "Special value meaning 'nothing' or 'unknown'"],
    ],
    "Names are case-sensitive: Price and price are different variables. Pick a style and stay consistent.",
  ),
  "py-math": M(
    "Python supports + − * / for arithmetic, // for floor division, % for remainder and ** for powers. / always returns a float, while // returns a whole number result (floored). Operator precedence follows mathematics: brackets, powers, multiplication/division, then addition/subtraction. Floats can show tiny rounding errors, such as 0.1 + 0.2 giving 0.30000000000000004, so use round() for display.",
    "A loan calculator uses ** to compute compound interest: amount = principal * (1 + rate) ** years. The % operator helps split TSh 10,000 into notes and coins, or check whether a number is even.",
    [
      ["Floor division (//)", "Division rounded down to a whole number"],
      ["Modulo (%)", "Remainder after division"],
      ["Precedence", "Order in which operators are evaluated"],
    ],
    "For money calculations that must be exact, store amounts in the smallest unit (e.g. shillings as integers) or use the decimal module.",
  ),
  "py-strings": M(
    "Strings are immutable sequences of characters. You can index (s[0]), slice (s[1:4]), concatenate (+), repeat (*) and use methods such as upper(), lower(), strip(), replace(), split() and join(). f-strings (f'Total: {total:,} TSh') are the clearest way to insert values and format numbers. len() returns the number of characters.",
    "Cleaning customer data often uses strings: phone.strip().replace(' ', '') removes spaces, name.title() fixes capitalisation, and ', '.join(items) builds a readable list for a receipt.",
    [
      ["Immutable", "Cannot be changed in place; methods return new strings"],
      ["Slice", "Part of a sequence, e.g. s[2:5]"],
      ["f-string", "String with embedded expressions in {}"],
    ],
    "Use {value:,} for thousands separators and {value:.2f} for two decimal places inside f-strings.",
  ),
  "py-input": M(
    "input() always returns a string, so numbers must be converted with int() or float() before calculations. Invalid input causes a ValueError, which can be handled with try/except. Good programs give clear prompts, validate input and repeat the question until valid data is entered.",
    "A fuel calculator asks 'Litres?' and converts the answer with float(). Without conversion, '5' * 3 would produce '555' instead of 15, a classic beginner bug.",
    [
      ["Type conversion", "Changing a value's type, e.g. int('42')"],
      ["ValueError", "Error raised when conversion is impossible"],
      ["Validation", "Checking input is acceptable before using it"],
    ],
    "Strip whitespace with input().strip() before converting; users often add spaces accidentally.",
  ),
  "py-if": M(
    "if, elif and else choose which block runs based on conditions. Conditions use comparison operators (==, !=, <, >, <=, >=) and logical operators (and, or, not). Python checks elif branches in order and runs only the first true one, so order matters. Values like 0, '' and empty lists are 'falsy'; most others are 'truthy'.",
    "A grading program assigns A, B, C, D or F by checking the highest band first: if score >= 75, elif score >= 65, and so on. Reversing the order would give everyone the lowest grade that matches.",
    [
      ["Condition", "An expression that is True or False"],
      ["elif", "'Else if': another condition checked only if earlier ones failed"],
      ["Truthy/falsy", "How non-boolean values behave in conditions"],
    ],
    "Use == to compare and = to assign. Confusing them is a common error.",
  ),
  "py-while": M(
    "A while loop repeats as long as its condition is True. It suits situations where you do not know in advance how many repetitions are needed, such as asking for input until it is valid. Always ensure something inside the loop changes the condition; otherwise you create an infinite loop. break exits immediately and continue skips to the next iteration.",
    "A savings simulator adds monthly deposits and interest until the balance reaches a target, counting the months required. The number of months is unknown at the start, so while fits naturally.",
    [
      ["Infinite loop", "A loop whose condition never becomes False"],
      ["break", "Exits the loop immediately"],
      ["continue", "Skips the rest of this iteration"],
    ],
    "If a program seems frozen, press Ctrl + C to stop it and check whether your loop variable changes.",
  ),
  "py-for": M(
    "A for loop iterates over any sequence: a list, a string, a range or the lines of a file. range(start, stop, step) produces numbers up to but not including stop. enumerate() gives index and value together, and zip() pairs items from several lists. for loops are preferred when you know what to iterate over.",
    "A teacher loops over student marks with for name, mark in zip(names, marks) to print a report line for each student, adding up totals for the class average.",
    [
      ["Iteration", "One pass through a loop"],
      ["range()", "Generates a sequence of numbers"],
      ["enumerate()", "Returns (index, item) pairs while looping"],
    ],
    "Avoid changing a list while looping over it. Loop over a copy (for x in items[:]) or build a new list.",
  ),
  "py-lists": M(
    "Lists are ordered, mutable collections that can hold any types. Key operations: append(), insert(), remove(), pop(), sort(), sorted(), len(), indexing and slicing. Lists are references: b = a makes both names point to the same list, so changes through one appear in the other. Use a.copy() or list(a) to make an independent copy.",
    "An inventory program stores items in a list, sorts them by name for display, and uses max() and min() to find the most and least expensive products.",
    [
      ["Mutable", "Can be changed after creation"],
      ["Index", "Position of an item, starting at 0"],
      ["Reference", "A name pointing to an object in memory"],
    ],
    "Negative indexes count from the end: items[-1] is the last item.",
  ),
  "py-functions": M(
    "Functions package reusable logic. def defines a function with parameters; return sends a value back. Default parameter values make arguments optional, and keyword arguments improve clarity. Variables created inside a function are local and disappear when it finishes. Small functions with one clear job are easier to test and reuse.",
    "A billing system defines calc_vat(amount, rate=0.18) and calc_total(items). The same functions are reused by the shop counter, the online order system and monthly reports.",
    [
      ["Parameter", "Variable listed in the function definition"],
      ["Return value", "Result a function sends back"],
      ["Scope", "Where a variable can be accessed"],
    ],
    "Write a short docstring under def explaining what the function does. Future you will thank you.",
  ),
  "py-dicts": M(
    "Dictionaries store key–value pairs for fast lookup by key. Keys must be immutable (strings, numbers, tuples). Use d[key] to read (KeyError if missing) or d.get(key, default) to read safely. Loop with for k, v in d.items(). Dictionaries are ideal for records, counts and mappings, and they keep insertion order in modern Python.",
    "A shop uses prices = {'sugar': 3500, 'rice': 3000} to look up prices instantly, and a counts dictionary to tally how many of each item were sold during the day.",
    [
      ["Key", "Unique identifier used to look up a value"],
      ["get()", "Safe lookup returning a default if the key is missing"],
      ["items()", "Returns key-value pairs for looping"],
    ],
    "Use dict.get(key, 0) + 1 to count occurrences without checking whether the key exists first.",
  ),
  "py-tuples-sets": M(
    "Tuples are ordered and immutable, good for fixed groups like coordinates (x, y) or RGB colours, and can be dictionary keys. Sets are unordered collections of unique items with fast membership tests and set operations: union (|), intersection (&) and difference (−). Converting a list to a set removes duplicates.",
    "A school compares two club lists with sets: students in both clubs = football & debate; students in either = football | debate. Duplicates disappear automatically.",
    [
      ["Tuple", "Immutable ordered sequence"],
      ["Set", "Unordered collection of unique items"],
      ["Membership test", "Checking 'x in collection'"],
    ],
    "Checking membership in a set is much faster than in a large list, which matters with thousands of items.",
  ),
  "py-errors": M(
    "Errors at runtime are exceptions such as ValueError, TypeError, ZeroDivisionError, KeyError and FileNotFoundError. try/except catches them so the program can respond instead of crashing; else runs if no error occurred and finally always runs (useful for cleanup). Catch specific exceptions rather than a bare except, so real bugs are not hidden. raise lets you signal your own errors.",
    "A payment script catches ValueError when converting an amount, shows a friendly message and asks again, instead of crashing in front of the cashier.",
    [
      ["Exception", "An error raised while the program runs"],
      ["Traceback", "Report showing where an error happened"],
      ["raise", "Statement that triggers an exception"],
    ],
    "Read tracebacks from the bottom: the last line names the error, and the line above shows where it happened.",
  ),
  "py-modules": M(
    "A module is a Python file you can import. The standard library includes math, random, datetime, statistics, csv, json, os, pathlib and many more. Use import module or from module import name. Third-party packages are installed with pip (pip install requests) and are best kept in a virtual environment (python3 -m venv .venv) per project.",
    "A report script imports datetime to stamp the date, statistics to compute averages and csv to read sales data, with no external installation needed.",
    [
      ["Standard library", "Modules included with Python"],
      ["pip", "Tool to install third-party packages"],
      ["Virtual environment", "Isolated package set for a project"],
    ],
    "Do not name your files after standard modules (e.g. random.py). Python may import your file instead of the real module.",
  ),
  "py-files": M(
    "open() reads or writes files; using with open(...) as f closes the file automatically. Modes include 'r' (read), 'w' (write, replaces content), 'a' (append) and 'b' for binary. Specify encoding='utf-8' for text. pathlib.Path makes file paths portable across Windows and Linux. Always handle FileNotFoundError when a file might be missing.",
    "A logging script appends a line with the date and temperature reading to readings.txt every hour, building a history that can later be analysed in Excel.",
    [
      ["with statement", "Ensures resources like files are closed"],
      ["Mode", "How a file is opened: r, w, a"],
      ["Encoding", "How characters are stored as bytes, e.g. UTF-8"],
    ],
    "Mode 'w' erases a file's content immediately. Use 'a' when you want to add to it.",
  ),
  "py-comprehensions": M(
    "Comprehensions build collections in one readable line: [x * 2 for x in nums if x > 0] for lists, {k: v for ...} for dictionaries and {x for ...} for sets. Built-ins such as sum(), min(), max(), sorted(), any(), all(), map() and filter() replace many manual loops. Use key= functions with sorted() and max() to sort or compare by a field.",
    "From a list of sales dictionaries, totals = [s['qty'] * s['price'] for s in sales] gives line totals, and max(sales, key=lambda s: s['qty']) finds the best-selling line.",
    [
      ["Comprehension", "Compact syntax to build a collection"],
      ["lambda", "Small anonymous function"],
      ["key function", "Function deciding sort or comparison order"],
    ],
    "If a comprehension becomes hard to read, use a normal loop. Clarity beats cleverness.",
  ),
  "py-oop": M(
    "Object-oriented programming groups data (attributes) and behaviour (methods) into classes. __init__ sets initial attributes, self refers to the current object, and methods operate on that object's data. Inheritance lets a class reuse and extend another. OOP helps model real things: accounts, products, students, sensors.",
    "A BankAccount class stores owner and balance, with deposit() and withdraw() methods that refuse withdrawals larger than the balance. Each customer becomes one object with its own balance.",
    [
      ["Class", "Blueprint for creating objects"],
      ["Object / instance", "A specific thing created from a class"],
      ["Method", "Function defined inside a class"],
    ],
    "Add a __str__ method so print(obj) shows something readable instead of a memory address.",
  ),
  "py-debugging": M(
    "Debugging is a systematic search: reproduce the bug, read the error, form a hypothesis, test it and fix the cause. Tools include print statements, the built-in debugger (breakpoint()), IDE debuggers with step-through, and logging. Automated tests (assert statements, unittest or pytest) check that functions give expected outputs and prevent old bugs from returning.",
    "A developer writes assert calc_vat(1000) == 180 before changing a pricing function. When a later change breaks the calculation, the test fails immediately, before any customer sees a wrong bill.",
    [
      ["Bug", "An error causing incorrect behaviour"],
      ["Breakpoint", "A place where execution pauses for inspection"],
      ["Unit test", "Automated check of a small piece of code"],
    ],
    "Explain the problem out loud, line by line ('rubber duck debugging'). You often spot the bug while explaining.",
  ),
  "py-data": M(
    "CSV files store tables as text, one row per line. Python's csv module reads rows as lists or dictionaries (csv.DictReader), ready for filtering, grouping and summarising. For larger analysis, pandas offers DataFrames with powerful grouping, joining and plotting. Always check data quality: missing values, wrong types and duplicates can distort results.",
    "A cooperative exports sales data from Excel as CSV. A short script groups sales by village and month, revealing which areas need more collection trucks.",
    [
      ["CSV", "Comma-separated values file format"],
      ["DictReader", "Reads CSV rows as dictionaries using the header"],
      ["DataFrame", "Table-like data structure in pandas"],
    ],
    "Convert numeric columns with float() or int() after reading CSV; values arrive as strings.",
  ),
  "py-automation": M(
    "Automation saves hours on repetitive tasks: renaming and organising files, generating reports, sending emails, scraping public data, resizing images and processing spreadsheets. Useful modules include os, shutil, pathlib, glob, datetime, smtplib, openpyxl and schedule. Test automation on copies of files first, and log what the script does.",
    "An office assistant writes a script that sorts hundreds of downloaded files into folders by type (PDF, images, spreadsheets) every evening, keeping the shared drive organised automatically.",
    [
      ["Automation script", "Program that performs repetitive tasks"],
      ["glob", "Finds files matching a pattern like *.pdf"],
      ["Cron / Task Scheduler", "Runs scripts at set times"],
    ],
    "Add a 'dry run' option that prints what would happen without changing anything. It prevents costly mistakes.",
  ),
  "py-json-api": M(
    "JSON is the standard format for exchanging data on the web; Python's json module converts between JSON text and dictionaries/lists (json.loads, json.dumps). Web APIs return JSON over HTTP. The requests library sends GET and POST requests, checks status codes and parses responses with .json(). APIs often need keys and have rate limits.",
    "A weather dashboard calls a public weather API for Dodoma, reads temperature and rainfall from the JSON response and displays a simple forecast for farmers.",
    [
      ["API", "Interface for programs to talk to each other"],
      ["Endpoint", "A specific URL of an API"],
      ["Status code", "HTTP result code, e.g. 200 OK, 404 Not Found"],
    ],
    "Store API keys in environment variables, not in your code, and never commit them to public repositories.",
  ),
  "py-project-shop": M(
    "Projects combine concepts: data structures for inventory, functions for operations, loops for menus, error handling for input and files or JSON for saving data between runs. Plan before coding: list features, design the data (e.g. a dictionary of products with price and quantity) and build step by step, testing each feature.",
    "A shop inventory program supports add product, sell, restock, low-stock report and save/load to JSON. The owner runs it on an old laptop and finally knows exactly what is in stock.",
    [
      ["Feature", "A capability the program provides"],
      ["Persistence", "Saving data so it remains after the program closes"],
      ["Menu loop", "Repeating prompt offering user choices"],
    ],
    "Build the smallest working version first, then add features. A working simple program beats an unfinished complex one.",
  ),
  "py-iot": M(
    "MicroPython is a lean Python for microcontrollers such as ESP32 and Raspberry Pi Pico. The machine module controls pins (Pin, PWM, ADC, I2C), and network connects to Wi-Fi. Code is uploaded with tools like Thonny, and main.py runs at boot. Python's readability makes hardware projects faster to prototype than in C/C++, though with less raw performance.",
    "A student uses an ESP32 with MicroPython to read soil moisture through the ADC and switch a pump relay, sending readings to a phone dashboard over Wi-Fi.",
    [
      ["MicroPython", "Python implementation for microcontrollers"],
      ["GPIO", "General-purpose input/output pin"],
      ["ADC", "Analogue-to-digital converter reading voltages"],
    ],
    "ESP32 pins use 3.3 V logic. Never connect 5 V signals directly to its inputs.",
  ),
  "py-next": M(
    "After the basics, choose a path: web development (Flask, Django, FastAPI), data analysis (pandas, matplotlib, Jupyter), machine learning (scikit-learn, PyTorch), automation and scripting, embedded systems (MicroPython) or DevOps. Learn version control with Git and GitHub, practise with projects and contribute to open source. Consistent practice beats occasional long sessions.",
    "A graduate builds three portfolio projects on GitHub (a school results analyser, a mobile money transaction parser and a Flask web app) and uses them to land an internship.",
    [
      ["Git", "Version control system tracking code changes"],
      ["Framework", "A structured toolkit for building applications"],
      ["Portfolio", "Public collection of your projects"],
    ],
    "Code a little every day. Thirty minutes daily builds skill faster than one long weekend session.",
  ),
  "py-capstone": M(
    "A capstone shows you can design, build and explain a complete program. Define requirements, design data structures, write functions, add validation and error handling, test with sample data, document how to run it and present the results. Reflect on what you would improve. Good documentation (a README) is as important as working code.",
    "A results analyser reads marks from CSV, computes totals, averages, grades and class rankings, flags students below the pass mark and writes a summary report. Teachers save hours each term.",
    [
      ["Requirements", "What the program must do"],
      ["README", "Document explaining a project and how to use it"],
      ["Test data", "Sample inputs used to check correctness"],
    ],
    "Include edge cases in your tests: empty files, missing marks, ties and invalid values.",
  ),
};
