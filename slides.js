export const SLIDES = [
  // ===================== COVER + VISUAL BRIDGE =====================
  {
    id: 1,
    act: 'COVER',
    time: 'UNIT-2',
    targetMin: 3,
    mode3d: 'hero',
    layout: 'hero',
    eyebrow: 'GURU NANAK DEV ENGINEERING COLLEGE, GILL PARK, LUDHIANA',
    title: 'Unit-2: Data Structures',
    subtitle: 'Course Name: Programming Fundamentals using Python (PFP) · Course Code: ESC105 — Lists, Tuples and Dictionaries (Complete Notes, Exact Code, Outputs & Practice Q&A 1–12).',
    highlights: [
      { label: 'Course Code', value: 'ESC105' },
      { label: 'Topics', value: '1–18' },
      { label: 'Practice Q&A', value: '1–12' },
      { label: 'Total Slides', value: '30' },
    ],
    deepDive: 'Every single topic (1–18), Python program, exact terminal output, Practice Question (1–12), and Answer (Ans1–Ans12) from <b>UNIT-2.pdf</b> is included verbatim right here — plus dedicated visual slides on <b>Bits, RAM, Python Objects, and Variables</b>, interactive 3D studio models, and a live <b>Memory Lab (M)</b>.',
    tryIt: 'Use <b>← →</b> arrow keys to step through all 30 slides, click <b>All 30</b> to jump straight to any topic or Practice Question, and click <b>Open Memory Lab (M)</b> to visualize RAM allocation live!',
    notes: 'Welcome to Unit-2 (ESC105): Lists, Tuples and Dictionaries from GNDEC Ludhiana.',
  },
  {
    id: 2,
    act: 'MEMORY PRIMER',
    time: 'FOUNDATION',
    targetMin: 6,
    mode3d: 'bits',
    eyebrow: 'VISUAL BRIDGE · HARDWARE TO PYTHON',
    title: 'How Data Starts: Bits & Bytes',
    lead: 'Before Python stores a list, tuple, or dictionary, every number and character starts as binary switches: <b>0 (OFF)</b> and <b>1 (ON)</b>.',
    widget: 'bits',
    bullets: [
      '<b>1 bit</b> = 0 or 1 · <b>8 bits</b> = 1 byte (256 combinations).',
      'Click any 3D light switch or button above to toggle bits live and see decimal, hex, and ASCII.',
    ],
    deepDive: 'Lists, tuples, and dictionaries are all built on top of memory slots holding bits and object references. Flip the switches above to see how <code>01000001</code> represents <b>65</b> as an integer or <b>\'A\'</b> as a character. Understanding this hardware layer explains why different Python data types behave differently and occupy different amounts of memory.',
    pitfall: 'A single bit holds only 2 states (0 or 1). It takes <b>n bits</b> to create <b>2ⁿ unique patterns</b>—so 8 bits produce 256 combinations (0 to 255), not 8.',
    notes: 'Quick 3-minute visual primer connecting binary switches to the Python data structures in UNIT-2.pdf.',
  },
  {
    id: 3,
    act: 'PYTHON OBJECTS',
    time: 'FOUNDATION',
    targetMin: 8,
    mode3d: 'object_card',
    eyebrow: 'VISUAL BRIDGE · PYTHON DATA MODEL',
    title: 'Python Objects: Identity, Type & Value',
    lead: 'According to Python’s official Data Model, <b>everything in Python is an object</b> stored in memory—integers, floats, strings, booleans, lists, tuples, dictionaries, and even functions!',
    cards: [
      { badge: '1 · Identity', title: 'Unique Object ID', color: 'cyan', text: 'Distinguishes this object in memory (checked with id(x)). Never changes once the object is created.' },
      { badge: '2 · Type', title: 'What Kind of Object', color: 'violet', text: 'Defines what operations work on it and how its bits are interpreted (checked with type(x)).' },
      { badge: '3 · Value', title: 'The Actual Data', color: 'emerald', text: 'The data stored inside the object—mutable for lists/dicts, immutable for ints/strings/tuples.' },
    ],
    codeBlock: `import sys

age = 20
print("Value:", age)
print("Type:", type(age))
print("Identity (id):", id(age))
print("Hex Address:", hex(id(age)))
print("Memory size:", sys.getsizeof(age), "bytes")

# Dynamic typing: the TYPE belongs to the OBJECT, not the name
name = "Aman"
print(type(name), sys.getsizeof(name), "bytes")`,
    output: `Value: 20
Type: <class 'int'>
Identity (id): 4312085328   # varies every run
Hex Address: 0x101053350    # varies every run
Memory size: 28 bytes
<class 'str'> 53 bytes`,
    deepDive: '<b>Why is a small Python integer 28 bytes instead of 4 bytes?</b><br/>In C, an integer is just raw binary bits (32 or 64 bits). In CPython, every value is wrapped inside a <b>PyObject struct</b> containing metadata: a <b>reference count</b> (8 B — how many variable names point here), a <b>type pointer</b> (8 B — pointing to <code>int</code>), a <b>size/length field</b> (8 B), and finally the value digits. That metadata is why Python supports dynamic typing and automatic garbage collection seamlessly!',
    pitfall: 'Common misconception: thinking a variable has a fixed type like “<code>age</code> is an int variable.” In Python, <b>objects have types; variable names do not</b>. You can later write <code>age = "twenty"</code> and <code>age</code> will simply point to a brand-new <code>str</code> object!',
    tryIt: 'Look at the <b>3D Object X-Ray Cube</b> on the right showing Identity, Type, and Value stacked inside one object—then click <b>Open Memory Lab (M)</b> to inspect real byte & bit sizes!',
    notes: 'Dedicated slide covering Python objects (Identity, Type, Value, dynamic typing, PyObject overhead, and mutable vs immutable objects).',
  },
  {
    id: 4,
    act: 'VARIABLES & RAM',
    time: 'FOUNDATION',
    targetMin: 11,
    mode3d: 'variables',
    eyebrow: 'VISUAL BRIDGE · RAM & REFERENCES',
    title: 'Variables, References & RAM Addresses',
    lead: 'RAM stores objects at numbered hexadecimal addresses (like <code>0x1000</code>). In Python, <b>variables are sticky-note labels pointing to objects</b> — not physical storage boxes holding values.',
    bullets: [
      '<b>Assignment (<code>=</code>):</b> creates/finds an object on the heap and binds the variable name to its address.',
      '<b>Reassignment (<code>x = "Hello"</code>):</b> peels label <code>x</code> off <code>10</code> and attaches it to a new object—it does not overwrite <code>10</code>.',
      '<b><code>==</code> vs <code>is</code>:</b> <code>==</code> compares <i>values</i>; <code>is</code> compares <i>identity / memory address</i> (<code>id(a) == id(b)</code>).',
      '<b>Reference Counting:</b> when an object’s refcount drops to <code>0</code> (e.g., after <code>del</code> or reassignment), Python frees its memory automatically.',
    ],
    codeBlock: `x = 10
y = x                  # both labels point to the SAME int object (10)
print(x == y, x is y)  # True True

x = "Hello"            # moves ONLY label x to a new str object
print(x, y)            # Hello 10 (y still points to 10!)`,
    output: `True True
Hello 10`,
    deepDive: '<b>Connecting Objects to Data Structures (Unit-2):</b><br/>• <b>Lists</b> hold a resizable array of references to Python objects (mutable).<br/>• <b>Tuples</b> hold a fixed, locked sequence of references to Python objects (immutable).<br/>• <b>Dictionaries</b> use hash tables to map unique immutable keys to object references (O(1) average lookup).',
    tryIt: 'Watch the 3D sticky note <b>x</b> glide between <code>10</code>, <code>"Hello"</code>, and <code>3.14</code> — and click <b>Try Variable Allocation in Memory Lab (M) →</b> below!',
    notes: 'Set up the mental model for aliasing vs cloning, tuple immutability, and dictionary hashing.',
  },
  {
    id: 5,
    act: 'RAM ADDRESSES',
    time: 'FOUNDATION',
    targetMin: 13,
    mode3d: 'ram',
    eyebrow: 'VISUAL BRIDGE · HARDWARE MEMORY',
    title: 'Inside RAM: Byte-Addressable Memory',
    lead: 'Think of RAM as a giant street of numbered mailboxes. Every byte has a unique hexadecimal address (like <code>0x1000</code>, <code>0x1004</code>, <code>0x1008</code>…) so the CPU can jump straight to any object in constant O(1) time.',
    bullets: [
      '<b>Volatile workspace:</b> RAM holds running Python objects while power is on (unlike SSD/disk storage).',
      '<b>Hexadecimal (<code>0x</code>):</b> 1 hex digit = exactly 4 bits, making 64-bit addresses compact and readable.',
      '<b>Mutable vs Immutable objects:</b> mutable objects (<code>list</code>, <code>dict</code>) change <i>at the same address</i>; immutable objects (<code>int</code>, <code>str</code>, <code>tuple</code>) create a new object at a new address.',
    ],
    deepDive: 'Understanding where objects live in RAM removes all confusion around <b>aliasing</b> (two names pointing to the same list address) vs <b>cloning</b> (allocating a second list at a new address) — which we cover in Topic 4!',
    notes: 'Point to the 3D Green DIMM RAM Stick with the scanning amber laser beam.',
  },

  // ===================== 1. LISTS (PDF PAGES 1-4) =====================
  {
    id: 6,
    act: 'TOPIC 1 · LISTS',
    time: 'PDF P.1',
    targetMin: 12,
    mode3d: 'list',
    eyebrow: 'TOPIC 1 / 18 · LISTS',
    title: '1. Lists',
    lead: 'Lists are used to store multiple items in a single variable. Lists are one of the built-in data types in Python used to store collections of data.',
    bullets: [
      'Lists are created using square brackets <code>[ ]</code>.',
      'List items are <b>ordered</b>, <b>changeable</b> (mutable), and <b>allow duplicate values</b>.',
      'List items are <b>indexed</b>: the first item has index <code>[0]</code>, the second item has index <code>[1]</code>.',
    ],
    deepDive: 'Internally in CPython, a list stores a contiguous, resizable array of references pointing to Python objects in memory. That is why indexing <code>list1[0]</code> is instant O(1) and a single list can hold mixed types.',
    tryIt: 'Watch the 3D Shopping Cart on the right — click <b>▷ Play animation</b> to watch items being appended!',
    notes: 'Topic 1 verbatim from UNIT-2.pdf page 1.',
  },
  {
    id: 7,
    act: 'TOPIC 2 · LISTS',
    time: 'PDF P.1',
    targetMin: 15,
    mode3d: 'object_card',
    eyebrow: 'TOPIC 2 / 18 · LISTS',
    title: '2. List Creation',
    lead: 'You can create a Python list in two ways: using square brackets <code>[]</code> or using the built-in <code>list()</code> constructor.',
    codeBlock: `# Using []
list1 = [10, 20, 30, 40]
print("List created using []:", list1)
# Using list() constructor
list2 = list((50, 60, 70))
print("List created using list():", list2)`,
    output: `List created using []: [10, 20, 30, 40]
List created using list(): [50, 60, 70]`,
    pitfall: 'Notice the double parentheses in <code>list((50, 60, 70))</code>: the inner <code>(50, 60, 70)</code> is a tuple passed as one argument to <code>list()</code>.',
    deepDive: '<b>Square Brackets vs <code>list()</code> Constructor:</b> Use <code>[]</code> when you already know the exact elements (it is shorter and slightly faster). Use <code>list(iterable)</code> when converting another sequence—like a tuple, string (<code>list("ABC") → [\'A\', \'B\', \'C\']</code>), or <code>range(5)</code>—into a mutable list. You can also create an empty list using either <code>[]</code> or <code>list()</code>.',
    tryIt: 'Create a mixed-type list containing your name, roll number, and GPA: <code>info = ["Aman", 101, 8.9]</code>, then verify <code>type(info)</code>.',
    notes: 'Topic 2 exact code and output from UNIT-2.pdf page 1.',
  },
  {
    id: 8,
    act: 'TOPIC 3 · LISTS',
    time: 'PDF P.1–2',
    targetMin: 19,
    mode3d: 'binary5',
    eyebrow: 'TOPIC 3 / 18 · LISTS',
    title: '3. Lists Operation',
    lead: '<b>Indexing, slicing, concatenation, repetition, updating, membership, comparison.</b>',
    codeBlock: `print("\\nIndexing:", list1[1])
print("Slicing:", list1[1:3])
print("Concatenation:", list1 + list2)
print("Repetition:", list1 * 2)
list1[0] = 100
print("Updating element:", list1)
print("Membership (20 in list1):", 20 in list1)
print("Comparison (list1 == list2):", list1 == list2)`,
    output: `Indexing: 20
Slicing: [20, 30]
Concatenation: [10, 20, 30, 40, 50, 60, 70]
Repetition: [10, 20, 30, 40, 10, 20, 30, 40]
Updating element: [100, 20, 30, 40]
Membership (20 in list1): True
Comparison (list1 == list2): False`,
    deepDive: '<b>How Every List Operation Works:</b><br/>• <b>Indexing</b> (<code>list1[1]</code>): accesses a single item by position (negative index <code>-1</code> accesses the last item).<br/>• <b>Slicing</b> (<code>list1[start:stop:step]</code>): returns a <i>new</i> sublist starting at <code>start</code> (inclusive) and stopping before <code>stop</code> (exclusive).<br/>• <b>Concatenation (<code>+</code>)</b>: joins two lists into a brand-new list without changing either original.<br/>• <b>Repetition (<code>*</code>)</b>: repeats the list elements <code>n</code> times.<br/>• <b>Updating</b> (<code>list1[0] = 100</code>): directly replaces the element at that index because lists are mutable.<br/>• <b>Membership (<code>in</code> / <code>not in</code>)</b>: checks whether a value exists in the list, returning <code>True</code> or <code>False</code>.<br/>• <b>Comparison (<code>==</code>, <code>&lt;</code>, <code>&gt;</code>)</b>: compares lists element-by-element from left to right.',
    tryIt: 'Predict what <code>list1[-1]</code> and <code>list1[0:2]</code> return right after <code>list1[0] = 100</code>!',
    notes: 'Topic 3 exact code and output from UNIT-2.pdf pages 1–2 (continues from list1 and list2 in Topic 2).',
  },
  {
    id: 9,
    act: 'TOPIC 4 · LISTS',
    time: 'PDF P.2',
    targetMin: 23,
    mode3d: 'pointers',
    eyebrow: 'TOPIC 4 / 18 · LISTS',
    title: '4. Aliasing & Cloning',
    lead: 'Assigning <code>alias_list = list1</code> shares the SAME object (aliasing). Slicing <code>[:]</code>, <code>list()</code>, and <code>.copy()</code> create independent copies (cloning).',
    widget: 'aliasing',
    codeBlock: `# Aliasing
alias_list = list1
alias_list[1] = 999
print("\\nAliasing affects original:", list1)
# Cloning using slicing
clone1 = list1[:]
clone1[1] = 200
print("Cloning using slicing:", clone1)
# Cloning using list()
clone2 = list(list1)
print("Cloning using list():", clone2)
# Cloning using copy()
clone3 = list1.copy()
print("Cloning using copy():", clone3)`,
    output: `Aliasing affects original: [100, 999, 30, 40]
Cloning using slicing: [100, 200, 30, 40]
Cloning using list(): [100, 999, 30, 40]
Cloning using copy(): [100, 999, 30, 40]`,
    pitfall: 'Aliasing via <code>alias_list = list1</code> means modifying <code>alias_list[1] = 999</code> also changes <code>list1</code>! Always clone when you need an independent list.',
    deepDive: '<b>Aliasing vs Cloning (Shallow Copy):</b><br/>• <b>Aliasing</b> (<code>alias_list = list1</code>): creates a second variable name pointing to the <b>exact same list object</b> in memory (<code>id(alias_list) == id(list1)</code>). Any mutation through one name immediately shows up through the other.<br/>• <b>Cloning</b> (<code>list1[:]</code>, <code>list(list1)</code>, or <code>list1.copy()</code>): allocates a <b>brand-new outer list</b> containing copies of the element references. Modifying the clone does not affect the original (for flat lists).<br/>• <b>Note:</b> For nested lists like <code>[[1, 2], [3, 4]]</code>, use <code>copy.deepcopy()</code> so inner lists are cloned too.',
    notes: 'Topic 4 exact code and output from UNIT-2.pdf page 2.',
  },
  {
    id: 10,
    act: 'TOPIC 5 · LISTS',
    time: 'PDF P.2',
    targetMin: 26,
    mode3d: 'mut_vs_imm',
    eyebrow: 'TOPIC 5 / 18 · LISTS',
    title: '5. Del keyword, remove, pop, clear',
    lead: 'Four ways to remove items from a Python list — by index (<code>del</code>, <code>pop</code>), by value (<code>remove</code>), or everything at once (<code>clear</code>).',
    codeBlock: `temp_list = [1, 2, 3, 4, 5]
del temp_list[0]
print("\\nAfter del:", temp_list)
temp_list.remove(3)
print("After remove:", temp_list)
temp_list.pop()
print("After pop:", temp_list)
temp_list.clear()
print("After clear:", temp_list)`,
    output: `After del: [2, 3, 4, 5]
After remove: [2, 4, 5]
After pop: [2, 4]
After clear: []`,
    deepDive: '<b>When to Choose Which Deletion Tool:</b><br/>• <b><code>del list[i]</code></b>: keyword statement that removes an item by <i>index</i> (or even a slice like <code>del lst[1:3]</code> or the entire variable <code>del lst</code>). Does not return the deleted value.<br/>• <b><code>remove(val)</code></b>: searches for and deletes the <i>first occurrence</i> of a matching value. Raises <code>ValueError</code> if the value is not present.<br/>• <b><code>pop(i)</code></b>: removes and <b>returns</b> the item at index <code>i</code> (defaults to the last item if omitted)—ideal when you still need the removed value.<br/>• <b><code>clear()</code></b>: removes every element at once, leaving an empty list <code>[]</code>.',
    pitfall: 'Avoid modifying a list with <code>remove()</code> or <code>pop()</code> while looping directly over it—indexes shift and elements can get skipped!',
    notes: 'Topic 5 exact code and output from UNIT-2.pdf page 2.',
  },
  {
    id: 11,
    act: 'TOPIC 6 · LISTS',
    time: 'PDF P.3',
    targetMin: 30,
    mode3d: 'types_shelf',
    eyebrow: 'TOPIC 6 / 18 · LISTS',
    title: '6. Built in functions',
    lead: '<code>len()</code>, <code>min()</code>, <code>max()</code>, <code>sorted()</code>, <code>sum()</code>, <code>list()</code>, <code>all()</code>, <code>any()</code>, <code>enumerate()</code>',
    codeBlock: `nums = [5, 2, 9, 1, 0]
print("\\nLength:", len(nums))
print("Minimum:", min(nums))
print("Maximum:", max(nums))
print("Sorted:", sorted(nums))
print("Sum:", sum(nums))
print("Using list() function:", list("ABC"))
print(all(nums))
print(any(nums))
print(list(enumerate(nums)))`,
    output: `Length: 5
Minimum: 0
Maximum: 9
Sorted: [0, 1, 2, 5, 9]
Sum: 17
Using list() function: ['A', 'B', 'C']
False
True
[(0, 5), (1, 2), (2, 9), (3, 1), (4, 0)]`,
    deepDive: '<b>Key Theory for Built-In List Functions:</b> Built-in functions work across many iterable types (not just lists) and do <b>not</b> mutate the original list:<br/>• <code>len(nums)</code> returns the count of elements; <code>min()</code>/<code>max()</code> return extremes; <code>sum()</code> totals numeric items.<br/>• <code>sorted(nums)</code> returns a <b>new sorted list</b> (unlike <code>nums.sort()</code> which modifies in place).<br/>• <code>all(nums)</code> returns <code>True</code> only if <i>every</i> element is truthy—here it is <code>False</code> because <code>0</code> is falsy! <code>any(nums)</code> returns <code>True</code> if <i>at least one</i> element is truthy.<br/>• <code>enumerate(nums)</code> yields <code>(index, value)</code> pairs, making numbered loops clean and Pythonic.',
    notes: 'Topic 6 exact code and output from UNIT-2.pdf page 3.',
  },
  {
    id: 12,
    act: 'TOPIC 7 · LISTS',
    time: 'PDF P.3',
    targetMin: 34,
    mode3d: 'list',
    eyebrow: 'TOPIC 7 / 18 · LISTS',
    title: '7. List methods',
    lead: '<code>append</code>, <code>extend</code>, <code>insert</code>, <code>remove</code>, <code>reverse</code>, <code>index</code>, <code>count</code>, <code>clear</code>.',
    widget: 'listDemo',
    codeBlock: `lst = [10, 20, 30]
lst.append(40)
print("\\nAfter append:", lst)
lst.extend([50, 60])
print("After extend:", lst)
lst.insert(1, 15)
print("After insert:", lst)
lst.remove(20)
print("After remove:", lst)
lst.reverse()
print("After reverse:", lst)
print("Index of 30:", lst.index(30))
print("Count of 30:", lst.count(30))
lst.clear()
print("After clear:", lst)`,
    output: `After append: [10, 20, 30, 40]
After extend: [10, 20, 30, 40, 50, 60]
After insert: [10, 15, 20, 30, 40, 50, 60]
After remove: [10, 15, 30, 40, 50, 60]
After reverse: [60, 50, 40, 30, 15, 10]
Index of 30: 3
Count of 30: 1
After clear: []`,
    deepDive: '<b>Difference Between Methods and Functions:</b> Methods are called directly on the list using dot notation (<code>lst.append(40)</code>), and mutating methods modify <code>lst</code> <b>in place</b> (returning <code>None</code>!).<br/>• <b><code>append(x)</code> vs <code>extend(iter)</code>:</b> <code>append([50, 60])</code> adds ONE nested list item; <code>extend([50, 60])</code> unpacks and adds each element individually.<br/>• <b><code>insert(idx, x)</code>:</b> places <code>x</code> before index <code>idx</code>, shifting remaining items right.<br/>• <b><code>reverse()</code>:</b> flips element order in place.<br/>• <b><code>index(x)</code> / <code>count(x)</code>:</b> locate the first position of <code>x</code> or count how many times it appears.',
    pitfall: 'Never write <code>lst = lst.append(40)</code> or <code>lst = lst.reverse()</code>! Both return <code>None</code> and wipe out your variable reference.',
    notes: 'Topic 7 exact code and output from UNIT-2.pdf page 3.',
  },
  {
    id: 13,
    act: 'TOPIC 8 · LISTS',
    time: 'PDF P.3–4',
    targetMin: 38,
    mode3d: 'decoder_box',
    eyebrow: 'TOPIC 8 / 18 · LISTS',
    title: '8. List Comprehension',
    lead: 'A list comprehension is a concise and compact way to create a new list from an existing iterable (such as a list, tuple, or range) using a single line of code. It combines looping and optional conditional logic into one readable expression.<br/><code>[expression for item in iterable if condition]</code>',
    codeBlock: `fruits = ["apple", "banana", "cherry", "kiwi", "mango"]
newlist1 = []
for x in fruits:
    if "a" in x:
        newlist1.append(x)
print(newlist1)

newlist2 = [x for x in fruits if "a" in x]
print(newlist2)
newlist3 = [x for x in fruits if x != "apple"]
print(newlist3)
newlist4 = [x for x in fruits]
print(newlist4)
newlist5 = [x for x in range(10)]
print(newlist5)
newlist6 = [x for x in range(10) if x < 5]
print(newlist6)
newlist7 = [x.upper() for x in fruits]
print(newlist7)
newlist8 = ['hello' for x in fruits]
print(newlist8)
newlist9 = [x if x != "banana" else "orange" for x in fruits]
print(newlist9)`,
    output: `['apple', 'banana', 'mango']
['apple', 'banana', 'mango']
['banana', 'cherry', 'kiwi', 'mango']
['apple', 'banana', 'cherry', 'kiwi', 'mango']
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
[0, 1, 2, 3, 4]
['APPLE', 'BANANA', 'CHERRY', 'KIWI', 'MANGO']
['hello', 'hello', 'hello', 'hello', 'hello']
['apple', 'orange', 'cherry', 'kiwi', 'mango']`,
    deepDive: '<b>Three Patterns Shown Above:</b><br/>1. <b>Filter (<code>if</code> at the end):</b> <code>[x for x in fruits if "a" in x]</code> keeps only matching items (notice <code>newlist1</code> and <code>newlist2</code> give the exact same result—just much shorter!).<br/>2. <b>Transform (expression at the start):</b> <code>[x.upper() for x in fruits]</code> runs an operation on every item.<br/>3. <b>Conditional Replace (<code>if–else</code> at the start):</b> <code>[x if x != "banana" else "orange" for x in fruits]</code> substitutes values without dropping any items.<br/>List comprehensions are more readable and generally faster in CPython than manually calling <code>.append()</code> inside a <code>for</code> loop.',
    notes: 'Topic 8 exact definition, syntax, all 9 examples, and exact outputs from UNIT-2.pdf pages 3–4.',
  },

  // ===================== 2. TUPLES (PDF PAGES 4-6) =====================
  {
    id: 14,
    act: 'TOPIC 9 · TUPLES',
    time: 'PDF P.4',
    targetMin: 41,
    mode3d: 'tuple',
    eyebrow: 'TOPIC 9 / 18 · TUPLES',
    title: '9. Tuples',
    lead: 'A tuple is an ordered, immutable collection of elements.',
    widget: 'tupleDemo',
    bullets: [
      '<b>Ordered</b> → Elements maintain insertion order',
      '<b>Immutable</b> → Cannot be modified after creation',
      'Allows duplicate elements',
      'Can store heterogeneous data types',
      'Tuples are written using parentheses <code>( )</code>',
      'Tuples occupy <b>lesser space</b> than lists.',
      'Tuples are comparatively <b>faster to execute</b> than lists.',
    ],
    deepDive: 'Because a tuple never changes size, CPython allocates exact memory with <b>zero spare over-allocation buffer</b>. That makes tuples smaller, slightly faster, and ideal for fixed records (such as GPS coordinates, RGB colors, or database rows) and safe dictionary keys.<br/><br/><b>List vs Tuple Nuance:</b> A tuple locks its <i>own</i> element slots—if a slot holds a mutable list like <code>t = (1, [2, 3])</code>, you still cannot reassign <code>t[1]</code>, though the inner list itself can change via <code>t[1].append(4)</code>.',
    tryIt: 'Click <b>Try coordinates[0] = 50</b> above to watch Python raise <code>TypeError</code> and shake the 3D Golden Padlock!',
    notes: 'Topic 9 exact bullets from UNIT-2.pdf page 4.',
  },
  {
    id: 15,
    act: 'TOPIC 10 · TUPLES',
    time: 'PDF P.5',
    targetMin: 44,
    mode3d: 'tuple',
    eyebrow: 'TOPIC 10 / 18 · TUPLES',
    title: '10. Tuple Creation',
    lead: 'Create tuples using parentheses <code>()</code>, the <code>tuple()</code> constructor, or a trailing comma for single-element tuples.',
    codeBlock: `t1 = (10, 20, 30, 40)
t2 = tuple([50, 60, 70])
t3 = (10,) # tuple with single element with comma
# without comma 10 will be taken as a integer
print("Tuple t1:", t1)
print("Tuple t2:", t2)
print("Tuple t3:", t3)`,
    output: `Tuple t1: (10, 20, 30, 40)
Tuple t2: (50, 60, 70)
Tuple t3: (10,)`,
    pitfall: 'Without the trailing comma, <code>(10)</code> is treated as an <b>integer</b>, not a tuple! Always write <code>(10,)</code> for a 1-element tuple.',
    deepDive: '<b>Three Ways to Form Tuples:</b> Parentheses <code>(10, 20, 30, 40)</code> create a tuple directly; <code>tuple(iterable)</code> converts a list, string, or range into a tuple; and Python even supports <b>tuple packing</b> without parentheses (<code>t = 10, 20</code>) and <b>unpacking</b> (<code>a, b = t</code>). In fact, it is the <b>comma</b>—not the parentheses—that truly creates a tuple!',
    notes: 'Topic 10 exact code and output from UNIT-2.pdf page 5.',
  },
  {
    id: 16,
    act: 'TOPIC 11 · TUPLES',
    time: 'PDF P.5',
    targetMin: 47,
    mode3d: 'object_card',
    eyebrow: 'TOPIC 11 / 18 · TUPLES',
    title: '11. Tuple Operations',
    lead: '<b>Creation, indexing, slicing, concatenation, repetition, comparison.</b>',
    codeBlock: `# Indexing
print("\\nIndexing:", t1[1])
# Slicing
print("Slicing:", t1[1:3])
# Concatenation
print("Concatenation:", t1 + t2)
# Repetition
print("Repetition:", t1 * 2)
# Comparison
print("Comparison (t1 == t2):", t1 == t2)
print("Comparison (t1 < t2):", t1 < t2)`,
    output: `Indexing: 20
Slicing: (20, 30)
Concatenation: (10, 20, 30, 40, 50, 60, 70)
Repetition: (10, 20, 30, 40, 10, 20, 30, 40)
Comparison (t1 == t2): False
Comparison (t1 < t2): True`,
    deepDive: '<b>Understanding Tuple Operations:</b><br/>• <b>Indexing & Slicing:</b> identical to lists—<code>t1[1]</code> returns the element at position 1, and <code>t1[1:3]</code> returns a <i>new tuple</i> <code>(20, 30)</code>.<br/>• <b>Concatenation (<code>+</code>) & Repetition (<code>*</code>):</b> do NOT modify <code>t1</code> (tuples are immutable!); they always construct a brand-new tuple.<br/>• <b>Lexicographical Comparison:</b> compares element-by-element from left to right. In <code>t1 &lt; t2</code>, Python checks <code>10 &lt; 50</code> and stops immediately with <code>True</code>.',
    notes: 'Topic 11 exact code and output from UNIT-2.pdf page 5 (continues from t1 and t2 in Topic 10).',
  },
  {
    id: 17,
    act: 'TOPIC 12 · TUPLES',
    time: 'PDF P.5',
    targetMin: 50,
    mode3d: 'bytes',
    eyebrow: 'TOPIC 12 / 18 · TUPLES',
    title: '12. Tuple methods: count, index',
    lead: 'Because tuples are immutable, they only have <b>two built-in methods</b>: <code>count()</code> and <code>index()</code>.',
    codeBlock: `t = (10, 20, 30, 20, 40)
print("Count of 20:", t.count(20))
print("Index of 30:", t.index(30))`,
    output: `Count of 20: 2
Index of 30: 2`,
    deepDive: 'Methods like <code>append</code>, <code>insert</code>, <code>remove</code>, <code>pop</code>, <code>reverse</code>, and <code>clear</code> do NOT exist on tuples because tuples cannot be changed after creation.<br/>• <b><code>t.count(x)</code>:</b> counts how many times <code>x</code> appears in the tuple (returns <code>0</code> if absent).<br/>• <b><code>t.index(x)</code>:</b> returns the index of the <i>first</i> occurrence of <code>x</code> (raises <code>ValueError</code> if absent).',
    notes: 'Topic 12 exact code and output from UNIT-2.pdf page 5.',
  },
  {
    id: 18,
    act: 'TOPIC 13 · TUPLES',
    time: 'PDF P.6',
    targetMin: 53,
    mode3d: 'binary5',
    eyebrow: 'TOPIC 13 / 18 · TUPLES',
    title: '13. Tuple built in functions',
    lead: 'Built-in functions that read without modifying work seamlessly on tuples: <code>len</code>, <code>min</code>, <code>max</code>, <code>sum</code>, <code>sorted</code>, <code>all</code>, <code>any</code>, and <code>enumerate</code>.',
    codeBlock: `nums = (5, 2, 9, 1)
print("Length:", len(nums))
print("Minimum:", min(nums))
print("Maximum:", max(nums))
print("Sum:", sum(nums))
print("Sorted:", sorted(nums))
print("all():", all(nums))
print("any():", any(nums))
print("Enumerate:")
for index, value in enumerate(nums):
    print(index, value)`,
    output: `Length: 4
Minimum: 1
Maximum: 9
Sum: 17
Sorted: [1, 2, 5, 9]
all(): True
any(): True
Enumerate:
0 5
1 2
2 9
3 1`,
    pitfall: 'Notice <code>sorted(nums)</code> returns a <b>new list</b> <code>[1, 2, 5, 9]</code> (square brackets!), leaving the original tuple <code>nums</code> unchanged.',
    deepDive: 'All read-only built-in functions work identically on tuples as on lists: <code>len()</code> gives size, <code>min()</code>/<code>max()</code> find extremes, <code>sum()</code> adds numeric items, <code>all()</code>/<code>any()</code> test truthiness (here <code>all()</code> is <code>True</code> because no element is <code>0</code>!), and <code>enumerate(nums)</code> pairs each element with its zero-based index.',
    notes: 'Topic 13 exact code and output from UNIT-2.pdf page 6.',
  },

  // ===================== 3. DICTIONARIES (PDF PAGES 6-8) =====================
  {
    id: 19,
    act: 'TOPIC 14 · DICTIONARIES',
    time: 'PDF P.6',
    targetMin: 56,
    mode3d: 'dict',
    eyebrow: 'TOPIC 14 / 18 · DICTIONARIES',
    title: '14. Dictionary',
    lead: 'A dictionary is a mutable collection in Python that stores data in key–value pairs, where each key uniquely identifies its corresponding value.',
    bullets: [
      '<b>Keys are unique.</b>',
      '<b>Values may be duplicated.</b>',
      '<b>Dictionaries are mutable.</b>',
      'Written using curly braces <code>{ }</code>.',
    ],
    deepDive: 'Dictionaries use a <b>hash table</b> under the hood so looking up <code>student["age"]</code> takes O(1) average time instead of scanning every item like a list.<br/><br/><b>Why Dictionaries Shine:</b> Instead of remembering arbitrary positions like “index 0 is name, index 1 is age,” you access data by meaningful labels (<code>student["name"]</code>). Every key must be <b>unique</b> and <b>immutable (hashable)</b>—such as strings, numbers, or tuples of immutables—while values can be any Python object including lists, tuples, or nested dictionaries.',
    notes: 'Topic 14 exact definition and bullets from UNIT-2.pdf page 6.',
  },
  {
    id: 20,
    act: 'TOPIC 15 · DICTIONARIES',
    time: 'PDF P.6',
    targetMin: 59,
    mode3d: 'student_hub',
    eyebrow: 'TOPIC 15 / 18 · DICTIONARIES',
    title: '15. Dictionary Creation',
    lead: 'Three common ways to create a dictionary in Python: curly braces <code>{}</code>, keyword arguments with <code>dict()</code>, or a list of <code>(key, value)</code> tuples.',
    codeBlock: `# Method 1: Using {}
d1 = {"name": "Aman", "age": 20, "marks": 85}

# Method 2: Using dict()
d2 = dict(city="Delhi", country="India")

# Method 3: Using list of tuples
d3 = dict([("A", 1), ("B", 2)])

print("Dictionary 1:", d1)
print("Dictionary 2:", d2)
print("Dictionary 3:", d3)`,
    output: `Dictionary 1: {'name': 'Aman', 'age': 20, 'marks': 85}
Dictionary 2: {'city': 'Delhi', 'country': 'India'}
Dictionary 3: {'A': 1, 'B': 2}`,
    deepDive: '<b>Choosing a Creation Style:</b><br/>• <b>Curly braces <code>{}</code>:</b> most readable and fastest for literal dictionaries. An empty dictionary is <code>{}</code> (note: <code>set()</code> creates an empty set, not <code>{}</code>!).<br/>• <b><code>dict(key=val)</code>:</b> convenient when keys are simple identifier strings (no quotes needed).<br/>• <b><code>dict([(k, v), ...])</code>:</b> perfect for converting pairs from <code>zip()</code> or database rows into a dictionary.',
    notes: 'Topic 15 exact code and output from UNIT-2.pdf page 6.',
  },
  {
    id: 21,
    act: 'TOPIC 16 · DICTIONARIES',
    time: 'PDF P.7',
    targetMin: 62,
    mode3d: 'variables',
    eyebrow: 'TOPIC 16 / 18 · DICTIONARIES',
    title: '16. Dictionary Operations',
    lead: 'Accessing values by key, adding a new key–value pair, updating an existing value, and deleting an entry with <code>del</code>.',
    codeBlock: `student = {"name": "Aman", "age": 20, "marks": 85}

# Accessing value
print("Name:", student["name"])

# Adding new element
student["city"] = "Delhi"

# Updating value
student["marks"] = 90
print(student)

# Deleting element
del student["age"]
print(student)`,
    output: `Name: Aman
{'name': 'Aman', 'age': 20, 'marks': 90, 'city': 'Delhi'}
{'name': 'Aman', 'marks': 90, 'city': 'Delhi'}`,
    deepDive: 'Notice how Python uses the <b>exact same square-bracket syntax</b> for both adding and updating: <code>student["city"] = "Delhi"</code> creates a new entry because <code>"city"</code> does not exist yet, whereas <code>student["marks"] = 90</code> overwrites the existing entry. Accessing a missing key with <code>student["foo"]</code> raises a <code>KeyError</code> (use <code>student.get("foo")</code> to avoid crashing!).',
    pitfall: 'Deleting a key with <code>del student["age"]</code> also raises <code>KeyError</code> if the key is absent—check <code>if "age" in student:</code> first when deleting user input.',
    notes: 'Topic 16 exact code and output from UNIT-2.pdf page 7.',
  },
  {
    id: 22,
    act: 'TOPIC 17 · DICTIONARIES',
    time: 'PDF P.7',
    targetMin: 66,
    mode3d: 'dict',
    eyebrow: 'TOPIC 17 / 18 · DICTIONARIES',
    title: '17. Dictionary Methods',
    lead: '<code>keys()</code>, <code>values()</code>, <code>items()</code>, <code>get()</code>, <code>pop()</code>, and <code>clear()</code>.',
    widget: 'hash',
    codeBlock: `student = {"name": "Aman", "age": 20, "marks": 85}

print("Keys:", student.keys())
print("Values:", student.values())
print("Items:", student.items())

# get()
print("Get name:", student.get("name"))

# pop()
student.pop("age")
print("After pop:", student)

# clear()
student.clear()
print("After clear:", student)`,
    output: `Keys: dict_keys(['name', 'age', 'marks'])
Values: dict_values(['Aman', 20, 85])
Items: dict_items([('name', 'Aman'), ('age', 20), ('marks', 85)])
Get name: Aman
After pop: {'name': 'Aman', 'marks': 85}
After clear: {}`,
    deepDive: '<b>Dynamic View Objects & Safe Lookup:</b><br/>• <code>keys()</code>, <code>values()</code>, and <code>items()</code> return dynamic <i>view objects</i> that automatically reflect changes to the dictionary.<br/>• <code>get(key, default)</code> safely returns <code>None</code> (or your chosen default) if a key is missing—never crashes with <code>KeyError</code>.<br/>• <code>pop(key)</code> removes the entry and returns its value. <code>clear()</code> empties the dictionary in place to <code>{}</code>.',
    notes: 'Topic 17 exact code and output from UNIT-2.pdf page 7.',
  },
  {
    id: 23,
    act: 'TOPIC 18 · DICTIONARIES',
    time: 'PDF P.8',
    targetMin: 69,
    mode3d: 'data_forms',
    eyebrow: 'TOPIC 18 / 18 · DICTIONARIES',
    title: '18. Dictionary Built-In Functions',
    lead: 'Apply <code>len()</code>, <code>sorted()</code>, <code>min()</code>, <code>max()</code>, and <code>list()</code> to dictionary keys and values.',
    codeBlock: `d = {"a": 10, "b": 5, "c": 8}

print("Length:", len(d))
print("Sorted keys:", sorted(d))
print("Minimum key:", min(d)) # Returns the alphabetically first key
print("Maximum key:", max(d)) # Returns the alphabetically last key
print("Minimum value:", min(d.values()))
print("Maximum value:", max(d.values()))

# Convert dictionary keys to list
keys_list = list(d)
print("List of keys:", keys_list)`,
    output: `Length: 3
Sorted keys: ['a', 'b', 'c']
Minimum key: a
Maximum key: c
Minimum value: 5
Maximum value: 10
List of keys: ['a', 'b', 'c']`,
    deepDive: '<b>Important Rule:</b> By default, passing a dictionary directly to <code>len(d)</code>, <code>sorted(d)</code>, <code>min(d)</code>, <code>max(d)</code>, or <code>list(d)</code> operates strictly on the dictionary’s <b>keys</b>! To inspect the stored values instead, explicitly pass <code>d.values()</code> (as shown in <code>min(d.values())</code> and <code>max(d.values())</code>). For key–value pairs, pass <code>d.items()</code>.',
    notes: 'Topic 18 exact code and output from UNIT-2.pdf page 8.',
  },

  // ===================== PRACTICE QUESTIONS & ANSWERS (PDF PAGES 9-13) =====================
  {
    id: 24,
    act: 'PRACTICE QUESTIONS',
    time: 'PDF P.9',
    targetMin: 72,
    mode3d: 'summary',
    eyebrow: 'UNIT-2 PRACTICE QUESTIONS (1–12)',
    title: 'Practice Questions Overview',
    lead: 'All 12 Practice Questions from <b>UNIT-2.pdf (Page 9)</b> — followed slide by slide with their exact solutions (<b>Ans1–Ans12</b>).',
    bullets: [
      '<b>1.</b> Create a list with integer values by taking the inputs from the user. For each function length, enumerate and sorted, apply it to the given input list.',
      '<b>2.</b> Write a program to read a list of integers. (a) Find largest and smallest elements. (b) Display the list in ascending and descending order.',
      '<b>3.</b> Write a program to create a dictionary of employee ID and salary. (a) Add a new employee. (b) Update salary of an existing employee. (c) Delete an employee record.',
      '<b>4.</b> Why must dictionary keys be immutable? Give a conceptual reason.',
      '<b>5.</b> Evaluate the statement with example(s): <code>zip()</code> aggregates data into tuples and <code>dict()</code> can convert such tuples into dictionary, making it easy to merge separate list of keys and values into a coherent data structure.',
      '<b>6.</b> Create two dictionaries <code>d1</code> and <code>d2</code>. (a) Merge both without <code>update()</code> (b) Print all keys in sorted order (c) Remove a key entered by the user (d) Display after deletion.',
      '<b>7.</b> Write a menu-driven program to perform list operations: Append, Insert, Remove, Display, Exit.',
      '<b>8.</b> Write a program to: (a) Count frequency of each element in a list (b) Store result in a dictionary.',
      '<b>9.</b> Write a program to: (a) Create a list of numbers (b) Using comprehension, create a dictionary where Key → number, Value → square of number.',
      '<b>10.</b> Why can dictionary elements not be accessed using indexing like lists?',
      '<b>11.</b> What happens if duplicate keys are used in a dictionary?',
      '<b>12.</b> Why is slicing possible in lists and tuples but not in dictionaries?',
    ],
    notes: 'All 12 Practice Questions verbatim from UNIT-2.pdf page 9.',
  },
  {
    id: 25,
    act: 'ANSWERS 1 & 2',
    time: 'PDF P.10',
    targetMin: 75,
    mode3d: 'list',
    eyebrow: 'PRACTICE SOLUTIONS · Q1 & Q2',
    title: 'Ans1 & Ans2: User Input Lists',
    columns: [
      {
        title: 'Ans1 · len(), enumerate(), sorted()',
        code: `n = int(input("Enter number of elements: "))
lst = []
for i in range(n):
    num = int(input(f"Enter number {i+1}: "))
    lst.append(num)
print("Input List:", lst)
print("Length of list:", len(lst))
print("Enumerating list:")
for i, v in enumerate(lst):
    print(i, v)
print("Sorted list:", sorted(lst))`,
      },
      {
        title: 'Ans2 · max, min, ascending & descending',
        code: `n = int(input("Enter number of elements: "))
lst = []
for i in range(n):
    num = int(input("Enter number: "))
    lst.append(num)
print("Input List:", lst)
print("Largest element:", max(lst))
print("Smallest element:", min(lst))
print("Ascending order:", sorted(lst))
print("Descending order:", sorted(lst, reverse=True))`,
      },
    ],
    notes: 'Exact Ans1 and Ans2 code from UNIT-2.pdf page 10.',
    deepDive: '<b>Walkthrough:</b> Both programs start with an empty list <code>lst = []</code> and loop <code>n</code> times reading integers with <code>int(input(...))</code> and appending them. <b>Ans1</b> uses <code>len()</code> for size, <code>enumerate()</code> to unpack <code>(index, value)</code> pairs, and <code>sorted()</code> to return an ascending copy. <b>Ans2</b> uses <code>max()</code>/<code>min()</code> for extremes and <code>reverse=True</code> on <code>sorted()</code> for descending order.',
  },
  {
    id: 26,
    act: 'ANSWERS 3 & 4',
    time: 'PDF P.10',
    targetMin: 78,
    mode3d: 'dict',
    eyebrow: 'PRACTICE SOLUTIONS · Q3 & Q4',
    title: 'Ans3 & Ans4: Employee Dict & Immutable Keys',
    codeBlock: `# Ans3. Employee ID and Salary Dictionary
employees = {101: 30000, 102: 45000, 103: 50000}
print("Initial Employee Records:", employees)

emp_id = int(input("Enter new employee ID: "))
salary = int(input("Enter salary: "))
employees[emp_id] = salary
print("After Adding New Employee:", employees)

employees[101] = 20000
print("After Salary Update:", employees)

del employees[102]
print("After Deletion:", employees)`,
    deepDive: '<b>Ans4.</b> Dictionary keys must be immutable because dictionaries use a hashing mechanism to store and retrieve values efficiently.<br/><br/>When a key is inserted into a dictionary, Python computes a hash value based on the key. This hash value determines where the key–value pair is stored in memory. If the key were mutable (like a list), its value could change after insertion, which would also change its hash value. This would make it impossible for Python to locate the key in the dictionary.<br/><br/>Therefore, keys must be immutable (such as integers, strings, or tuples) so that their hash value remains constant and the dictionary can access the corresponding value reliably.',
    notes: 'Exact Ans3 code and Ans4 verbatim text from UNIT-2.pdf page 10.',
  },
  {
    id: 27,
    act: 'ANSWERS 5 & 6',
    time: 'PDF P.11',
    targetMin: 81,
    mode3d: 'tuple',
    eyebrow: 'PRACTICE SOLUTIONS · Q5 & Q6',
    title: 'Ans5 & Ans6: zip(), dict() & Merging',
    deepDive: '<b>Ans5.</b> In Python, the <code>zip()</code> function combines elements from multiple iterables (such as lists) into tuples, pairing elements based on their positions. When these tuples represent (key, value) pairs, the <code>dict()</code> function can convert them into a dictionary. This makes it easy to merge separate lists of keys and values into a single structured data collection.',
    columns: [
      {
        title: 'Ans5 · zip() + dict()',
        code: `# Separate lists of keys and values
keys = ["id", "name", "salary"]
values = [101, "Aman", 50000]

# zip() aggregates them into tuples
pairs = list(zip(keys, values))
print("Zipped tuples:", pairs)

# dict() converts tuples into a dictionary
employee = dict(pairs)
print("Dictionary:", employee)`,
      },
      {
        title: 'Ans6 · Merge without update()',
        code: `d1 = {"A": 10, "B": 20}
d2 = {"C": 30, "D": 40}

# a. Merge dictionaries without using update()
merged = {**d1, **d2}
print("Merged Dictionary:", merged)

# b. Print all keys in sorted order
print("Sorted Keys:", sorted(merged.keys()))

# c. Remove a key entered by the user
key = input("Enter key to delete: ")
if key in merged:
    del merged[key]
    print("Key deleted successfully")
else:
    print("Key not found")

# d. Display dictionary after deletion
print("Dictionary after deletion:", merged)`,
      },
    ],
    notes: 'Exact Ans5 text/code and Ans6 code from UNIT-2.pdf page 11.',
  },
  {
    id: 28,
    act: 'ANSWER 7',
    time: 'PDF P.12',
    targetMin: 84,
    mode3d: 'list',
    eyebrow: 'PRACTICE SOLUTION · Q7',
    title: 'Ans7: Menu-Driven List Operations Program',
    lead: 'Complete <code>while True</code> menu-driven program supporting Append, Insert, Remove, Display, and Exit.',
    codeBlock: `lst = []
while True:
    print("--- List Operations Menu ---")
    print("1. Append element")
    print("2. Insert element")
    print("3. Remove element")
    print("4. Display list")
    print("5. Exit")
    choice = int(input("Enter your choice: "))
    if choice == 1:
        value = int(input("Enter element to append: "))
        lst.append(value)
    elif choice == 2:
        index = int(input("Enter index position: "))
        value = int(input("Enter element to insert: "))
        lst.insert(index, value)
    elif choice == 3:
        value = int(input("Enter element to remove: "))
        if value in lst:
            lst.remove(value)
        else:
            print("Element not found")
    elif choice == 4:
        print("Current List:", lst)
    elif choice == 5:
        print("Exiting program")
        break
    else:
        print("Invalid choice")`,
    notes: 'Exact Ans7 code from UNIT-2.pdf page 12.',
    deepDive: '<b>Walkthrough:</b> A <code>while True:</code> loop keeps displaying the 5-option menu until the user picks <code>5</code> (which executes <code>break</code>). Notice the defensive check <code>if value in lst:</code> before calling <code>lst.remove(value)</code>—that prevents a <code>ValueError</code> crash when the user tries to remove an element that does not exist!',
  },
  {
    id: 29,
    act: 'ANSWERS 8 & 9',
    time: 'PDF P.12',
    targetMin: 87,
    mode3d: 'student_hub',
    eyebrow: 'PRACTICE SOLUTIONS · Q8 & Q9',
    title: 'Ans8 & Ans9: Frequency & Dict Comprehension',
    columns: [
      {
        title: 'Ans8 · Element Frequency Dictionary',
        code: `lst = [10, 20, 10, 30, 20, 10, 40]
freq = {}

for item in lst:
    if item in freq:
        freq[item] = freq[item] + 1
    else:
        freq[item] = 1

print("List:", lst)
print("Frequency Dictionary:", freq)`,
      },
      {
        title: 'Ans9 · Dictionary Comprehension (Squares)',
        code: `nums = [1, 2, 3, 4, 5]
print("List:", nums)

square_dict = {x: x*x for x in nums}
print("Dictionary (Number : Square):", square_dict)`,
      },
    ],
    output: `# Ans8 output:
List: [10, 20, 10, 30, 20, 10, 40]
Frequency Dictionary: {10: 3, 20: 2, 30: 1, 40: 1}

# Ans9 output:
List: [1, 2, 3, 4, 5]
Dictionary (Number : Square): {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}`,
    notes: 'Exact Ans8 and Ans9 code from UNIT-2.pdf page 12.',
    deepDive: '<b>Walkthrough:</b> <b>Ans8</b> demonstrates the classic <i>frequency-counter pattern</i>: check if <code>item</code> is already a key in <code>freq</code>; if so, increment its count, otherwise initialize it to <code>1</code>. <b>Ans9</b> uses <b>dictionary comprehension</b> <code>{key_expr: val_expr for x in iterable}</code>—the dict cousin of list comprehension from Topic 8!',
  },
  {
    id: 30,
    act: 'ANSWERS 10–12',
    time: 'PDF P.13',
    targetMin: 90,
    mode3d: 'summary',
    eyebrow: 'PRACTICE SOLUTIONS · Q10, Q11 & Q12',
    title: 'Ans10, Ans11 & Ans12: Conceptual Answers',
    cards: [
      {
        badge: 'Ans10',
        title: 'Why can dictionary elements not be accessed using indexing like lists?',
        color: 'cyan',
        text: 'Dictionary elements cannot be accessed using integer indexing like lists because lists are ordered sequences that use positional indices, while dictionaries are unordered that use specific, user-defined keys for data retrieval. Lists are implemented as dynamic arrays. Dictionaries, on the other hand, are implemented as hash tables. This means that when you access a value in a dictionary, Python uses a hash function to quickly find the memory location of the corresponding value. Since elements are accessed through keys rather than ordered indices, numeric indexing such as d[0] is not valid for dictionaries. Therefore, dictionary values must always be accessed using their unique keys, for example d["name"].',
      },
      {
        badge: 'Ans11',
        title: 'What happens if duplicate keys are used in a dictionary?',
        color: 'amber',
        text: 'If duplicate keys are used in a dictionary, no error occurs, but the previous value associated with that key is overwritten by the latest value. The dictionary maintains unique keys, so only the last inserted key-value pair is retained, and earlier entries for that key are discarded. {"a": 1, "a": 2} becomes {"a": 2}',
      },
      {
        badge: 'Ans12',
        title: 'Why is slicing possible in lists and tuples but not in dictionaries?',
        color: 'emerald',
        text: 'Slicing is possible in lists and tuples because they are ordered sequences whose elements are arranged in a specific position and accessed using numerical indices. Since each element has a definite index, Python can easily extract a range of elements using slicing syntax like list[start:stop]. In contrast, dictionaries store data as key–value pairs and elements are accessed using keys rather than numeric indices. Dictionaries are not designed as sequential index-based structures, so there is no concept of positional ranges like in lists or tuples. Therefore, slicing cannot be applied to dictionaries.',
      },
    ],
    callout: 'Note (modern Python accuracy): Since Python 3.7+, dictionaries preserve <b>insertion order</b> when iterating—yet they still do NOT support positional integer indexing (<code>d[0]</code>) or slicing (<code>d[0:2]</code>).',
    notes: 'Exact Ans10, Ans11, and Ans12 verbatim from UNIT-2.pdf page 13.',
  },
];
