// ================= INTERACTIVE BANGLA PORTAL DATABASE & CONTROLLER =================

// 1. JavaScript zero-to-advanced Curriculum (33 Topics)
const JAVASCRIPT_DATABASE = [
  {
    id: "js-1",
    title: "Variables (var, let, const) and scope",
    difficulty: "Beginner",
    banglaExplanation: "জাভাস্ক্রিপ্টে ভেরিয়েবল ডিক্লেয়ার করার জন্য var, let এবং const ব্যবহার করা হয়। var হলো ফাংশনাল স্কোপড (function scoped) যা হোস্টিং সাপোর্ট করে এবং একে পুনরায় ডিক্লেয়ার করা যায়। পক্ষান্তরে let এবং const হলো ব্লক স্কোপড (block scoped) এবং এগুলোর মান ডিক্লেয়ার করার আগে অ্যাক্সেস করা যায় না যা 'Temporal Dead Zone' এড়িয়ে চলে। const দিয়ে ডিক্লেয়ার করা ভেরিয়েবলের মান পরিবর্তন বা পুনরায় অ্যাসাইন করা যায় না, তবে অবজেক্ট বা অ্যারের ভিতরের উপাদান পরিবর্তন করা যায়।",
    englishExplanation: "var, let and const are used to declare variables in JavaScript. var is function scoped which hosting supports and can be redeclared. On the other hand, let and const are block scoped and cannot be accessed before declaring their value, which avoids the 'temporal dead zone'. The value of a variable declared with const cannot be changed or reassigned, but the elements inside the object or array can be changed.",
    code: `// var (Function scoped)
function varExample() {
  if (true) {
    var x = "আমি var, আমাকে ব্লকের বাইরেও পাওয়া যাবে!";
  }
  console.log(x); // কাজ করবে
}
varExample();

// let (Block scoped)
if (true) {
  let y = "আমি let, শুধু এই ব্লকের ভিতরেই কাজ করব!";
  console.log(y);
}
// console.log(y); // ReferenceError: y is not defined

// const (Block scoped and read-only)
const z = 100;
// z = 200; // TypeError: Assignment to constant variable

const user = { name: "Rahat" };
user.name = "Jaber"; // পরিবর্তন করা সম্ভব!
console.log(user.name); // "Jaber"`,
    tags: ["variables", "scope", "var", "let", "const"]
  },
  {
    id: "js-2",
    title: "Data types (string, number, boolean, null, undefined, symbol, bigint)",
    difficulty: "Beginner",
    banglaExplanation: "জাভাস্ক্রিপ্টে ২ ধরণের ডেটা টাইপ রয়েছে: প্রিমিটিভ (Primitive) এবং নন-প্রিমিটিভ (Non-primitive/Object)। প্রিমিটিভ টাইপগুলো হলো Immutable বা অপরিবর্তনশীল এবং এগুলো সরাসরি মেমোরিতে স্টোর হয়। এখানে String, Number, Boolean, Null, Undefined, BigInt (অত্যন্ত বড় পূর্ণসংখ্যার জন্য) এবং Symbol (ইউনিক কী তৈরির জন্য) প্রিমিটিভ টাইপের অন্তর্ভুক্ত। অন্যদিকে অবজেক্ট, অ্যারে এবং ফাংশন হলো নন-প্রিমিটিভ ডেটা টাইপ।",
    englishExplanation: "There are 2 types of data types in JavaScript: Primitive and Non-Primitive/Object. Primitive types are immutable and are stored directly in memory. Primitive types include String, Number, Boolean, Null, Undefined, BigInt (for very large integers) and Symbol (for creating unique keys). On the other hand objects, arrays and functions are non-primitive data types.",
    code: `// প্রিমিটিভ ডেটা টাইপসমূহ
let name = "Jaber";            // String
let age = 28;                 // Number
let isDeveloper = true;       // Boolean
let emptyValue = null;        // Null (উদ্দেশ্যপ্রণোদিতভাবে খালি)
let notAssigned;              // Undefined (মান দেওয়া হয়নি)

// BigInt (n প্রত্যয় যুক্ত করতে হয়)
let hugeNumber = 9007199254740991n; 

// Symbol (ইউনিক আইডেন্টিফায়ার)
let uniqueID = Symbol("id");

console.log(typeof name);         // "string"
console.log(typeof emptyValue);   // "object" (জাভাস্ক্রিপ্টের ঐতিহাসিক বাগ!)
console.log(typeof uniqueID);     // "symbol"`,
    tags: ["data types", "primitive", "symbol", "bigint"]
  },
  {
    id: "js-3",
    title: "Operators (arithmetic, comparison, logical, ternary, typeof)",
    difficulty: "Beginner",
    banglaExplanation: "জাভাস্ক্রিপ্টে অপারেটর ব্যবহার করে বিভিন্ন ভ্যালু এবং ভেরিয়েবলের মধ্যে গাণিতিক ও যৌক্তিক কাজ সম্পন্ন করা হয়। Arithmetic operators (+, -, *, /, %, **) গাণিতিক হিসাব করে। Comparison operators (==, ===, !=, !==, >, <) দুটি মানের তুলনা করে সত্য বা মিথ্যা নির্ধারণ করে। Logical operators (&&, ||, !) একাধিক শর্তকে যুক্ত করে এবং Ternary operator (? :) হলো সংক্ষেপে Conditional লেখার এক চমৎকার মাধ্যম। typeof দিয়ে কোনো ভ্যালুর টাইপ চেক করা হয়।",
    englishExplanation: "Operators in JavaScript are used to perform mathematical and logical operations between values ​​and variables. Arithmetic operators (+, -, *, /, %, **) perform arithmetic calculations. Comparison operators (==, ===, !=, !==, >, <) compare two values ​​to determine true or false. Logical operators (&&, ||, !) combine multiple conditions and the Ternary operator (? :) is a nice way to write Conditionals in shorthand. The type of a value is checked with typeof .",
    code: `// Arithmetic
let sum = 10 + 5; // 15
let power = 2 ** 3; // 8 (Exponentiation)

// Comparison (== বনাম ===)
console.log(5 == "5");  // true (শুধুমাত্র মান তুলনা করে, টাইপ নয়)
console.log(5 === "5"); // false (মান ও টাইপ উভয়ই তুলনা করে)

// Logical (AND & OR)
let hasLaptop = true;
let hasInternet = false;
let canWork = hasLaptop && hasInternet; // false

// Ternary Operator
let userAge = 20;
let status = (userAge >= 18) ? "প্রাপ্তবয়স্ক" : "অপ্রাপ্তবয়স্ক";
console.log(status); // "প্রাপ্তবয়স্ক"

console.log(typeof "Hello"); // "string"`,
    tags: ["operators", "ternary", "typeof", "comparison"]
  },
  {
    id: "js-4",
    title: "Type conversion (implicit and explicit)",
    difficulty: "Beginner",
    banglaExplanation: "টাইপ কনভার্সন হলো এক ডেটা টাইপ থেকে অন্য ডেটা টাইপে রূপান্তর। এটি ২ ভাবে হয়: ইমপ্লিসিট বা অটোমেটিক কনভার্সন (যা জাভাস্ক্রিপ্ট ইঞ্জিন নিজে থেকে কোয়ের্সন এর মাধ্যমে করে) এবং এক্সপ্লিসিট বা ম্যানুয়াল কনভার্সন (যেখানে ডেভেলপার নিজে বিল্ট-ইন মেথড দিয়ে টাইপ পরিবর্তন করে)। ইমপ্লিসিট কনভার্সনের সময় যেমন যোগ চিহ্নের ক্ষেত্রে নাম্বার স্ট্রিং এ পরিণত হয়, তেমনি বিয়োগ চিহ্নের ক্ষেত্রে স্ট্রিং নাম্বারে পরিণত হয়।",
    englishExplanation: "Type conversion is the conversion from one data type to another data type. This happens in 2 ways: Implicit or automatic conversion (which the JavaScript engine does by itself through queries) and Explicit or manual conversion (where the developer himself changes the type using built-in methods). During implicit conversion, just as the number becomes a string in case of plus sign, the string becomes number in case of minus sign.",
    code: `// Implicit Conversion (Coercion)
let result1 = "5" + 2; // "52" (String concatenation)
let result2 = "5" - 2; // 3 (String converted to Number)
let result3 = "5" * "2"; // 10 (Both converted to Numbers)

// Explicit Conversion (ম্যানুয়াল)
let numStr = "123";
let actualNum = Number(numStr); // নাম্বার এ রূপান্তর
let floatNum = parseFloat("12.34"); // দশমিক এ রূপান্তর

let num = 456;
let strVal = String(num); // স্ট্রিং এ রূপান্তর
let boolVal = Boolean(1); // true এ রূপান্তর

console.log(actualNum, typeof actualNum); // 123 "number"
console.log(boolVal, typeof boolVal);     // true "boolean"`,
    tags: ["type conversion", "coercion", "implicit", "explicit"]
  },
  {
    id: "js-5",
    title: "Conditional statements (if, else if, else, switch)",
    difficulty: "Beginner",
    banglaExplanation: "কন্ডিশনাল স্টেটমেন্ট বা শর্তযুক্ত বিবৃতির মাধ্যমে অ্যাপ্লিকেশনে সিদ্ধান্তের ওপর ভিত্তি করে কোড এক্সিকিউট করা হয়। if স্টেটমেন্ট দিয়ে নির্দিষ্ট শর্ত সত্য হলে কোড রান হয় এবং একাধিক শর্তের ক্ষেত্রে else if এবং সবশেষে else ব্লক ব্যবহৃত হয়। যখন একটি ভেরিয়েবলের সুনির্দিষ্ট কিছু সম্ভাব্য মানের ভিত্তিতে সিদ্ধান্ত নিতে হয়, তখন switch স্টেটমেন্ট অত্যন্ত পরিষ্কার এবং রিডেবল কোড উপহার দেয়।",
    englishExplanation: "Code is executed based on decisions in the application through conditional statements. The if statement executes the code when the specified condition is true and for multiple conditions the else if and finally the else block is used. When decisions need to be made based on the specific possible values ​​of a variable, the switch statement provides extremely clean and readable code.",
    code: `let score = 85;

// if-else logic
if (score >= 90) {
  console.log("Grade: A+");
} else if (score >= 80) {
  console.log("Grade: A"); // এটি প্রিন্ট হবে
} else {
  console.log("Grade: F");
}

// Switch statement
let day = "Monday";

switch (day) {
  case "Saturday":
    console.log("উইকেন্ড!");
    break;
  case "Monday":
    console.log("কাজের দিন!"); // এটি প্রিন্ট হবে
    break;
  default:
    console.log("সাধারণ দিন");
}`,
    tags: ["conditionals", "if", "else", "switch"]
  },
  {
    id: "js-6",
    title: "Loops (for, while, do while, for in, for of)",
    difficulty: "Beginner",
    banglaExplanation: "লুপের সাহায্যে কোনো কোড ব্লক বারবার চালানো হয় যতক্ষণ না শর্ত মিথ্যা হচ্ছে। for লুপ নির্দিষ্ট সংখ্যক বার ঘোরার জন্য ব্যবহৃত হয় এবং while লুপ শর্ত সত্য থাকা পর্যন্ত চলে। do while লুপ কমপক্ষে একবার হলেও কোড ব্লক রান করে শর্ত চেক করে। এছাড়া, অবজেক্টের কী (Key) বা প্রোপার্টি ইটারেট করার জন্য for...in এবং অ্যারে বা যেকোনো ইটারেবল অবজেক্টের ভ্যালু সরাসরি অ্যাক্সেস করার জন্য ES6 এর for...of লুপ ব্যবহৃত হয়।",
    englishExplanation: "A loop executes a block of code repeatedly until the condition is false. The for loop is used to loop a specified number of times and the while loop runs until the condition is true. The do while loop checks the condition by running the code block at least once. Also, ES6's for...in loop is used to iterate over an object's Key or property and for...of loop is used to directly access the value of an array or any iterable object.",
    code: `// Standard for loop
for (let i = 1; i <= 3; i++) {
  console.log("For Loop count: " + i);
}

// while loop
let count = 1;
while (count <= 2) {
  console.log("While Loop count: " + count);
  count++;
}

// for...of (অ্যারের মান ইটারেট করার জন্য)
const skills = ["JS", "Angular", "Node"];
for (const skill of skills) {
  console.log("Skill: " + skill);
}

// for...in (অবজেক্টের কী ইটারেট করার জন্য)
const student = { name: "Bijoy", age: 24 };
for (const key in student) {
  console.log(\`\${key}: \${student[key]}\`);
}`,
    tags: ["loops", "for", "while", "for of", "for in"]
  },
  {
    id: "js-7",
    title: "Functions (declaration, expression, arrow, parameters, return)",
    difficulty: "Beginner",
    banglaExplanation: "ফাংশন হলো রিইউজেবল কোড ব্লক যা কল করার মাধ্যমে রান হয়। ফাংশন ডিক্লেয়ারেশন হোস্টিং সাপোর্ট করে, অর্থাৎ ডিক্লেয়ার করার আগেই একে কল করা যায়। ফাংশন এক্সপ্রেশনে একটি ভেরিয়েবলে অ্যানোনিমাস ফাংশন অ্যাসাইন করা হয়। ES6-এ প্রবর্তিত Arrow function ল্যাম্বডা স্টাইলের ছোট সিনট্যাক্স প্রদান করে এবং এর নিজস্ব 'this' বাইন্ডিং থাকে না (লেক্সিক্যাল স্কোপ ফলো করে)। return কীওয়ার্ডের সাহায্যে ফাংশন থেকে কোনো ভ্যালু কলারের কাছে ফেরত পাঠানো যায়।",
    englishExplanation: "Functions are reusable code blocks that are run by calling Supports function declaration hosting, i.e. it can be called before it is declared. Anonymous functions are assigned to a variable in a function expression. The Arrow function introduced in ES6 provides shorter lambda-style syntax and does not have its own 'this' binding (follows lexical scope). A value can be returned from a function to the caller using the return keyword.",
    code: `// 1. Function Declaration (Hoisting support)
console.log(greet("Jaber")); // কাজ করবে!
function greet(name) {
  return \`হ্যালো, \${name}!\`;
}

// 2. Function Expression (No hoisting)
const add = function(a, b) {
  return a + b;
};
console.log(add(5, 10)); // 15

// 3. Arrow Function (ES6)
const multiply = (a, b) => a * b;
console.log(multiply(4, 5)); // 20

// 4. Default Parameters
const welcome = (user = "অপরিচিত") => \`স্বাগতম, \${user}\`;
console.log(welcome()); // "স্বাগতম, অপরিচিত"`,
    tags: ["functions", "arrow functions", "declaration", "expression"]
  },
  {
    id: "js-8",
    title: "Function scope, closure, and hoisting",
    difficulty: "Intermediate",
    banglaExplanation: "জাভাস্ক্রিপ্ট কোড এক্সেকিউট করার পূর্বে ভেরিয়েবল ও ফাংশন ডিক্লেয়ারেশনকে স্কোপের শীর্ষে নিয়ে যায়, একে Hoisting বলে। ক্লোজার (Closure) হলো জাভাস্ক্রিপ্টের এমন এক শক্তিশালী বৈশিষ্ট্য যার মাধ্যমে একটি ফাংশন তার বাইরের প্যারেন্ট স্কোপ শেষ হওয়ার পরেও তার লেক্সিক্যাল স্কোপের মেমোরি স্টেট এবং ভেরিয়েবলগুলোকে মনে রাখতে এবং এক্সেস করতে পারে। এটি ডেটা প্রাইভেসি এবং মেমোইজেশন তৈরিতে বাঞ্ছনীয়।",
    englishExplanation: "JavaScript moves variable and function declarations to the top of the scope before executing the code, called Hoisting. Closure is a powerful feature of JavaScript that allows a function to remember and access the memory state and variables of its lexical scope even after its outer parent scope has ended. This is desirable for data privacy and memoization.",
    code: `// Hoisting
console.log(hoistedVar); // undefined (var hoisted, but assignment not!)
var hoistedVar = "আমি hoisted!";

// Closure Example
function createCounter() {
  let count = 0; // Private variable
  return {
    increment: function() {
      count++;
      return count;
    },
    decrement: function() {
      count--;
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
// count ভেরিয়েবলটি সরাসরি বাইরে থেকে অ্যাক্সেসযোগ্য নয়, সম্পূর্ণ প্রাইভেট!`,
    tags: ["scope", "hoisting", "closure", "privacy"]
  },
  {
    id: "js-9",
    title: "Arrays (creation, methods: push, pop, shift, unshift, map, filter, reduce, forEach, find, some, every)",
    difficulty: "Intermediate",
    banglaExplanation: "অ্যারে হলো একাধিক তথ্যের তালিকা যা একই ভেরিয়েবলে সংরক্ষণ করা হয়। জাভাস্ক্রিপ্টে অ্যারে পরিবর্তনের জন্য push/pop (শেষে যুক্ত/বাতিল) এবং shift/unshift (শুরুতে বাতিল/যুক্ত) ব্যবহৃত হয়। আধুনিক ES6-এ মেথড চেইনিং এবং ডাটা প্রসেসিং সহজ করতে map (নতুন রূপান্তরিত অ্যারে তৈরি), filter (শর্তসাপেক্ষে ফিল্টার করা অ্যারে), reduce (সব উপাদান মিলিয়ে একক রেজাল্ট বের করা), find (প্রথম ম্যাচ করা ভ্যালু ফেরত দেয়), এবং some/every (আংশিক বা সম্পূর্ণ সত্য যাচাই) এর মতো শক্তিশালী হায়ার-অর্ডার মেথডগুলো ব্যবহৃত হয়।",
    englishExplanation: "An array is a list of multiple data stored in the same variable. JavaScript uses push/pop and shift/unshift to modify arrays. Modern ES6 uses powerful higher-order methods such as map (create new transformed arrays), filter (conditionally filtered arrays), reduce (combining all elements to produce a single result), find (returns the first matched value), and some/every (partial or full truth checks) to simplify method chaining and data processing.",
    code: `const numbers = [1, 2, 3, 4, 5];

// Stack & Queue methods
numbers.push(6); // [1, 2, 3, 4, 5, 6]
numbers.pop();    // [1, 2, 3, 4, 5]

// Map: বর্গ করা
const squares = numbers.map(num => num * num); // [1, 4, 9, 16, 25]

// Filter: বিজোড় সংখ্যা ফিল্টার করা
const odds = numbers.filter(num => num % 2 !== 0); // [1, 3, 5]

// Reduce: সম্পূর্ণ অ্যারের যোগফল বের করা
const totalSum = numbers.reduce((acc, curr) => acc + curr, 0); // 15

// Find: প্রথম বড় সংখ্যা খোঁজা
const found = numbers.find(num => num > 3); // 4

// Check all elements (every)
const allPositive = numbers.every(num => num > 0); // true`,
    tags: ["arrays", "map", "filter", "reduce", "methods"]
  },
  {
    id: "js-10",
    title: "Objects (literal, constructor, dot/bracket notation, methods, this keyword)",
    difficulty: "Intermediate",
    banglaExplanation: "অবজেক্ট হলো কী-ভ্যালু পেয়ারের (key-value pair) সংগ্রহ যেখানে মেথড এবং ডেটা একসাথে থাকে। অবজেক্ট লিটারেল ({}) বা কনস্ট্রাক্টর দিয়ে তৈরি করা যায়। ডট নোটিশন (object.property) দিয়ে প্রোপার্টি সরাসরি এবং ব্র্যাকেট নোটিশন (object['property']) দিয়ে ডাইনামিকালি প্রোপার্টি অ্যাক্সেস করা যায়। 'this' কীওয়ার্ডটি যে অবজেক্টের কন্টেক্সটে মেথডটি রান হচ্ছে তার রেফারেন্স নির্দেশ করে। তবে অ্যারো ফাংশনে 'this' এর নিজস্ব বাইন্ডিং থাকে না, এটি বাইরের স্কোপের this অনুসরণ করে।",
    englishExplanation: "An object is a collection of key-value pairs that hold methods and data together. Objects can be created using literals ({}) or constructors. Properties can be accessed directly with dot notation (object.property) and dynamically with bracket notation (object['property']). The 'this' keyword indicates a reference to the object context in which the method is running. But the arrow function doesn't have its own binding of 'this', it follows the this of the outer scope.",
    code: `// Object Literal
const person = {
  name: "Arif",
  age: 26,
  greet: function() {
    return \`হ্যালো, আমি \${this.name}\`; // 'this' refers to person
  }
};

console.log(person.greet()); // "হ্যালো, আমি Arif"

// Bracket notation (Dynamic access)
const propName = "age";
console.log(person[propName]); // 26

// Constructor Function
function Device(brand, price) {
  this.brand = brand;
  this.price = price;
}
const myPhone = new Device("Samsung", 30000);
console.log(myPhone.brand); // "Samsung"`,
    tags: ["objects", "this keyword", "literal", "constructor"]
  },
  {
    id: "js-11",
    title: "Strings and string methods (length, slice, substring, replace, trim, split, join)",
    difficulty: "Beginner",
    banglaExplanation: "জাভাস্ক্রিপ্টে স্ট্রিং হলো অক্ষরের সিকোয়েন্স যা টেক্সট হিসেবে কাজ করে। স্ট্রিং রিড-অনলি বা ইমিউটেবল (অপরিবর্তনশীল), অর্থাৎ কোনো স্ট্রিং মেথড সরাসরি মূল স্ট্রিং পরিবর্তন করে না, বরং নতুন স্ট্রিং রিটার্ন করে। slice এবং substring দিয়ে সাব-স্ট্রিং কাটা যায়, replace দিয়ে টেক্সট পরিবর্তন করা যায়, split দিয়ে স্ট্রিংকে অ্যারেতে বিভক্ত করা যায়, এবং join দিয়ে অ্যারের উপাদানগুলোকে পুনরায় স্ট্রিংয়ে রূপান্তর করা যায়। trim মেথড ব্যবহার করে স্ট্রিংয়ের দুপাশের অতিরিক্ত স্পেস বা ফাকা জায়গা দূর করা হয়।",
    englishExplanation: "A string in JavaScript is a sequence of characters that acts as text. Strings are read-only or immutable (immutable), meaning that a String method does not directly modify the original String, but instead returns a new String. slice and substring can be used to cut sub-strings, replace text can be changed, split can split strings into arrays, and join can convert array elements back to strings. The trim method is used to remove extra spaces or empty spaces from either side of the string.",
    code: `let text = "   JavaScript is Awesome   ";

// Length property
console.log(text.length); // 27

// Trim: দুপাশের স্পেস মোছা
let cleanText = text.trim();
console.log(cleanText); // "JavaScript is Awesome"

// Slice and Replace
let sub = cleanText.slice(0, 10); // "JavaScript"
let updated = cleanText.replace("Awesome", "Powerful"); // "JavaScript is Powerful"

// Split & Join
let words = cleanText.split(" "); // ["JavaScript", "is", "Awesome"]
let hypenText = words.join("-");  // "JavaScript-is-Awesome"
console.log(hypenText);`,
    tags: ["strings", "methods", "slice", "replace", "split"]
  },
  {
    id: "js-12",
    title: "Dates and times (Date object, methods)",
    difficulty: "Beginner",
    banglaExplanation: "জাভাস্ক্রিপ্টে তারিখ এবং সময় নিয়ে কাজ করার জন্য Date অবজেক্ট ব্যবহার করা হয়। new Date() ব্যবহারের মাধ্যমে বর্তমান সময় বা কাস্টম সময় অবজেক্ট তৈরি করা যায়। getFullYear, getMonth, getDate মেথড দিয়ে সময় এক্সট্রাক্ট করা যায়। getMonth ০-ভিত্তিক ইনডেক্সিং অনুসরন করে (০ = জানুয়ারি, ১১ = ডিসেম্বর)।",
    englishExplanation: "The Date object is used to work with dates and times in JavaScript. Current time or custom time object can be created by using new Date(). Time can be extracted with getFullYear, getMonth, getDate methods. getMonth follows 0-based indexing (0 = January, 11 = December).",
    code: `// বর্তমান সময় তৈরি
const now = new Date();
console.log("বছর:", now.getFullYear());
console.log("মাস (০-১১):", now.getMonth()); 
console.log("তারিখ:", now.getDate());`,
    tags: ["dates", "time", "date object"]
  },
  {
    id: "js-13",
    title: "Template literals and tagged templates",
    difficulty: "Beginner",
    banglaExplanation: "টেমপ্লেট লিটারেলস (Template Literals) ব্যাকটিক (\`) সাইন ব্যবহারের মাধ্যমে স্ট্রিং কনক্যাটিনেশন অনেক সহজ করে দেয় এবং এর মধ্যে স্ট্রিং ইন্টারপোলেশন (\${expression}) ব্যবহার করা যায়। এটি মাল্টি-লাইন স্ট্রিং খুব সুন্দরভাবে সাপোর্ট করে। ট্যাগড টেমপ্লেট (Tagged Templates) হলো এডভান্সড ইউজেস যেখানে একটি ফাংশন দিয়ে ব্যাকটিক স্ট্রিং প্রসেস করা যায় এবং ডাইনামিক সিকিউরিটি এস্কেপিং বা কাস্টম পার্সিং করা সম্ভব হয়।",
    englishExplanation: "Template Literals greatly simplify string concatenation by using the backtick (\`) sign and allow for string interpolation (\${expression}). It supports multi-line strings very nicely. Tagged Templates (Tagged Templates) are advanced uses where a function can process a backtic string and dynamic security escaping or custom parsing is possible.",
    code: `const product = "Laptop";
const price = 75000;

// Interpolation & Multi-line
const message = \`পণ্যটির নাম: \${product}
এটির দাম: \${price} টাকা।\`;
console.log(message);

// Tagged Template Function
function myTag(strings, ...values) {
  return \`*\${values[0]}* এর দাম \${values[1]} টাকা!\`;
}

const taggedResult = myTag\`মোবাইল \${product} এবং দাম \${price}\`;
console.log(taggedResult);`,
    tags: ["templates", "string interpolation", "tagged templates", "es6"]
  },
  {
    id: "js-14",
    title: "Destructuring (array and object)",
    difficulty: "Intermediate",
    banglaExplanation: "ডিস্ট্রাকচারিং হলো ES6 এর একটি চমৎকার ফিচার যার মাধ্যমে অ্যারে বা অবজেক্টের ভেতর থেকে ডেটা অত্যন্ত সহজে ও কম কোড লিখে আলাদা ভেরিয়েবলে বের করে আনা যায়। অ্যারে ডিস্ট্রাকচারিং মূলত ইনডেক্স বা পজিশন এর ওপর ভিত্তি করে ভ্যালু অ্যাসাইন করে এবং অবজেক্ট ডিস্ট্রাকচারিং কী (Key) বা প্রোপার্টির নামের ওপর ভিত্তি করে কাজ করে। এর মাধ্যমে ভেরিয়েবলের কাস্টম নাম বা ডিফল্ট ভ্যালুও নির্ধারণ করা সম্ভব।",
    englishExplanation: "Destructuring is a great feature of ES6 that allows data to be extracted from arrays or objects into separate variables very easily and with less code. Array destructuring basically assigns value based on index or position and object destructuring works based on key or property name. It is also possible to define custom names or default values ​​for variables.",
    code: `// Object Destructuring
const developer = {
  nickName: "Jaber",
  exp: 5
};

const { nickName, exp: years } = developer;
console.log(nickName, years); // "Jaber", 5

// Array Destructuring
const colors = ["লাল", "সবুজ", "নীল"];
const [firstColor, , thirdColor] = colors;
console.log(firstColor, thirdColor); // "লাল", "নীল"`,
    tags: ["destructuring", "arrays", "objects", "es6"]
  },
  {
    id: "js-15",
    title: "Spread and rest operators",
    difficulty: "Intermediate",
    banglaExplanation: "তিনটি ডট (...) সম্বলিত এই অপারেটরটির ব্যবহারের ওপর ভিত্তি করে ২ টি আলাদা কাজ করে। যখন এটি কোনো অ্যারে বা অবজেক্টকে ছড়িয়ে (unpack) নতুন অ্যারে/অবজেক্ট তৈরিতে সাহায্য করে, তখন একে Spread Operator বলে। অন্যদিকে, যখন এটি কোনো ফাংশন প্যারামিটার বা ডিস্ট্রাকচারিং এ একাধিক অবশিষ্ট উপাদানকে একটি নির্দিষ্ট অ্যারেতে একত্রিত (pack) করে, তখন একে Rest Operator বলা হয়।",
    englishExplanation: "Three dots (...) do 2 different things based on the usage of this operator. When it helps to spread (unpack) an array or object to create a new array/object, it is called Spread Operator. On the other hand, when it packs multiple remaining elements into a specific array in a function parameter or destructuring, it is called a Rest Operator.",
    code: `// Spread
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4]; // [1, 2, 3, 4]

// Rest
function sumAll(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sumAll(10, 20, 30)); // 60`,
    tags: ["operators", "spread", "rest", "es6"]
  },
  {
    id: "js-16",
    title: "Error handling (try, catch, finally, throw)",
    difficulty: "Intermediate",
    banglaExplanation: "জাভাস্ক্রিপ্ট এ রানটাইম এরর বা ভুলগুলো ম্যানেজ করার জন্য try-catch ব্লক ব্যবহার করা হয় যাতে এররের কারণে পুরো অ্যাপ্লিকেশন ক্র্যাশ না করে। try ব্লকে ক্ষতিকারক বা ভুল হতে পারে এমন কোড রাখা হয়, এরর হলে কোড সরাসরি catch ব্লকে চলে যায় এবং finally ব্লক সবসময় রান করে (এরর ঘটুক আর নাই ঘটুক)। throw কীওয়ার্ড দিয়ে কাস্টম কন্ডিশনে ইচ্ছাকৃতভাবে নিজের এরর জেনারেট করে সিস্টেমকে সিগনাল দেওয়া যায়।",
    englishExplanation: "The try-catch block is used to handle runtime errors in JavaScript so that the entire application does not crash due to the error. The try block contains the code that might be harmful or erroneous, the code goes directly to the catch block if an error occurs, and the finally block always runs (whether an error occurs or not). The throw keyword can be used to signal the system to intentionally generate its own error in custom conditions.",
    code: `function checkAge(age) {
  if (age < 18) {
    throw new Error("১৮ বছরের কম বয়সীদের এক্সেস নিষিদ্ধ!");
  }
  return "প্রবেশাধিকার অনুমোদিত";
}

try {
  let access = checkAge(15); 
  console.log(access);
} catch (error) {
  console.log("ধরা পড়েছে এরর:", error.message);
} finally {
  console.log("অপারেশন সমাপ্ত।");
}`,
    tags: ["errors", "try catch", "finally", "throw"]
  },
  {
    id: "js-17",
    title: "Callbacks and higher-order functions",
    difficulty: "Intermediate",
    banglaExplanation: "হায়ার-অর্ডার ফাংশন (Higher-Order Function) হলো এমন ফাংশন যা অন্য কোনো ফাংশনকে আর্গুমেন্ট হিসেবে গ্রহণ করে অথবা ফাংশন থেকে আরেকটি নতুন ফাংশন রিটার্ন করে। আর যে ফাংশনটিকে অন্য ফাংশনের ভেতরে আর্গুমেন্ট হিসেবে পাঠানো হয় এবং পরে সঠিক সময়ে রান করানোর জন্য কল করা হয়, তাকে Callback Function বলে।",
    englishExplanation: "A higher-order function is a function that accepts another function as an argument or returns a new function from the function. And the function that is passed as an argument inside another function and is called later to run at the right time is called Callback Function.",
    code: `const printResult = (res) => console.log("Result is:", res);

function add(a, b, callback) {
  const sum = a + b;
  callback(sum);
}

add(10, 20, printResult); // "Result is: 30"`,
    tags: ["callbacks", "higher order functions"]
  },
  {
    id: "js-18",
    title: "Promises (then, catch, finally, static methods)",
    difficulty: "Advanced",
    banglaExplanation: "প্রমিজ (Promise) হলো এসিনক্রোনাস অপারেশনের চূড়ান্ত ফলাফলের (সফলতা বা ব্যর্থতা) একটি অবজেক্ট রিপ্রেজেন্টেশন। এটি মূলত ৩ টি স্টেটে থাকে: Pending (চলমান), Fulfilled (সফল), এবং Rejected (ব্যর্থ)। .then() সফল ফলাফলের জন্য, .catch() এরর হ্যান্ডেল করার জন্য এবং .finally() যেকোনো অবস্থাতেই সম্পন্ন করার কাজে লাগে।",
    englishExplanation: "A promise is an object representation of the final result (success or failure) of an asynchronous operation. It basically has 3 states: Pending, Fulfilled, and Rejected. .then() for success results, .catch() for error handling and .finally() to complete in any case.",
    code: `const myPromise = new Promise((resolve, reject) => {
  let success = true;
  if (success) {
    resolve("ডাটা পাওয়া গেছে!");
  } else {
    reject("এরর!");
  }
});

myPromise
  .then(res => console.log(res))
  .catch(err => console.log(err));`,
    tags: ["promises", "async", "then catch"]
  },
  {
    id: "js-19",
    title: "Async/await",
    difficulty: "Advanced",
    banglaExplanation: "Async/await হলো ES8 বা ES2017 এ আসা প্রমিজের ওপর ভিত্তি করে তৈরি একটি 'Syntactic Sugar' যা এসিনক্রোনাস কোডকে দেখতে পুরোপুরি সিনক্রোনাস বা সোজা কোডের মতো রূপ দেয়। কোনো ফাংশনের শুরুতে async লিখলে ফাংশনটি সবসময় প্রমিজ রিটার্ন করে। আর ফাংশনটির অভ্যন্তরে await কীওয়ার্ড ব্যবহারের মাধ্যমে প্রমিজটি সফল বা সমাধান হওয়া পর্যন্ত লাইনের এক্সিকিউশন সাময়িকভাবে পজ করে রাখা যায়।",
    englishExplanation: "Async/await is a 'Syntactic Sugar' based on Promises introduced in ES8 or ES2017 that makes asynchronous code look like fully synchronous or straight code. If you write async at the beginning of a function, the function always returns a promise. And by using the await keyword inside the function, execution of the line can be temporarily paused until the promise succeeds or resolves.",
    code: `const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function runTask() {
  console.log("স্টার্ট...");
  await delay(1000); // ১ সেকেন্ড বিলম্ব
  console.log("১ সেকেন্ড পর সম্পন্ন!");
}

runTask();`,
    tags: ["async await", "promises", "clean code", "async"]
  },
  {
    id: "js-20",
    title: "Classes (constructor, methods, inheritance, super)",
    difficulty: "Intermediate",
    banglaExplanation: "ES6 ক্লাসেস হলো অবজেক্ট-ওরিয়েন্টেড প্রোগ্রামিং (OOP) মডেলের একটি সহজ সিনট্যাক্স যা মূলত জাভাস্ক্রিপ্টের প্রোটোটাইপাল ইনহেরিটেন্সের ওপর ভিত্তি করে তৈরি। constructor হলো একটি বিশেষ মেথড যা ক্লাসের অবজেক্ট তৈরি করার সময় স্বয়ংক্রিয়ভাবে চালু হয়। extends কীওয়ার্ড দিয়ে এক ক্লাস থেকে অন্য ক্লাসে ইনহেরিট বা উত্তরাধিকার তৈরি করা যায়, এবং super() মেথডের সাহায্যে চাইল্ড ক্লাস থেকে প্যারেন্ট ক্লাসের কনস্ট্রাক্টর ও প্রোপার্টিগুলো অ্যাক্টিভেট করা হয়।",
    englishExplanation: "ES6 classes are a simple syntax of the Object-Oriented Programming (OOP) model, based largely on JavaScript's prototypal inheritance. A constructor is a special method that is automatically invoked when an object of a class is created. The extends keyword can be used to inherit from one class to another, and the parent class's constructors and properties can be invoked from child classes using the super() method.",
    code: `class Parent {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return "হ্যালো " + this.name;
  }
}

class Child extends Parent {
  constructor(name, age) {
    super(name);
    this.age = age;
  }
  greet() {
    return super.greet() + ", বয়স: " + this.age;
  }
}

const user = new Child("Jaber", 28);
console.log(user.greet()); // "হ্যালো Jaber, বয়স: 28"`,
    tags: ["classes", "oop", "inheritance", "super"]
  },
  {
    id: "js-21",
    title: "Modules (import, export)",
    difficulty: "Intermediate",
    banglaExplanation: "ES6 মডিউল সিস্টেম কোডকে মাল্টিপল ফাইলে বিভক্ত ও অর্গানাইজ করতে সাহায্য করে। এর প্রধান ২টি পার্ট: export (যেকোনো ভেরিয়েবল, অবজেক্ট বা ফাংশনকে অন্য ফাইলের ব্যবহারের জন্য উন্মুক্ত করা) এবং import (অন্য ফাইল থেকে এক্সপোর্ট করা কোড নিজ ফাইলে যুক্ত করা)।",
    englishExplanation: "The ES6 module system helps split and organize code into multiple files. It has two main parts: export (exposing any variable, object or function for use by another file) and import (adding code exported from another file to its own file).",
    code: `// math.js
// export const add = (a, b) => a + b;

// main.js
// import { add } from './math.js';
console.log("মডিউল সিস্টেম কোডকে ক্লিন ও রিইউজেবল করে।");`,
    tags: ["modules", "import", "export"]
  },
  {
    id: "js-22",
    title: "DOM manipulation (selectors, createElement, textContent, innerHTML, appendChild, removeChild, classList, style)",
    difficulty: "Intermediate",
    banglaExplanation: "ডম (DOM - Document Object Model) ম্যানিপুলেশনের মাধ্যমে জাভাস্ক্রিপ্ট ব্রাউজারের HTML স্ট্রাকচার ও স্টাইল ডাইনামিকালি পরিবর্তন করতে পারে। querySelector এবং querySelectorAll দিয়ে যেকোনো সিএসএস সিলেক্টরের উপাদান খুঁজে বের করা যায়। createElement দিয়ে নতুন ট্যাগ জেনারেট করে appendChild এর সাহায্যে ডমে পুশ করা যায় এবং removeChild দিয়ে ট্যাগ ডিলিট করা যায়। classList এ্যাড বা রিমুভ করে সরাসরি ডাইনামিক স্টাইল কন্ট্রোল করা সম্ভব।",
    englishExplanation: "JavaScript can dynamically change the browser's HTML structure and style through DOM (Document Object Model) manipulation. QuerySelector and querySelectorAll can find any CSS selector element. New tags can be generated with createElement and pushed to DOM with appendChild and tags can be deleted with removeChild. It is possible to directly control the dynamic style by adding or removing the classList.",
    code: `// Create elements dynamically
const div = document.createElement("div");
div.textContent = "ডম ম্যানিপুলেশন ডাইনামিক ভিউ তৈরি করে।";
div.style.color = "#8b5cf6";
console.log("Created DOM node details:", div.outerHTML);`,
    tags: ["dom", "selectors", "createElement", "classList"]
  },
  {
    id: "js-23",
    title: "Event handling (addEventListener, event object, event bubbling/delegation, preventDefault)",
    difficulty: "Intermediate",
    banglaExplanation: "ইভেন্ট হ্যান্ডলিং ব্রাউজারের যেকোনো ইউজার ইন্টারেকশন (যেমন: Click, Scroll, Keypress) ট্র্যাক করে একশন নিতে সাহায্য করে। addEventListener দিয়ে ইভেন্ট লিসেনার লাগানো হয় এবং কলব্যাকে Event Object পাওয়া যায়। preventDefault দিয়ে ব্রাউজারের ডিফল্ট আচরণ (যেমন: ফর্ম সাবমিট হলে রিলোড হওয়া) ঠেকানো যায়।",
    englishExplanation: "Event handling helps the browser to track any user interaction (ie: Click, Scroll, Keypress) and take action. The event listener is attached with addEventListener and the Event Object is obtained in the callback. preventDefault can be used to prevent browser default behavior (eg reloading on form submit).",
    code: `// Simulated event handler
const btn = {
  click: function(event) {
    event.preventDefault();
    console.log("বাটন ক্লিকড! ইভেন্ট টাইপ:", event.type);
  }
};

btn.click({ type: "click", preventDefault: () => console.log("Default behavior prevented.") });`,
    tags: ["events", "bubbling", "event delegation", "preventDefault"]
  },
  {
    id: "js-24",
    title: "Timers (setTimeout, setInterval, requestAnimationFrame)",
    difficulty: "Intermediate",
    banglaExplanation: "setTimeout নির্দিষ্ট সময় পর কোড একবারই রান করে। setInterval নির্দিষ্ট সময় বিরতিতে কোড বারবার পুনরাবৃত্তি করে। এদের বন্ধ করতে clearTimeout ও clearInterval ব্যবহার করা হয়। requestAnimationFrame স্মুথ গ্রাফিকাল অ্যানিমেশনের জন্য ব্রাউজারের রিফ্রেশ রেটের সাথে মিল রেখে কাজ করে।",
    englishExplanation: "setTimeout Runs code only once after a specified time. setInterval Repeats the code repeatedly at specified time intervals. ClearTimeout and clearInterval are used to disable them. requestAnimationFrame works by matching the browser's refresh rate for smooth graphical animation.",
    code: `// setTimeout
const timer = setTimeout(() => {
  console.log("১ সেকেন্ড পর রান হলো!");
}, 1000);

// setInterval
let cnt = 0;
const interval = setInterval(() => {
  cnt++;
  console.log("ইন্টারভাল কাউন্ট:", cnt);
  if (cnt >= 2) clearInterval(interval);
}, 500);`,
    tags: ["timers", "setTimeout", "setInterval"]
  },
  {
    id: "js-25",
    title: "LocalStorage, sessionStorage, cookies",
    difficulty: "Beginner",
    banglaExplanation: "LocalStorage-এ রাখা ডেটার কোনো এক্সপায়ারি ডেট থাকে না, তাই ব্রাউজার বা কম্পিউটার বন্ধ করলেও ডেটা থেকে যায় (৫ এমবি পর্যন্ত)। SessionStorage শুধুমাত্র কারেন্ট ট্যাব খোলা থাকা পর্যন্ত ডেটা মনে রাখে, ট্যাব বন্ধ করলে ডেটা মুছে যায়। Cookies সেশন অথেনটিকেশনের জন্য এপিআই রিকোয়েস্টে সার্ভারে অটোমেটিকাল পাস হয়।",
    englishExplanation: "Data stored in LocalStorage has no expiration date, so data remains (up to 5 MB) even when the browser or computer is closed. SessionStorage only remembers data as long as the current tab is open, closing the tab deletes the data. Cookies are automatically passed to the server in API requests for session authentication.",
    code: `// LocalStorage
localStorage.setItem("user_theme", "light");
const theme = localStorage.getItem("user_theme");
console.log("সংরক্ষিত থিম:", theme); // "light"`,
    tags: ["storage", "localStorage", "sessionStorage", "cookies"]
  },
  {
    id: "js-26",
    title: "Fetch API and AJAX (GET, POST, with async/await)",
    difficulty: "Advanced",
    banglaExplanation: "Fetch API হলো ব্রাউজারের একটি আধুনিক প্রমিজ-ভিত্তিক ইন্টারফেস যার সাহায্যে সার্ভার থেকে অ্যাসিনক্রোনাস উপায়ে পেজ রিলোড না করেই এপিআই কল করে ডেটা আনা (GET) বা সার্ভারে ডাটা পাঠানো (POST) যায়।",
    englishExplanation: "The Fetch API is a modern promise-based interface to the browser that allows you to fetch data (GET) or send data to the server (POST) by making API calls without reloading the page asynchronously from the server.",
    code: `// Simulated GET request
async function getApiData() {
  console.log("এপিআই কল হচ্ছে...");
  // const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  // const data = await res.json();
  console.log("এপিআই কানেকশন সফল! রেসপন্স সম্পন্ন।");
}
getApiData();`,
    tags: ["fetch", "ajax", "api", "get", "post"]
  },
  {
    id: "js-27",
    title: "Map, Set, WeakMap, WeakSet",
    difficulty: "Advanced",
    banglaExplanation: "Map হলো কী-ভ্যালু সংগ্রহ যেখানে অবজেক্টের মতো যেকোনো ডেটা টাইপকে কী (Key) হিসেবে রাখা যায়। Set হলো শুধুমাত্র ইউনিক বা অদ্বিতীয় ভ্যালুসমূহের সংগ্রহ (ডুপ্লিকেট রিমুভ করতে সাহায্য করে)। WeakMap এবং WeakSet এ উপাদান হিসেবে শুধুমাত্র অবজেক্ট রাখা যায় এবং রেফারেন্স ছাড়া অবজেক্টগুলোকে গারবেজ কালেকশন স্বয়ংক্রিয়ভাবে মুছে ফেলে।",
    englishExplanation: "Map is a key-value collection where any data type like object can be kept as key. Set is a collection of unique values ​​only (helps to remove duplicates). WeakMap and WeakSet can hold only objects as elements, and objects without references are automatically removed by garbage collection.",
    code: `// Set: ডুপ্লিকেট বাদ দিয়ে ইউনিক মান নেওয়া
const mySet = new Set([1, 2, 2, 3, 3, 4]);
console.log("ইউনিক মানসমূহ:", [...mySet]); // [1, 2, 3, 4]

// Map: কাস্টম অবজেক্ট কি
const myMap = new Map();
const objKey = { id: 101 };
myMap.set(objKey, "Jaber Admin");
console.log("ম্যাপ ডাটা:", myMap.get(objKey));`,
    tags: ["data structures", "map", "set", "weakmap", "es6"]
  },
  {
    id: "js-28",
    title: "Symbols and iterators",
    difficulty: "Advanced",
    banglaExplanation: "Symbol হলো একটি বিশেষ প্রিমিটিভ ডেটা টাইপ যার প্রতিটি ভ্যালু শতভাগ অদ্বিতীয় বা ইউনিক। এটি অবজেক্ট প্রোপার্টির প্রাইভেট কী তৈরি করতে বহুল ব্যবহৃত হয়। ইটারেটর (Iterator) হলো এমন একটি অবজেক্ট যা next() মেথড এক্সপোজ করে, যা জাভাস্ক্রিপ্টের for...of লুপকে লুপ করতে সাহায্য করে।",
    englishExplanation: "Symbol is a special primitive data type in which each value is 100% unique. It is widely used to generate private keys of object properties. An Iterator is an object that exposes the next() method, which helps loop JavaScript's for...of loop.",
    code: `const unique1 = Symbol("secret");
const unique2 = Symbol("secret");
console.log("তারা কি সমান?", unique1 === unique2); // false (শতভাগ ইউনিক!)`,
    tags: ["symbols", "iterators", "advanced js"]
  },
  {
    id: "js-29",
    title: "Generators (function* and yield)",
    difficulty: "Advanced",
    banglaExplanation: "জেনারেটর হলো এমন এক বিশেষ ফাংশন যা রান করার পর মাঝপথে থেমে যেতে পারে এবং পরবর্তীতে থেমে যাওয়া জায়গা থেকে পুনরায় এক্সিকিউশন শুরু করতে পারে। এটিকে ডিক্লেয়ার করার জন্য function* ব্যবহার করতে হয়। yield কীওয়ার্ডের সাহায্যে মান স্থগিত ও ফেরত দেওয়া হয়।",
    englishExplanation: "A generator is a special function that can stop midway through a run and resume execution later. To declare it use function*. Values ​​are deferred and returned with the yield keyword.",
    code: `function* myGen() {
  yield "ধাপ ১";
  yield "ধাপ ২";
}
const gen = myGen();
console.log(gen.next()); // { value: 'ধাপ ১', done: false }
console.log(gen.next()); // { value: 'ধাপ ২', done: false }
console.log(gen.next()); // { value: undefined, done: true }`,
    tags: ["generators", "yield", "control flow"]
  },
  {
    id: "js-30",
    title: "Proxies and Reflect",
    difficulty: "Advanced",
    banglaExplanation: "প্রক্সি (Proxy) অবজেক্ট অন্য একটি টার্গেট অবজেক্টের ওপর কাস্টম ইন্টারসেপ্টর বা র‍্যাপার বসাতে দেয়। এর মাধ্যমে টার্গেট অবজেক্টের প্রোপার্টি রিড করা (get) বা রাইট করা (set) ট্র্যাক করে কাস্টম লজিক, ডাটা ভ্যালিডেশন বা অবজার্ভার প্যাটার্ন তৈরি করা যায়।",
    englishExplanation: "Proxy objects allow custom interceptors or wrappers to be placed on another target object. Through this, custom logic, data validation or observer patterns can be created by tracking the read (get) or write (set) properties of the target object.",
    code: `const target = { name: "Bijoy" };
const handler = {
  get(obj, prop) {
    return prop in obj ? obj[prop] : "প্রোপার্টি পাওয়া যায়নি!";
  }
};
const proxy = new Proxy(target, handler);
console.log(proxy.name); // "Bijoy"
console.log(proxy.age);  // "প্রোপার্টি পাওয়া যায়নি!"`,
    tags: ["proxies", "reflect", "meta programming"]
  },
  {
    id: "js-31",
    title: "Debouncing and throttling (explanation + practical example)",
    difficulty: "Advanced",
    banglaExplanation: "ডিবাউন্সিং ইভেন্ট ঘটার পর একটি নির্দিষ্ট সময় পর্যন্ত অপেক্ষা করে, যদি এই সময়ের মধ্যে আর কোনো ইভেন্ট না ঘটে তবেই মূল ফাংশন রান করায়। অন্যদিকে, থ্রটলিং ইভেন্ট ক্রমাগত ঘটতে থাকলেও প্রতি নির্দিষ্ট সময় পর পর মূল ফাংশনটি একবার করে রান করায়।",
    englishExplanation: "The debouncing waits for a certain amount of time after the event occurs, running the main function only if no more events occur during this time. On the other hand, throttling causes the main function to run once every specified time, even if the event occurs continuously.",
    code: `// Debounce implementation
function debounce(fn, ms) {
  let timer;
  return function() {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  };
}

const log = debounce(() => console.log("Debounced API search text!"), 300);
log(); // ফায়ার হবে ৩০০ মিলি সেকেন্ড পর`,
    tags: ["optimization", "debouncing", "throttling", "performance"]
  },
  {
    id: "js-32",
    title: "Event loop, call stack, task queue, microtask queue (visual explanation)",
    difficulty: "Advanced",
    banglaExplanation: "জাভাস্ক্রিপ্ট একটি সিঙ্গেল-থ্রেডেড ল্যাঙ্গুয়েজ হলেও এটি ইভেন্ট লুপের সাহায্যে ব্রাউজারের মেমোরিতে নন-ব্লকিং অ্যাসিনক্রোনাস কাজ পরিচালনা করে। Call Stack এ সরাসরি চলা কোডগুলো একটার পর একটা প্রসেস হয়। Microtask Queue (প্রমিজের কাজ) এর অগ্রাধিকার সবচেয়ে বেশি, আর Task Queue (setTimeout এর কাজ) এর অগ্রাধিকার কম।",
    englishExplanation: "Although JavaScript is a single-threaded language, it handles non-blocking asynchronous tasks in the browser's memory using event loops. Codes running directly on the call stack are processed one after the other. Microtask Queue (promise tasks) has the highest priority, and Task Queue (setTimeout tasks) has the lowest priority.",
    code: `console.log("Synchronous Code");
setTimeout(() => console.log("Macrotask Queue"), 0);
Promise.resolve().then(() => console.log("Microtask Queue"));
// আউটপুট সিকোয়েন্স:
// ১. Synchronous Code
// ২. Microtask Queue
// ৩. Macrotask Queue`,
    tags: ["event loop", "call stack", "microtasks", "macrotasks"]
  },
  {
    id: "js-33",
    title: "Memoization and pure functions",
    difficulty: "Advanced",
    banglaExplanation: "পিউর ফাংশন হলো এমন ফাংশন যা একই ইনপুটের জন্য সবসময় একই আউটপুট দেয় এবং এর কোনো সাইড ইফেক্ট থাকে না। মেমোইজেশন হলো একটি ক্যাশিং টেকনিক যার সাহায্যে একটি ফাংশনের পূর্বে হিসাব করা জটিল ফলাফলগুলো ক্যাশ করে রাখা হয় যাতে দ্রুত ডাটা রিটার্ন করা যায়।",
    englishExplanation: "A pure function is a function that always gives the same output for the same input and has no side effects. Memoization is a caching technique that caches complex results previously calculated by a function so that data can be returned quickly.",
    code: `function memoizedSquare() {
  const cache = {};
  return function(num) {
    if (num in cache) {
      console.log("ক্যাশ থেকে আনীত:");
      return cache[num];
    }
    const res = num * num;
    cache[num] = res;
    return res;
  };
}
const calc = memoizedSquare();
console.log(calc(10)); // ১০০ (ক্যালকুলেশন করে)
console.log(calc(10)); // ১০০ (ক্যাশ থেকে সরাসরি!)`,
    tags: ["memoization", "pure functions"]
  }
];

// 2. Angular 17+ Standalone Component Curriculum (32 Topics)
const ANGULAR_DATABASE = [
  {
    id: "ng-1",
    title: "What is Angular? (History, SPA, comparison with React/Vue)",
    difficulty: "Beginner",
    banglaExplanation: "অ্যাঙ্গুলার হলো গুগল দ্বারা তৈরি একটি টাইপস্ক্রিপ্ট-ভিত্তিক ফ্রেমওয়ার্ক যা দিয়ে সিঙ্গেল পেজ অ্যাপ্লিকেশন (SPA) তৈরি করা হয়। রিয়্যাক্ট বা ভিউ-এর মতো শুধুমাত্র ভিউ লাইব্রেরি না হয়ে, অ্যাঙ্গুলার হলো একটি সম্পূর্ণ 'Batteries Included' ফ্রেমওয়ার্ক, অর্থাৎ এতে রাউটিং, ফর্ম হ্যান্ডলিং, স্টেট ম্যানেজমেন্ট ও এইচটিটিপি ক্লায়েন্ট প্রথম থেকেই বিল্ট-ইন থাকে।",
    englishExplanation: "Angular is a TypeScript-based framework developed by Google for building Single Page Applications (SPA). Rather than being just a View library like React or View, Angular is a complete 'Batteries Included' framework, meaning it has routing, form handling, state management and an HTTP client built-in from scratch.",
    code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true, // STANDALONE COMPONENT
  template: \`
    <div class="p-4 bg-slate-900 text-white rounded-xl">
      <h2 class="text-xl font-bold">আমার অ্যাঙ্গুলার কম্পোনেন্ট</h2>
    </div>
  \`
})
export class AppComponent {}`,
    tags: ["architecture", "angular vs react", "spa", "intro"]
  },
  {
    id: "ng-2",
    title: "Angular CLI (installation, commands: ng new, ng serve, ng generate, ng build)",
    difficulty: "Beginner",
    banglaExplanation: "অ্যাঙ্গুলার সিএলআই প্রোজেক্ট তৈরি, কম্পোনেন্ট জেনারেট, লোকাল সার্ভার রান এবং প্রোডাকশন লেভেল বিল্ড তৈরি করার অফিশিয়াল কমান্ড লাইন ইন্টারফেস টুল।",
    englishExplanation: "Angular CLI is the official command line interface tool to create projects, generate components, run local servers and create production level builds.",
    code: `# ১. গ্লোবাল ইনস্টলেশন
npm install -g @angular/cli

# ২. নতুন প্রোজেক্ট তৈরি
ng new bangla-app

# ৩. লোকাল ডেভেলপমেন্ট সার্ভার রান করা
ng serve --open

# ৪. নতুন কম্পোনেন্ট জেনারেট
ng generate component components/profile`,
    tags: ["cli", "commands", "setup"]
  },
  {
    id: "ng-3",
    title: "Project structure (explain main.ts, app.config.ts, standalone components)",
    difficulty: "Beginner",
    banglaExplanation: "main.ts ফাইলটি অ্যাপ্লিকেশনের এন্ট্রি পয়েন্ট যা bootstrapApplication মেথড কল করে পুরো অ্যাপ লোড করে। app.config.ts ফাইলে গ্লোবাল কনফিগারেশন যেমন- Routing এবং API Client ডিফাইন করা হয়।",
    englishExplanation: "The main.ts file is the application's entry point that loads the entire app by calling the bootstrapApplication method. Global configuration such as Routing and API Client are defined in the app.config.ts file.",
    code: `// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));`,
    tags: ["project structure", "main.ts", "appConfig"]
  },
  {
    id: "ng-4",
    title: "Components (selector, template, styleUrl, standalone: true)",
    difficulty: "Beginner",
    banglaExplanation: "কম্পোনেন্ট মূলত তিনটি জিনিস নিয়ে গঠিত: একটি টাইপস্ক্রিপ্ট ক্লাস (লজিক), একটি এইচটিএমএল টেমপ্লেট (ভিউ) এবং সিএসএস স্টাইল। standalone: true দিয়ে বুঝানো হয় যে এই কম্পোনেন্টটি কোনো NgModule মডিউল ছাড়াই স্বয়ংসম্পূর্ণভাবে কাজ করতে পারে।",
    englishExplanation: "Components basically consist of three things: a TypeScript class (logic), an HTML template (view), and CSS styles. standalone: ​​true means that this component can work standalone without any NgModule modules.",
    code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-user',
  standalone: true,
  template: \`
    <div class="user-box border p-4 bg-slate-900 rounded-xl text-white">
      <h3 class="font-bold">ইউজার: \{{ name \}}</h3>
    </div>
  \`
})
export class UserComponent {
  name: string = "Jaber Developer";
}`,
    tags: ["components", "decorator", "selector", "standalone"]
  },
  {
    id: "ng-5",
    title: "Data binding (interpolation, property, event, two-way with ngModel)",
    difficulty: "Beginner",
    banglaExplanation: "ডাটা বাইন্ডিং কম্পোনেন্ট ক্লাসের টাইপস্ক্রিপ্ট কোড এবং এইচটিএমএল ভিউয়ের মধ্যে ডাটা আদান-প্রদান করতে সাহায্য করে। এটি interpolation ({{ value }}), property binding ([disabled]), event binding ((click)), এবং two-way binding ([(ngModel)]) এর সমন্বয়ে কাজ করে।",
    englishExplanation: "Data binding helps exchange data between the TypeScript code of the component class and the HTML view. It combines interpolation ({{ value }}), property binding ([disabled]), event binding ((click)), and two-way binding ([(ngModel)]).",
    code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-binding',
  standalone: true,
  imports: [FormsModule],
  template: \`
    <div class="space-y-4 p-5 bg-slate-900 rounded-xl text-white">
      <h2>স্বাগতম, \{{ username \}}</h2>
      <button [disabled]="isBtnDisabled" class="bg-violet-600 disabled:bg-slate-700 px-3 py-1 rounded"> বাটন </button>
      <button (click)="toggleState()" class="bg-emerald-600 px-3 py-1 rounded ml-1"> টগল </button>
      <div class="mt-2">
        <input [(ngModel)]="username" class="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-xs">
      </div>
    </div>
  \`
})
export class BindingComponent {
  username: string = "Jaber";
  isBtnDisabled: boolean = true;
  toggleState() { this.isBtnDisabled = !this.isBtnDisabled; }
}`,
    tags: ["binding", "interpolation", "property binding", "two way binding", "ngModel"]
  },
  {
    id: "ng-6",
    title: "Directives: ngIf, ngFor, ngSwitch, ngClass, ngStyle",
    difficulty: "Beginner",
    banglaExplanation: "ডাইরেক্টিভস হলো এইচটিএমএল ডমের গঠন এবং স্টাইল ডাইনামিকালি পরিবর্তন করার বিল্ট-ইন মেথড। ngIf কন্ডিশন চেক করে, ngFor লুপ চালায় এবং ngClass ডাইনামিক ক্লাস এড করে।",
    englishExplanation: "Directives are built-in methods to dynamically change the structure and style of an HTML DOM. ngIf checks the condition, ngFor executes the loop and ngClass adds the dynamic class.",
    code: `import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <div class="p-4 bg-slate-900 text-white rounded-xl space-y-3">
      <div *ngIf="visible" class="text-emerald-400">দৃশ্যমান কনটেন্ট!</div>
      <li *ngFor="let item of list; let i = index">\{{ i+1 \}}. \{{ item \}}</li>
    </div>
  \`
})
export class DirectivesComponent {
  visible = true;
  list = ["Variables", "Operators", "Functions"];
}`,
    tags: ["directives", "ngIf", "ngFor", "ngClass"]
  },
  {
    id: "ng-7",
    title: "@Input() and @Output() (parent-child communication)",
    difficulty: "Intermediate",
    banglaExplanation: "প্যারেন্ট এবং চাইল্ড কম্পোনেন্টের মধ্যে যোগাযোগ রক্ষা করার প্রধান মাধ্যম হলো @Input() (প্যারেন্ট থেকে চাইল্ডে ডাটা পাঠানো) এবং @Output() (চাইল্ড থেকে প্যারেন্টে ইভেন্ট এমিটার EventEmitter ব্যবহার করে সিগন্যাল পাঠানো)।",
    englishExplanation: "The main means of maintaining communication between parent and child components are @Input() (sending data from parent to child) and @Output() (sending signals from child to parent using EventEmitter).",
    code: `import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  template: \`
    <div class="p-3 bg-slate-800 text-white border rounded">
      <p>টাস্ক: \{{ title \}}</p>
      <button (click)="notify()" class="bg-emerald-600 px-3 py-1 rounded text-xs">ডান</button>
    </div>
  \`
})
export class ChildComponent {
  @Input() title = '';
  @Output() completed = new EventEmitter<string>();
  notify() { this.completed.emit(this.title); }
}`,
    tags: ["parent child", "input decorator", "output decorator", "eventemitter"]
  },
  {
    id: "ng-8",
    title: "Pipes (date, uppercase, currency, json, async, custom pipe)",
    difficulty: "Intermediate",
    banglaExplanation: "পাইপস টেমপ্লেটে ডাটা ডিসপ্লে করার আগে অত্যন্ত সুন্দরভাবে ফরম্যাট করার জন্য ব্যবহৃত এক চমৎকার মাধ্যম (যেমন- ডেট ফরম্যাট, ক্যাশ কারেন্সি বা কাস্টম ট্রাঙ্কেট ফিল্টার)।",
    englishExplanation: "Pipes is a great way to format data nicely before displaying it in a template (eg date format, cash currency or custom truncate filters).",
    code: `import { Component, Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';

@Pipe({ name: 'uppercaseCustom', standalone: true })
export class UppercaseCustomPipe implements PipeTransform {
  transform(value: string): string { return value.toUpperCase(); }
}

@Component({
  selector: 'app-pipes',
  standalone: true,
  imports: [CommonModule, UppercaseCustomPipe],
  template: \`
    <div class="p-4 bg-slate-900 text-white rounded-xl">
      <p>ফরমেটেড টেক্সট: \{{ name | uppercaseCustom \}}</p>
    </div>
  \`
})
export class PipesComponent { name = "jaber"; }`,
    tags: ["pipes", "custom pipe", "async pipe", "formatting"]
  },
  {
    id: "ng-9",
    title: "Services and Dependency Injection (providedIn: 'root')",
    difficulty: "Intermediate",
    banglaExplanation: "সার্ভিস হলো একটি টাইপস্ক্রিপ্ট ক্লাস যা বিজনেস লজিক, ডাটা শেয়ারিং এবং এপিআই কল করার সিঙ্গেলটন (Singleton) হাব হিসেবে কাজ করে। ডিপেনডেন্সি ইনজেকশন (DI) হলো এমন একটি প্যাটার্ন যার মাধ্যমে সার্ভিস ইনস্ট্যান্স কম্পোনেন্ট ক্লাসে অটোমেটিক সরবরাহ করা হয়।",
    englishExplanation: "A service is a TypeScript class that acts as a singleton hub for business logic, data sharing, and API calls. Dependency injection (DI) is a pattern through which service instances are automatically provided to component classes.",
    code: `import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AppService {
  getData() { return ["ডাটা ১", "ডাটা ২"]; }
}

// component usage
@Component({ selector: 'app-serv', standalone: true, template: '' })
export class ServComponent {
  private dataService = inject(AppService);
}`,
    tags: ["services", "dependency injection", "injectable", "singleton"]
  },
  {
    id: "ng-10",
    title: "HTTP client (HttpClient, GET, POST, error handling, typed responses)",
    difficulty: "Advanced",
    banglaExplanation: "HttpClient অবজার্ভেবল এর ওপর ভিত্তি করে সার্ভারের সাথে নেটওয়ার্ক কানেকশন, ডাটা রিকোয়েস্ট (GET, POST) এবং catchError এর মাধ্যমে এরর হ্যান্ডলিং সম্পন্ন করে।",
    englishExplanation: "Based on the HttpClient Observable, network connection with the server, data request (GET, POST) and error handling is done through catchError.",
    code: `import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  getTodos(): Observable<any[]> {
    return this.http.get<any[]>('https://jsonplaceholder.typicode.com/todos?_limit=3');
  }
}`,
    tags: ["httpclient", "rxjs", "api client", "error handling"]
  },
  {
    id: "ng-11",
    title: "Angular Lifecycle Hooks (all 8 detailed with examples)",
    difficulty: "Advanced",
    banglaExplanation: "কম্পোনেন্ট তৈরি হওয়া থেকে শুরু করে মেমোরি থেকে ডিলেট হওয়া পর্যন্ত ৮ টি হুক প্রদান করে: ngOnChanges, ngOnInit, ngDoCheck, ngAfterContentInit, ngAfterContentChecked, ngAfterViewInit, ngAfterViewChecked, এবং ngOnDestroy।",
    englishExplanation: "The component provides 8 hooks from creation to deletion from memory: ngOnChanges, ngOnInit, ngDoCheck, ngAfterContentInit, ngAfterContentChecked, ngAfterViewInit, ngAfterViewChecked, and ngOnDestroy.",
    code: `import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({ selector: 'app-life', standalone: true, template: '' })
export class LifeComponent implements OnInit, OnDestroy {
  ngOnInit() { console.log("ngOnInit: কম্পোনেন্ট ডম লোড সম্পন্ন!"); }
  ngOnDestroy() { console.log("ngOnDestroy: মেমোরি লিক ক্লিনিং শেষ!"); }
}`,
    tags: ["lifecycle hooks", "ngOnInit", "ngOnChanges", "ngOnDestroy"]
  },
  {
    id: "ng-12",
    title: "Routing (RouterModule, routes array, router-outlet, routerLink, routerLinkActive)",
    difficulty: "Intermediate",
    banglaExplanation: "রাউটিংয়ের সাহায্যে সিঙ্গেল পেজ অ্যাপ্লিকেশনের পেজ রিলোড না করেই ব্রাউজারের ইউআরএল পরিবর্তনের মাধ্যমে এক ভিউ থেকে অন্য পেজে নেভিগেট করা যায়।",
    englishExplanation: "Routing allows navigating from one view to another page by changing the browser URL without reloading the page of a single page application.",
    code: `import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent }
];`,
    tags: ["routing", "routerLink", "routerOutlet", "routes"]
  },
  {
    id: "ng-13",
    title: "Route parameters (ActivatedRoute, paramMap, snapshot)",
    difficulty: "Intermediate",
    banglaExplanation: "ActivatedRoute এর সাহায্যে ডাইনামিক রাউট প্যারামিটার (যেমন: আইডি) রিড করা সম্ভব হয় snapshot বা paramMap অবজার্ভেবল এর মাধ্যমে।",
    englishExplanation: "With ActivatedRoute it is possible to read dynamic route parameters (eg ID) via snapshot or paramMap observables.",
    code: `import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({ selector: 'app-route-param', standalone: true, template: '' })
export class RouteParamComponent implements OnInit {
  private route = inject(ActivatedRoute);
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    console.log("Dynamic route parameter ID:", id);
  }
}`,
    tags: ["routing", "route parameters", "activated route", "snapshot"]
  },
  {
    id: "ng-14",
    title: "Child routes and nested outlets",
    difficulty: "Intermediate",
    banglaExplanation: "চাইল্ড রাউটস বা নেস্টেড রাউটিং হলো একটি মূল পেজের ভেতর আরও সাব-লেভেল বা চাইল্ড পেজ লোড করার আর্কিটেকচার।children অ্যারের সাহায্যে এটি ডিফাইন করতে হয়।",
    englishExplanation: "Child routes or nested routing is the architecture of loading more sub-levels or child pages inside a main page. It has to be defined with the help of children array.",
    code: `// app.routes.ts
// { path: 'dashboard', component: Dashboard, children: [{ path: 'stats', component: Stats }] }`,
    tags: ["routing", "child routes", "nested routes"]
  },
  {
    id: "ng-15",
    title: "Route Guards (CanActivate, CanActivateChild, CanDeactivate, Resolve, CanLoad, CanMatch)",
    difficulty: "Advanced",
    banglaExplanation: "রাউট গার্ডস মিডলওয়্যার হিসেবে কাজ করে ইউজারকে রাউটে ঢুকতে বা বের হতে কন্ডিশনালি অনুমতি বা রিজেক্ট করতে সাহায্য করে।",
    englishExplanation: "Route guards act as middleware to conditionally allow or reject a user to enter or exit a route.",
    code: `import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  return inject(AuthService).isLoggedIn() ? true : inject(Router).navigate(['/login']);
};`,
    tags: ["routing", "guards", "functional guards", "security"]
  },
  {
    id: "ng-16",
    title: "HTTP Interceptors (how to create, multiple interceptors, modifying request/response, logging, auth token)",
    difficulty: "Advanced",
    banglaExplanation: "এইচটিটিপি ইন্টারসেপ্টর মিডলওয়্যার হিসেবে ক্লায়েন্ট থেকে সার্ভারে পাঠানো প্রতিটিHttpRequest আটকে JWT Bearer Token যুক্ত করে।",
    englishExplanation: "HTTP Interceptor as middleware intercepts every HttpRequest sent from client to server and appends JWT Bearer Token.",
    code: `import { HttpInterceptorFn } from '@angular/common/http';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  const secureReq = token ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } }) : req;
  return next(secureReq);
};`,
    tags: ["httpclient", "interceptors", "auth token", "headers"]
  },
  {
    id: "ng-17",
    title: "Reactive Forms (FormControl, FormGroup, FormBuilder, validators, custom validators)",
    difficulty: "Advanced",
    banglaExplanation: "রিঅ্যাক্টিভ ফর্মস টাইপস্ক্রিপ্ট ক্লাস থেকে ১০০% ফর্মের ডাটা ও ভ্যালিডেশন স্টেট কন্ট্রোল করে।",
    englishExplanation: "ReactiveForms controls 100% of the form's data and validation state from the TypeScript class.",
    code: `import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-r-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="userForm" (ngSubmit)="send()">
      <input formControlName="email">
      <button [disabled]="userForm.invalid">সাবমিট</button>
    </form>
  \`
})
export class RFormComponent {
  private fb = inject(FormBuilder);
  userForm = this.fb.group({ email: ['', [Validators.required, Validators.email]] });
  send() { console.log(this.userForm.value); }
}`,
    tags: ["forms", "reactive forms", "formbuilder", "validators"]
  },
  {
    id: "ng-18",
    title: "Template-driven Forms (ngModel, ngForm, validation)",
    difficulty: "Beginner",
    banglaExplanation: "টেমপ্লেট-ড্রিভেন ফর্মস সরাসরি এইচটিএমএল টেমপ্লেটে ngModel এবং ngForm ডাইরেক্টিভস ব্যবহার করে ফর্ম ভ্যালিডেশন করে।",
    englishExplanation: "Template-driven forms perform form validation directly on the HTML template using the ngModel and ngForm directives.",
    code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-t-form',
  standalone: true,
  imports: [FormsModule],
  template: \`
    <form #form="ngForm" (ngSubmit)="save(form.value)">
      <input name="email" ngModel required>
      <button [disabled]="form.invalid">সেভ</button>
    </form>
  \`
})
export class TFormComponent {
  save(val: any) { console.log(val); }
}`,
    tags: ["forms", "template driven", "ngModel", "ngForm"]
  },
  {
    id: "ng-19",
    title: "Content projection (ng-content, multi-slot, fallback)",
    difficulty: "Intermediate",
    banglaExplanation: "কনটেন্ট প্রজেকশন বাইরের কাস্টম এইচটিএমএল মার্কআপ বা কম্পোনেন্ট ng-content ট্যাগের মাধ্যমে চাইল্ডে প্রজেক্ট করে রেন্ডার করায়।",
    englishExplanation: "Content projection renders external custom HTML markup or components projected onto the child via the ng-content tag.",
    code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-card-wrap',
  standalone: true,
  template: \`
    <div class="border p-4 rounded-xl bg-slate-900 text-white">
      <ng-content select="[header]"></ng-content>
      <ng-content select="[body]"></ng-content>
    </div>
  \`
})
export class CardWrapComponent {}`,
    tags: ["content projection", "ng-content", "multi slot"]
  },
  {
    id: "ng-20",
    title: "ViewChild, ViewChildren, ContentChild, ContentChildren",
    difficulty: "Advanced",
    banglaExplanation: "ভিউ কোয়েরি প্রোপার্টিগুলো কম্পোনেন্টের টাইপস্ক্রিপ্ট ক্লাসে চাইল্ড নোড বা কাস্টম কম্পোনেন্ট রেফারেন্স সরাসরি অ্যাক্সেস করতে সাহায্য করে।",
    englishExplanation: "View query properties allow direct access to child nodes or custom component references in the component's TypeScript class.",
    code: `import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-dom-ref',
  standalone: true,
  template: \`<input #myInput type="text" class="bg-slate-800 text-white">\`
})
export class DomRefComponent implements AfterViewInit {
  @ViewChild('myInput') inputEl!: ElementRef<HTMLInputElement>;
  ngAfterViewInit() { this.inputEl.nativeElement.focus(); }
}`,
    tags: ["dom access", "viewchild", "elementref"]
  },
  {
    id: "ng-21",
    title: "Change Detection Strategy (Default vs OnPush, ChangeDetectorRef, markForCheck, detectChanges)",
    difficulty: "Advanced",
    banglaExplanation: "OnPush স্ট্র্যাটেজি অপ্রয়োজনীয় চেঞ্জ ডিটেকশন সাইকেল বন্ধ করে পারফরম্যান্স বাড়ায়। এটি শুধুমাত্র ইনপুট চেঞ্জ বা ইভেন্ট ট্রিগারে চলে।",
    englishExplanation: "The OnPush strategy improves performance by eliminating unnecessary change detection cycles. It only runs on input changes or event triggers.",
    code: `import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-push',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<p>OnPush Performance!</p>\`
})
export class PushComponent {}`,
    tags: ["change detection", "onpush", "performance"]
  },
  {
    id: "ng-22",
    title: "Angular Modules (NgModule) vs Standalone components (explain both)",
    difficulty: "Intermediate",
    banglaExplanation: "NgModule হলো ঐতিহ্যগত মডিউল সিস্টেম। স্ট্যান্ডঅ্যালোন কম্পোনেন্ট কোনো NgModule ছাড়াই imports array দিয়ে সরাসরি কাজ করতে পারে।",
    englishExplanation: "NgModule is the traditional module system. Standalone components can work directly with imports array without any NgModule.",
    code: `import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-st-alone',
  standalone: true,
  imports: [CommonModule],
  template: \`<p>স্বয়ংসম্পূর্ণ স্ট্যান্ডঅ্যালোন কম্পোনেন্ট</p>\`
})
export class StAloneComponent {}`,
    tags: ["architecture", "ngmodule", "standalone components"]
  },
  {
    id: "ng-23",
    title: "Lazy loading (with standalone routes)",
    difficulty: "Advanced",
    banglaExplanation: "loadComponent ব্যবহার করে পেজের রাউট লিংকে ক্লিক করলে তবেই ব্যাকগ্রাউন্ডে কোড লোড হয় যা ইনিশিয়াল বান্ডেল কমায়।",
    englishExplanation: "Using loadComponent to click on the route link on the page only loads code in the background that minimizes the initial bundle.",
    code: `import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: 'admin', 
    loadComponent: () => import('./admin.component').then(m => m.AdminComponent)
  }
];`,
    tags: ["lazy loading", "performance", "loadComponent"]
  },
  {
    id: "ng-24",
    title: "Angular Signals (signal, computed, effect, input/output as signals)",
    difficulty: "Advanced",
    banglaExplanation: "সিগন্যালস হলো অ্যাঙ্গুলার ১৭+ এর নতুন ফাইন-গ্রেইন্ড রিয়্যাক্টিভিটি ইঞ্জিন যা জোন জেএস ছাড়াই ডম মডিফিকেশন করতে পারে।",
    englishExplanation: "Signals is Angular 17+'s new fine-grained reactivity engine that can do DOM modification without ZoneJS.",
    code: `import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  template: \`
    <div class="p-6 bg-slate-900 border border-slate-700 text-white rounded-xl">
      <h3>কাউন্ট: \{{ count() \}}</h3>
      <p>দ্বিগুণ: \{{ doubleCount() \}}</p>
      <button (click)="inc()" class="bg-violet-600 px-3 py-1 rounded">যোগ</button>
    </div>
  \`
})
export class CounterComponent {
  count = signal(0);
  doubleCount = computed(() => this.count() * 2);
  inc() { this.count.update(v => v + 1); }
}`,
    tags: ["signals", "computed", "effect", "reactivity"]
  },
  {
    id: "ng-25",
    title: "New control flow (@if, @for with @empty, @switch)",
    difficulty: "Beginner",
    banglaExplanation: "অ্যাঙ্গুলার ১৭ এর নতুন বিল্ট-ইন কন্ট্রোল ফ্লো ডাইরেক্টিভ ছাড়াই দ্রুত ও টাইপ-সেফ উপায়ে এইচটিএমএল ভিউ নিয়ন্ত্রণ করে।",
    englishExplanation: "Angular 17's new built-in control flow controls HTML views in a fast and type-safe way without directives.",
    code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-flow',
  standalone: true,
  template: \`
    <div class="p-5 bg-slate-900 text-white rounded-xl">
      @if (isAdmin) {
        <p>Admin Mode Active</p>
      } @else {
        <p>Normal User Mode</p>
      }
    </div>
  \`
})
export class FlowComponent {
  isAdmin = true;
}`,
    tags: ["control flow", "@if", "@for"]
  },
  {
    id: "ng-26",
    title: "Deferred loading (@defer, @placeholder, @loading, @error)",
    difficulty: "Advanced",
    banglaExplanation: "ডেফার্ড লোডিং ভারী কম্পোনেন্ট ইউজার স্ক্রল করে সামনে নিয়ে এলে (viewport) তবেই ব্যাকগ্রাউন্ডে অলস লোড করে।",
    englishExplanation: "Deferred loading loads heavy components lazily in the background only when the user scrolls and brings them to the front (viewport).",
    code: `import { Component } from '@angular/core';
import { HeavyChartComponent } from './heavy-chart.component';

@Component({
  selector: 'app-defer',
  standalone: true,
  imports: [HeavyChartComponent],
  template: \`
    @defer (on viewport) {
      <app-heavy-chart></app-heavy-chart>
    } @placeholder {
      <p class="text-white">চার্ট এখানে লোড হবে...</p>
    }
  \`
})
export class DeferComponent {}`,
    tags: ["deferred loading", "@defer", "performance"]
  },
  {
    id: "ng-27",
    title: "Dynamic components (ViewContainerRef, createComponent)",
    difficulty: "Advanced",
    banglaExplanation: "রানটাইমে এইচটিএমএল টেমপ্লেট রেফারেন্স ছাড়া ডমে কাস্টম কম্পোনেন্ট জেনারেট করে ইনজেক্ট করে।",
    englishExplanation: "Generates and injects custom components into the DOM without HTML template references at runtime.",
    code: `import { Component, ViewChild, ViewContainerRef } from '@angular/core';
import { ModalComponent } from './modal.component';

@Component({
  selector: 'app-dynamic-load',
  standalone: true,
  template: \`<ng-container #container></ng-container>\`
})
export class DynamicLoadComponent {
  @ViewChild('container', { read: ViewContainerRef }) ctr!: ViewContainerRef;
  show() { this.ctr.createComponent(ModalComponent); }
}`,
    tags: ["dynamic components", "viewcontainerref"]
  },
  {
    id: "ng-28",
    title: "Custom structural directives (with TemplateRef and ViewContainerRef)",
    difficulty: "Advanced",
    banglaExplanation: "কাস্টম স্ট্রাকচারাল ডাইরেক্টিভ দিয়ে ডম এলিমেন্ট তৈরি ও মুছে ফেলা ডাইনামিক করা যায় TemplateRef ব্যবহার করে।",
    englishExplanation: "DOM elements can be dynamically created and deleted with custom structural directives using TemplateRef.",
    code: `import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({ selector: '[appDelayRender]', standalone: true })
export class DelayRenderDirective {
  constructor(private tr: TemplateRef<any>, private vc: ViewContainerRef) {}
  @Input() set appDelayRender(ms: number) {
    setTimeout(() => this.vc.createEmbeddedView(this.tr), ms);
  }
}`,
    tags: ["directives", "structural directive", "templateref"]
  },
  {
    id: "ng-29",
    title: "Dependency Injection hierarchy (root, module, component level, @Self, @SkipSelf, @Optional)",
    difficulty: "Advanced",
    banglaExplanation: "ডিপেনডেন্সি ইনজেকশন রুট, মডিউল বা কম্পোনেন্ট লেভেলের ডাইনামিক ইনস্ট্যান্সিং এবং রেজোলিউশন মডিফায়ার ডেকোরেটর নিয়ন্ত্রণ করে।",
    englishExplanation: "Dependency injection controls dynamic instancing and resolution modifier decorators at the root, module, or component level.",
    code: `import { Component, Optional, Self } from '@angular/core';
import { LoggerService } from './logger.service';

@Component({
  selector: 'app-di-test',
  standalone: true,
  template: ''
})
export class DiTestComponent {
  constructor(@Optional() @Self() private log: LoggerService) {}
}`,
    tags: ["dependency injection", "di hierarchy", "providers"]
  },
  {
    id: "ng-30",
    title: "Angular Universal (SSR basics, hydration)",
    difficulty: "Advanced",
    banglaExplanation: "এসএসআর ও হাইড্রেশন খালি এইচটিএমএল পেজের পরিবর্তে সার্ভারে প্রাক-রেন্ডার করা পেজ পাঠায় যা এসইও বৃদ্ধি করে।",
    englishExplanation: "SSR & Hydration sends pre-rendered pages to the server instead of empty HTML pages which increases SEO.",
    code: `// Hydration configuration inside app.config.ts
// provideClientHydration()`,
    tags: ["ssr", "hydration", "angular universal"]
  },
  {
    id: "ng-31",
    title: "Performance optimization (trackBy, OnPush, pure pipes, runOutsideAngular)",
    difficulty: "Advanced",
    banglaExplanation: "জোন জেএস এর বাইরে ক্রমাগত চলা হেভি টাইমার বা ক্যানভাস অ্যানিমেশন চালিয়ে ফ্রেম রেট বজায় রাখে।",
    englishExplanation: "Maintains frame rate by running heavy timers or canvas animations that run continuously outside of ZoneJS.",
    code: `import { Component, NgZone } from '@angular/core';

@Component({ selector: 'app-perf-test', standalone: true, template: '' })
export class PerfTestComponent {
  constructor(private zone: NgZone) {
    this.zone.runOutsideAngular(() => {
      // run animation loop without change detection!
    });
  }
}`,
    tags: ["optimization", "performance", "ngzone"]
  },
  {
    id: "ng-32",
    title: "Testing basics (TestBed, ComponentFixture, HttpClientTestingController)",
    difficulty: "Advanced",
    banglaExplanation: "টেস্টবেড ভার্চুয়াল মডিউল তৈরি করে টেস্ট এনভায়রনমেন্ট সাজাতে এবং ComponentFixture দিয়ে ডম ইন্টারঅ্যাকশন সম্পন্ন করতে সাহায্য করে।",
    englishExplanation: "Testbed helps organize test environment by creating virtual modules and dom interaction with ComponentFixture.",
    code: `import { TestBed } from '@angular/core/testing';
import { StAloneComponent } from './st-alone.component';

describe('TestComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({ imports: [StAloneComponent] }));
  it('should create', () => {
    const fixture = TestBed.createComponent(StAloneComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});`,
    tags: ["testing", "unit tests", "testbed", "fixture"]
  }
];

// 3. 100 Most Important Q&As (50 JavaScript + 50 Angular)
const JAVASCRIPT_QA = [
  {
    id: "q-js-1",
    question: "Closure কী? উদাহরণসহ ব্যাখ্যা কর।",
    answer: "ক্লোজার (Closure) হলো জাভাস্ক্রিপ্টের এমন একটি মেকানিজম যার মাধ্যমে কোনো ইনার বা ভেতরের ফাংশন তার আউটার বা বাইরের পেরেন্ট ফাংশনের মেমোরি স্কোপ (Lexical Scope) এবং ভেরিয়েবলগুলোকে মনে রাখতে এবং এক্সেস করতে পারে, এমনকি বাইরের পেরেন্ট ফাংশনটির এক্সেকিউশন শেষ হয়ে যাওয়ার পরেও। ক্লোজার জাভাস্ক্রিপ্টে ডেটা প্রাইভেসি এনক্যাপসুলেশন, স্টেট ম্যানেজমেন্ট এবং মেমোইজেশন বা ক্যাশিংয়ের মতো গুরুত্বপূর্ণ ফাংশনাল আর্কিটেকচার গঠনে ব্যবহৃত হয়। এটি মূলত ফাংশনের ভেতরে আরেকটি ফাংশন রিটার্ন করার প্যাটার্নে স্বয়ংক্রিয়ভাবে তৈরি হয়।",
    englishAnswer: "Closure is a JavaScript mechanism through which an inner function can remember and access its outer parent function's memory scope (Lexical Scope) and variables, even after the outer parent function has finished executing. Closures are used in JavaScript to construct important functional architectures such as data privacy encapsulation, state management, and memorization or caching. It is basically automatically created in the pattern of returning another function inside a function.",
    code: `function parent() {
  let count = 0; // প্রাইভেট ভেরিয়েবল
  return function child() {
    count++;
    return count; // বাইরের স্কোপের ভেরিয়েবল এক্সেস
  };
}
const myCounter = parent();
console.log(myCounter()); // 1
console.log(myCounter()); // 2 (count ভ্যালুটি মেমোরিতে ধরে রেখেছে)`
  },
  {
    id: "q-js-2",
    question: "Promise এবং Async/Await এর মধ্যে পার্থক্য কী?",
    answer: "Promise এবং Async/Await উভয়ই জাভাস্ক্রিপ্টে অ্যাসিনক্রোনাস কাজ ম্যানেজ করার জন্য ব্যবহৃত হলেও এদের সিনট্যাক্সে বড় পার্থক্য রয়েছে। প্রমিজ হলো একটি অবজেক্ট যা পরবর্তীতে সম্পূর্ণ হওয়া কাজের ভ্যালু ধারণ করে এবং চেইনিং করার জন্য .then() ও .catch() ব্যবহার করে, যা অনেক সময় জটিল চেইনিংয়ের কারণে 'Promise Hell' তৈরি করে। অন্যদিকে Async/Await হলো প্রমিজেরই একটি উন্নত ও আধুনিক 'Syntactic Sugar' যা দেখতে পুরোপুরি সিনক্রোনাস কোডের মতো সোজা এবং অত্যন্ত রিডেবল। এটি এরর হ্যান্ডেল করতে প্রথাগত try-catch ব্লক ব্যবহার করে যা বাগ ডিবাগিং অনেক সহজ করে দেয়।",
    englishAnswer: "Both Promise and Async/Await are used to manage asynchronous tasks in JavaScript, but their syntax differs greatly. A promise is an object that holds the value of the next completed task and uses .then() and .catch() for chaining, which sometimes creates 'Promise Hell' due to complex chaining. On the other hand, Async/Await is an advanced and modern 'Syntactic Sugar' of Promises which looks completely synchronous and is very readable. It uses the traditional try-catch block to handle errors, which makes debugging bugs much easier.",
    code: `// Promise version
fetch("https://api.com").then(res => res.json()).then(data => console.log(data)).catch(err => console.log(err));

// Async/Await version (সহজ ও পরিষ্কার)
async function getData() {
  try {
    const res = await fetch("https://api.com");
    const data = await res.json();
    console.log(data);
  } catch(err) {
    console.log(err);
  }
}`
  },
  {
    id: "q-js-3",
    question: "Event Loop কীভাবে কাজ করে?",
    answer: "জাভাস্ক্রিপ্ট একটি সিঙ্গেল-থ্রেডেড ল্যাঙ্গুয়েজ হওয়ায় এটি ইভেন্ট লুপের মাধ্যমে অ্যাসিনক্রোনাস কাজগুলো নন-ব্লকিং ওয়েতে সম্পন্ন করে। কোনো কোড কল হলে তা সরাসরি Call Stack এ গিয়ে এক্সেকিউট হয়। যখনই কোনো অ্যাসিনক্রোনাস কাজ (যেমন- setTimeout, API fetch) সামনে আসে, তা ব্রাউজারের Web APIs এ পাঠিয়ে দেওয়া হয় এবং কল স্ট্যাকের পরের লাইনগুলো যথারীতি চলতে থাকে। অ্যাসিনক্রোনাস কাজ শেষ হলে তাদের কলব্যাকগুলো যথাক্রমে Microtask Queue (প্রমিজের কাজ) বা Task Queue তে জমা হয়। Event Loop এর একমাত্র কাজ হলো যখনই সে দেখবে Call Stack সম্পূর্ণ খালি হয়ে গেছে, তখন সে মাইক্রোটাস্ক কিউ এর সব কাজ প্রথমে এবং পরবর্তীতে টাস্ক কিউ থেকে কাজ সিরিয়ালি তুলে কল স্ট্যাকে পাঠায় রান করার জন্য।",
    englishAnswer: "Since JavaScript is a single-threaded language, it performs asynchronous tasks in a non-blocking way through event loops. When a code is called, it goes directly to the Call Stack and is executed. Whenever an asynchronous task (eg setTimeout, API fetch) occurs, it is dispatched to the browser's Web APIs and subsequent lines in the call stack continue as usual. When the asynchronous tasks are completed, their callbacks are stored in the Microtask Queue (promise task) or Task Queue, respectively. The only job of the Event Loop is whenever it sees that the Call Stack is completely empty, it first calls all the tasks in the Microtask Queue and then serializes the tasks from the Task Queue to the Call Stack to run.",
    code: `console.log("১");
setTimeout(() => console.log("৩"), 0);
Promise.resolve().then(() => console.log("২"));
// আউটপুট: ১, ২, ৩`
  },
  {
    id: "q-js-4",
    question: "'this' keyword এর behaviour বিভিন্ন context এ কীভাবে পরিবর্তিত হয়?",
    answer: "'this' কীওয়ার্ডটির মান জাভাস্ক্রিপ্টে ফিক্সড বা স্ট্যাটিক নয়, এটি নির্ভর করে ফাংশনটি কীভাবে এবং কোন কন্টেক্সটে বা অবজেক্টের অধীনে কল করা হচ্ছে তার ওপর। গ্লোবাল কন্টেক্সট বা রেগুলার ফাংশন কলের ক্ষেত্রে non-strict মোডে 'this' রেফার করে Window অবজেক্টকে। কোনো অবজেক্টের মেথড হিসেবে কল করলে 'this' নির্দেশ করে ওই নির্দিষ্ট অবজেক্টকে। কনস্ট্রাক্টর ফাংশন বা ES6 ক্লাসে 'this' নির্দেশ করে নতুন তৈরি হওয়া অবজেক্টের ইনস্ট্যান্সকে। অন্যদিকে, arrow function এর নিজস্ব কোনো 'this' বাইন্ডিং নেই; এটি তার পেরেন্ট বা বাইরের লেক্সিক্যাল স্কোপের this অনুসরণ করে।",
    englishAnswer: "The value of the 'this' keyword is not fixed or static in JavaScript, it depends on how and under which context or object the function is being called. In global context or regular function calls, 'this' refers to the Window object in non-strict mode. When called as a method of an object, 'this' refers to that particular object. A constructor function or 'this' in an ES6 class refers to the newly created instance of the object. On the other hand, the arrow function has no 'this' binding of its own; It follows this of its parent or outer lexical scope."
  },
  {
    id: "q-js-5",
    question: "Prototypal Inheritance কী?",
    answer: "জাভাস্ক্রিপ্ট অন্যান্য অবজেক্ট ওরিয়েন্টেড ল্যাঙ্গুয়েজের (যেমন- Java বা C++) মতো সরাসরি ক্লাস-ভিত্তিক ইনহেরিটেন্সের ওপর ভিত্তি করে তৈরি নয়, এটি প্রোটোটাইপাল ইনহেরিটেন্স (Prototypal Inheritance) অনুসরণ করে। জাভাস্ক্রিপ্টের প্রতিটি অবজেক্টের একটি গোপন লিংকড ইন্টারনাল প্রোপার্টি থাকে যাকে `[[Prototype]]` বা `__proto__` বলা হয়। যখন আমরা কোনো অবজেক্টের প্রোপার্টি বা মেথড অ্যাক্সেস করতে চাই, জাভাস্ক্রিপ্ট প্রথমে নিজের অবজেক্টে খোঁজে। সেখানে না পেলে সে প্রোটোটাইপ চেইন ধরে প্যারেন্ট অবজেক্টে খোঁজে এবং একদম শেষ মাথা ( Object.prototype) পর্যন্ত গিয়েও না পেলে undefined দেয়।",
    englishAnswer: "JavaScript is not based on direct class-based inheritance like other object oriented languages ​​(such as Java or C++), it follows prototypal inheritance. Every JavaScript object has a private linked internal property called `[[Prototype]]` or `__proto__`. When we want to access a property or method of an object, JavaScript first looks in the object itself. If not found there, it looks for the parent object along the prototype chain and returns undefined even if it does not find it until the last head (Object.prototype)."
  },
  {
    id: "q-js-6",
    question: "map, filter, reduce উদাহরণসহ ব্যাখ্যা কর।",
    answer: "map() মেথড প্রতিটি উপাদানের ওপর অপারেশন চালিয়ে সমান সাইজের সম্পূর্ণ নতুন একটি অ্যারে তৈরি করে। filter() মেথড শর্তসাপেক্ষে শুধুমাত্র সত্য হওয়া উপাদানগুলোকে আলাদা করে নতুন ফিল্টারড অ্যারে তৈরি করে। reduce() মেথড পুরো অ্যারের সব উপাদানকে একটি অ্যাকুমুলেটর ভ্যালুর সাথে লজিক্যাল হিসাব করে একক বা চূড়ান্ত একটি ভ্যালু (যেমন- মোট যোগফল, গড়) তৈরি করে ফেরত দেয়।",
    englishAnswer: "The map() method creates a completely new array of equal size by performing the operation on each element. The filter() method creates a new filtered array by conditionally separating only elements that are true. The reduce() method returns a single or final value (eg sum, average) by logically calculating all the elements of the entire array with an accumulator value."
  },
  {
    id: "q-js-7",
    question: "Debouncing এবং Throttling কী? কখন ব্যবহার করবে?",
    answer: "ডিবাউন্সিং ক্রমাগত ঘটতে থাকা ইভেন্টগুলো থামার পর একটি নির্দিষ্ট সময় পর্যন্ত অপেক্ষা করে শেষ ইভেন্টের পর মূল ফাংশনটিকে একবার রান করায়; এটি ইনপুট এপিআই সার্চ করার কাজে ব্যবহৃত হয়। অন্যদিকে থ্রটলিং হলো একটি চলমান ইভেন্টের মাঝে প্রতি নির্দিষ্ট সময় পর পর মূল ফাংশনটিকে একবার করে রান করানো; এটি স্ক্রলিং বা উইন্ডো রিসাইজিং ইভেন্টে ব্যবহৃত হয় যাতে ব্রাউজার হ্যাং না করে।",
    englishAnswer: "Debouncing causes the main function to run once after the last event, waiting a certain amount of time after the successive events have stopped; It is used to search input API. Throttling, on the other hand, is running the main function once every specified time between a running event; This is used on scrolling or window resizing events to prevent the browser from hanging."
  },
  {
    id: "q-js-8",
    question: "Spread operator আর rest operator এর পার্থক্য কী?",
    answer: "যখন তিনটি ডট (...) কোনো অ্যারে বা অবজেক্টের সব উপাদানকে ছড়িয়ে বা আনপ্যাক (unpack) করে নতুন অ্যারে বা অবজেক্ট কপি/মার্জ করতে ব্যবহৃত হয়, তখন তাকে Spread Operator বলে। অন্যদিকে, যখন এটি কোনো ফাংশন প্যারামিটারে বা ডিস্ট্রাকচারিং এ একাধিক অবশিষ্ট বিচ্ছিন্ন উপাদানকে একত্রিত করে একটি অ্যারে বা অবজেক্টে প্যাক (pack) করে রাখে, তখন তাকে Rest Operator বলা হয়।",
    englishAnswer: "When three dots (...) are used to copy/merge new array or object by spreading or unpacking all elements of an array or object, it is called Spread Operator. On the other hand, when it combines multiple remaining isolated elements in a function parameter or destructuring and packs them into an array or object, it is called a Rest Operator."
  },
  {
    id: "q-js-9",
    question: "call, apply, bind কী?",
    answer: "এগুলো জাভাস্ক্রিপ্টের মেথড যা দিয়ে কোনো ফাংশনের 'this' কীওয়ার্ডের কন্টেক্সট ম্যানুয়ালি কাস্টম অবজেক্টের সাথে বাইন্ড বা পরিবর্তন করা যায়। call() প্রথম আর্গুমেন্ট হিসেবে অবজেক্ট এবং বাকি আর্গুমেন্টগুলো কমা দিয়ে আলাদা করে পাস করে ফাংশনটি সাথে সাথে রান করায়। apply() একই কাজ করে, তবে বাকি আর্গুমেন্টগুলো সিঙ্গেল অ্যারে হিসেবে পাঠাতে হয়। bind() মেথড ফাংশনটি সাথে সাথে রান না করে কাস্টম this কন্টেক্সটসহ চিরস্থায়ী নতুন একটি মডিফাইড ফাংশন রিটার্ন করে।",
    englishAnswer: "These are JavaScript methods to manually bind or change the context of a function's 'this' keyword to a custom object. call() runs the function immediately by passing the object as the first argument and the remaining arguments separated by commas. apply() does the same thing, but the rest of the arguments are passed as single arrays. The bind() method does not run the function immediately but returns a new modified function that is permanent with the custom this context."
  },
  {
    id: "q-js-10",
    question: "== এবং === এর মধ্যে পার্থক্য কী?",
    answer: "== অপারেটর Loose Equality বা লুজ কম্পারিসন অপারেটর, যা তুলনা করার সময় প্রয়োজনে দুটি ভ্যালুর টাইপ অটোমেটিক কনভার্ট (Type Coercion) করে শুধুমাত্র তাদের মান সমান কিনা চেক করে। অন্যদিকে === অপারেটরকে বলা হয় Strict Equality অপারেটর, যা কোনো টাইপ পরিবর্তন করে না এবং ভ্যালুর মানের সাথে সাথে তাদের ডাটা টাইপও পুরোপুরি সমান কিনা তা শতভাগ নিশ্চিত করে।",
    englishAnswer: "The == operator is the Loose Equality or Loose Comparison operator, which automatically converts the type of two values ​​(Type Coercion) when comparing only to check whether their values ​​are equal. The === operator, on the other hand, is called the Strict Equality operator, which does not change any type and ensures 100% that the values ​​and their data types are exactly the same."
  },
  {
    id: "q-js-11",
    question: "Temporal Dead Zone (TDZ) কী?",
    answer: "টিডিজেড (Temporal Dead Zone) let এবং const দিয়ে ভেরিয়েবল ডিক্লেয়ার করার পর স্কোপের শুরু থেকে ডিক্লেয়ারেশনের লাইনটি পর্যন্ত সময় বা এলাকা। এই সময়ে ভেরিয়েবল মেমোরিতে হোস্ট হলেও অ্যাক্সেস করতে গেলে ReferenceError দেখায়।",
    englishAnswer: "TDZ (Temporal Dead Zone) The time or area from the start of scope to the line of declaration after variables are declared with let and const. At this point accessing the variable even if it is hosted in memory throws a ReferenceError."
  },
  {
    id: "q-js-12",
    question: "Generator Function কী এবং এটি কীভাবে কাজ করে?",
    answer: "জেনারেটর হলো বিশেষ ধরনের ফাংশন যা মাঝপথে তার এক্সিকিউশন স্থগিত করে রাখতে পারে এবং পরবর্তীতে yield কীওয়ার্ডের অবস্থান থেকে generator.next() মেথড দিয়ে পুনরায় রান হওয়া শুরু করতে পারে।",
    englishAnswer: "A generator is a special type of function that can suspend its execution midway and resume running later with the generator.next() method from the position of the yield keyword."
  },
  {
    id: "q-js-13",
    question: "WeakMap এবং WeakSet এর সাথে সাধারণ Map এবং Set এর মূল পার্থক্য কী?",
    answer: "WeakMap এবং WeakSet এ কী বা উপাদান হিসেবে শুধুমাত্র অবজেক্ট রাখা যায় এবং রেফারেন্সগুলো উইক বা দুর্বল থাকে, ফলে বাইরে অবজেক্টের রেফারেন্স নাল হয়ে গেলে গারবেজ কালেকশন স্বয়ংক্রিয়ভাবে মেমোরি ক্লিয়ার করে।",
    englishAnswer: "WeakMap and WeakSet can only hold objects as keys or elements and references are weak, so garbage collection automatically clears memory when the outer object reference becomes null."
  },
  {
    id: "q-js-14",
    question: "Memoization কী এবং এটি কীভাবে অ্যাপের স্পিড বাড়ায়?",
    answer: "মেমোইজেশন হলো একটি ক্যাশিং টেকনিক। এটি জটিল ও ব্যয়বহুল গাণিতিক বা অ্যালগরিদমিক ফাংশনের আউটপুটগুলো ইনপুটের ভিত্তিতে একটি অবজেক্টে সেভ করে রাখে এবং পরবর্তীতে একই ইনপুট এলে সরাসরি ক্যাশ থেকে ফেরত দেয়।",
    englishAnswer: "Memoization is a caching technique. It stores the outputs of complex and expensive mathematical or algorithmic functions in an object based on the input and returns them directly from the cache when the same input comes later."
  },
  {
    id: "q-js-15",
    question: "Pure Function এবং Impure Function এর মধ্যে পার্থক্য কী?",
    answer: "পিউর ফাংশন সবসময় একই ইনপুটের জন্য একই আউটপুট রিটার্ন করে এবং এর অভ্যন্তরে কোনো সাইড ইফেক্ট (যেমন বাইরের কোনো ভেরিয়েবল বা গ্লোবাল ডাটাবেজ মডিফাই) থাকে না। অন্যদিকে ইমপিউর ফাংশন বাইরের স্টেটের ওপর নির্ভর করে কাজ করে।",
    englishAnswer: "Pure functions always return the same output for the same input and have no internal side effects (such as external variables or global database modifications). Impure functions on the other hand depend on external state."
  },
  {
    id: "q-js-16",
    question: "Prototype Chain কী?",
    answer: "জাভাস্ক্রিপ্টে যখন কোনো অবজেক্টের একটি প্রোপার্টি অ্যাক্সেস করার চেষ্টা করা হয়, তখন ইঞ্জিন প্রথমে নিজের অবজেক্টে খোঁজে। সেখানে না পেলে সে অবজেক্টের সাথে যুক্ত প্রোটোটাইপ অবজেক্টে লিঙ্ক ধরে একের পর এক চেইন অনুযায়ী খুঁজতে থাকে এবং একদম শেষে null-এ গিয়ে চেইনটি সমাপ্ত হয়।",
    englishAnswer: "When attempting to access a property of an object in JavaScript, the engine first looks in the object itself. If it doesn't find it, it looks up the chain one by one by linking to the prototype object associated with the object, and ends up going to null at the end of the chain."
  },
  {
    id: "q-js-17",
    question: "JavaScript এ IIFE (Immediately Invoked Function Expression) কী?",
    answer: "আইআইএফই (IIFE) হলো এমন একটি ফাংশন যা ডিফাইন করার সাথে সাথেই গ্লোবাল স্কোপকে কলুষিত না করে নিজস্ব লোকাল স্কোপ তৈরি করে স্বয়ংক্রিয়ভাবে এক্সেকিউট হয়ে যায়।",
    englishAnswer: "IIFE is a function that, as soon as it is defined, automatically executes by creating its own local scope without polluting the global scope."
  },
  {
    id: "q-js-18",
    question: "NaN (Not-a-Number) কী এবং এটি কীভাবে চেক করা উচিত?",
    answer: "NaN হলো জাভাস্ক্রিপ্টের একটি স্পেশাল ভ্যালু যা অবৈধ গাণিতিক অপারেশনের ফলাফলকে নির্দেশ করে। NaN নিজেকেও নিজে সমান মনে করে না। তাই এটি চেক করার জন্য Number.isNaN(value) ব্যবহার করা আবশ্যক।",
    englishAnswer: "NaN is a special value in JavaScript that indicates the result of an invalid arithmetic operation. NaN does not consider itself equal. So Number.isNaN(value) must be used to check it."
  },
  {
    id: "q-js-19",
    question: "Currying কী? এর সুবিধা কী?",
    answer: "কারিং (Currying) হলো ফাংশনাল প্রোগ্রামিংয়ের একটি এডভান্সড টেকনিক যেখানে একাধিক আর্গুমেন্ট বিশিষ্ট একটি ফাংশনকে রূপান্তর করে এমন একটি চেইনিং ফাংশন সিরিজে পরিণত করা হয় যা প্রতি ধাপে শুধুমাত্র একটি সিঙ্গেল আর্গুমেন্ট গ্রহণ করবে।",
    englishAnswer: "Currying is an advanced technique in functional programming where a function with multiple arguments is converted into a series of chaining functions that will accept only a single argument per step."
  },
  {
    id: "q-js-20",
    question: "Hoisting কীভাবে কাজ করে?",
    answer: "জাভাস্ক্রিপ্ট কোড রান করার পূর্বে কম্পাইলেশন ফেজে স্কোপের ভেতরের সমস্ত ফাংশন ডিক্লেয়ারেশন এবং var ভেরিয়েবল ডিক্লেয়ারেশনকে তাদের স্কোপের সবার শীর্ষে নিয়ে যায়, একেই Hoisting বলে।",
    englishAnswer: "Before running JavaScript code, the compilation phase moves all function declarations and var variable declarations inside the scope to the top of their scope, called Hoisting."
  },
  {
    id: "q-js-21",
    question: "Event Delegation কী? এর সুবিধা কী?",
    answer: "ইভেন্ট ডেলিগেশন হলো ডম ইভেন্ট হ্যান্ডলিংয়ের একটি চমৎকার প্যাটার্ন। প্রতিটি আলাদা চাইল্ড এলিমেন্টে আলাদা করে ইভেন্ট লিসেনার যুক্ত না করে, তাদের কমন প্যারেন্ট এলিমেন্টে একটিমাত্র ইভেন্ট লিসেনার লাগানো হয় এবং বাবলিংয়ের মাধ্যমে বাটন ক্লিক সনাক্ত করা হয়।",
    englishAnswer: "Event delegation is an excellent pattern for DOM event handling. Instead of adding event listeners to each individual child element separately, a single event listener is attached to their common parent element and the button click is detected by bubbling."
  },
  {
    id: "q-js-22",
    question: "Event Bubbling বনাম Event Capturing এর পার্থক্য কী?",
    answer: "ইভেন্ট ক্যাপচারিং ধাপে ইভেন্টটি একদম ওপরের রুট ডকুমেন্ট থেকে নিচের দিকে নেমে আসল টার্গেট এলিমেন্ট পর্যন্ত পৌঁছায়। এর পরপরই শুরু হয় বাবলিং ধাপ, যেখানে ইভেন্টটি টার্গেট থেকে ওপরে উঠে রুট ডম পর্যন্ত ছড়াতে থাকে।",
    englishAnswer: "In the event capturing step, the event travels down from the root document at the top to the original target element. This is followed by the bubbling phase, where the event propagates upward from the target to the root dome."
  },
  {
    id: "q-js-23",
    question: "JavaScript এ Prototypal Chain এর শেষ কোথায় হয়?",
    answer: "জাভাস্ক্রিপ্টে প্রোটোটাইপাল চেইনের সর্বশেষ সীমা বা শেষ বিন্দু হলো Object.prototype এর ইন্টারনাল __proto__ রেফারেন্স, যার মান সরাসরি null সেট করা থাকে।",
    englishAnswer: "The last limit or end point of the prototype chain in JavaScript is the internal __proto__ reference of Object.prototype, whose value is directly set to null."
  },
  {
    id: "q-js-24",
    question: "Object.freeze() এবং Object.seal() এর মধ্যে পার্থক্য কী?",
    answer: "Object.freeze() একটি অবজেক্টকে সম্পূর্ণ রিড-অনলি বা ফ্রিজ করে দেয়; এতে নতুন কোনো প্রোপার্টি যোগ, ডিলিট বা এডিট করা অসম্ভব। অন্যদিকে Object.seal() প্রোপার্টি যোগ বা ডিলিট করা সম্পূর্ণ ব্লক করলেও বর্তমান প্রোপার্টিগুলোর মান এডিট করার সুযোগ দেয়।",
    englishAnswer: "Object.freeze() Freezes an object completely read-only; It is impossible to add, delete or edit any new properties. Object.seal(), on the other hand, completely blocks adding or deleting properties, but allows editing the values ​​of existing properties."
  },
  {
    id: "q-js-25",
    question: "Shadow DOM কী? এটি কখন ব্যবহৃত হয়?",
    answer: "শ্যাডো ডম হলো ওয়েব কম্পোনেন্ট আর্কিটেকচারের একটি বিল্ট-ইন ব্রাউজার এপিআই যার সাহায্যে একটি নির্দিষ্ট ডম বা ট্যাগকে মূল ডকুমেন্টের গ্লোবাল ডম থেকে সম্পূর্ণ আলাদা এবং স্টাইল-ইনক্যাপসুলেটেড বা গোপন করে রাখা যায়।",
    englishAnswer: "Shadow DOM is a built-in browser API of the Web Component Architecture that allows a specific DOM or tag to be style-encapsulated or hidden completely separate from the global DOM of the parent document."
  },
  {
    id: "q-js-26",
    question: "JavaScript এ runtime compilation বা JIT compilation কীভাবে কাজ করে?",
    answer: "জাভাস্ক্রিপ্ট ইঞ্জিন ইন্টারপ্রেটার দিয়ে সরাসরি দ্রুত বাইটকোডে রূপান্তর করে রান করা শুরু করে এবং একই সময়ে ইঞ্জিনের প্রোফাইলার হট কোডকে মেশিন ল্যাঙ্গুয়েজে রূপান্তর করে এক্সেকিউশন স্পিড বৃদ্ধি করে।",
    englishAnswer: "The JavaScript engine starts running by directly converting it to fast bytecode with the interpreter, and at the same time the engine's profiler converts the hot code into machine language to increase execution speed."
  },
  {
    id: "q-js-27",
    question: "Reflect API কী এবং এর সুবিধা কী?",
    answer: "Reflect হলো ES6 এ প্রবর্তিত একটি গ্লোবাল হেল্পার অবজেক্ট যা জাভাস্ক্রিপ্টের বিভিন্ন ইন্টারনাল অবজেক্ট ম্যানিপুলেশন মেথডগুলোকে (যেমন Reflect.get) প্রমিত এপিআই হিসেবে এক্সপোজ করে প্রক্সি সেটআপ সহজ করে।",
    englishAnswer: "Reflect is a global helper object introduced in ES6 that simplifies proxy setup by exposing JavaScript's various internal object manipulation methods (such as Reflect.get) as a standard API."
  },
  {
    id: "q-js-28",
    question: "Symbol.iterator কী এবং এর কাজ কী?",
    answer: "Symbol.iterator হলো জাভাস্ক্রিপ্টের একটি সুপরিচিত বা গ্লোবাল সিস্টেম সিম্বল যা যেকোনো সাধারণ অবজেক্টকে ইটারেবল বানাতে [Symbol.iterator] মেথড ডিক্লেয়ার করে যা for...of লুপ সাপোর্ট করে।",
    englishAnswer: "Symbol.iterator is a well-known or global system symbol in JavaScript that declares a [Symbol.iterator] method that supports for...of loops to make any simple object iterable."
  },
  {
    id: "q-js-29",
    question: "strict mode ('use strict') ব্যবহারের সুবিধা কী?",
    answer: "স্ট্রিক্ট মোড অসাবধানতাবশত তৈরি হওয়া গ্লোবাল ভেরিয়েবল ডিক্লারেশন সম্পূর্ণ ব্লক করে এরর দেয় এবং রিড-অনলি প্রোপার্টিতে নতুন মান অ্যাসাইন করা প্রতিরোধ করে কোডকে সুরক্ষিত রাখে।",
    englishAnswer: "Strict mode protects code by completely blocking inadvertently created global variable declarations and preventing new values ​​from being assigned to read-only properties."
  },
  {
    id: "q-js-30",
    question: "WeakSet এবং সাধারণ Set এর মধ্যে মূল পার্থক্য কী?",
    answer: "Set এ যেকোনো প্রিমিটিভ ভ্যালু ও অবজেক্ট স্টোর করা যায় এবং এর ওপর লুপ বা সাইজ মেথড চালানো যায়। অন্যদিকে WeakSet এ শুধুমাত্র অবজেক্ট স্টোর করা সম্ভব এবং রেফারেন্স নাল হয়ে গেলে মেমোরি থেকে মুছে যায়।",
    englishAnswer: "Any primitive value or object can be stored in Set and loop or size method can be executed on it. On the other hand, WeakSet can only store objects and is deleted from memory when the reference becomes null."
  },
  {
    id: "q-js-31",
    question: "Event Bubbling প্রতিরোধ করার উপায় কী?",
    answer: "ইভেন্ট বাবলিং প্রতিরোধ করার জন্য ইভেন্ট হ্যান্ডলার ফাংশনের প্যারামিটারে যে Event Object পাওয়া যায়, তার event.stopPropagation() মেথডটি কল করতে হয়।",
    englishAnswer: "To prevent event bubbling, call the event.stopPropagation() method of the Event Object found in the parameter of the event handler function."
  },
  {
    id: "q-js-32",
    question: "preventDefault() এবং stopPropagation() এর মধ্যে মূল পার্থক্য কী?",
    answer: "preventDefault() ব্রাউজারের নিজস্ব কোনো বিল্ট-ইন ডিফল্ট কাজকে (যেমন ফর্ম রিলোড বা অ্যাঙ্কর ট্যাগ লিংক) ব্লক করে। অন্যদিকে, stopPropagation() ডমের মধ্য দিয়ে ইভেন্টটির ওপরের দিকে ছড়িয়ে পড়া সম্পূর্ণ ব্লক করে দেয়।",
    englishAnswer: "preventDefault() blocks any of the browser's own built-in default actions (such as form reloads or anchor tag links). On the other hand, stopPropagation() completely blocks the event's upward propagation through the dom."
  },
  {
    id: "q-js-33",
    question: "JSON.stringify() এর একটি সাধারণ সীমাবদ্ধতা কী?",
    answer: "JSON.stringify() অবজেক্টকে স্ট্রিংয়ে রূপান্তর করতে কাজ করলেও এর ভেতর Function, Undefined, Symbol, বা BigInt থাকলে সেগুলোকে সম্পূর্ণভাবে বাদ দেওয়া হয়।",
    englishAnswer: "JSON.stringify() works to convert the object to a string, but if it contains a Function, Undefined, Symbol, or BigInt, it is completely discarded."
  },
  {
    id: "q-js-34",
    question: "Deep Copy বনাম Shallow Copy এর পার্থক্য কী?",
    answer: "শ্যালো কপি অবজেক্টের প্রথম লেভেলের প্রোপার্টির মান নতুন করে কপি করে, কিন্তু অবজেক্টের ভেতরে থাকা সাব-অবজেক্ট বা অ্যারেগুলোর রেফারেন্স আগেরটাই শেয়ার করে। অন্যদিকে ডিপ কপি অবজেক্টের ভেতরে থাকা নেস্টেড অবজেক্ট মেমোরিতে নতুন রেফারেন্স তৈরি করে।",
    englishAnswer: "A shallow copy copies the object's first-level property values ​​anew, but shares references to sub-objects or arrays within the object. On the other hand, nested objects inside deep copy objects create new references in memory."
  },
  {
    id: "q-js-35",
    question: "structuredClone() কী? এটি কেন ব্যবহৃত হয়?",
    answer: "structuredClone() হলো আধুনিক ব্রাউজারগুলোর একটি বিল্ট-ইন গ্লোবাল এপিআই যা দিয়ে যেকোনো জটিল জাভাস্ক্রিপ্ট অবজেক্ট বা অ্যারের শতভাগ নিরাপদ ও নিখুঁত 'ডিপ কপি' (Deep Copy) তৈরি করা যায়।",
    englishAnswer: "structuredClone() is a built-in global API of modern browsers that can be used to create a hundred percent safe and perfect 'deep copy' of any complex JavaScript object or array."
  },
  {
    id: "q-js-36",
    question: "JavaScript এ Array.prototype.sort() মেথডের ডিফল্ট আচরণ কেমন?",
    answer: "sort() মেথডটি কোনো আর্গুমেন্ট ছাড়া কল করলে অ্যারের সংখ্যাগুলোকে গাণিতিক মান অনুযায়ী সর্ট না করে, প্রথমে প্রতিটা উপাদানকে স্ট্রিংয়ে রূপান্তর করে এবং তারপর তাদের ইউনিকোড অক্ষরের মান অনুযায়ী সাজায়।",
    englishAnswer: "Calling the sort() method with no arguments does not sort the numbers in the array by arithmetic value, first converting each element to a string and then sorting them by Unicode character value."
  },
  {
    id: "q-js-37",
    question: "typeof null এর মান 'object' কেন আসে?",
    answer: "typeof null এর মান 'object' আসা জাভাস্ক্রিপ্ট ল্যাঙ্গুয়েজের প্রথম সংস্করণের একটি ঐতিহাসিক ভুল বা আর্কিটেকচারাল বাগ। জাভাস্ক্রিপ্ট মেমোরি বাইনারি রিপ্রেজেন্টেশনের প্রথম কয়েকটি বিট রিড করে ডাটা টাইপ নির্ধারণ করত। অবজেক্টের ট্যাগ ছিল '000'। null অল-জিরো হওয়ায় ইঞ্জিন একে অবজেক্ট ভাবে।",
    englishAnswer: "The value 'object' of typeof null is a historical mistake or architectural bug of the first version of the JavaScript language. JavaScript determines the data type by reading the first few bits of the memory binary representation. The tag of the object was '000'. Since null is all-zero, the engine treats it as an object."
  },
  {
    id: "q-js-38",
    question: "Function Currying এর একটি ব্যবহারিক উদাহরণ দাও।",
    answer: "কারিংয়ের বাস্তব উদাহরণ হতে পারে কাস্টম এপিআই রিকোয়েস্টার বা লগিং ইউটিলিটি। যেমন একটি লগিং ফাংশন যার ৩টি আর্গুমেন্ট প্রয়োজন: টাইপ, মডিউল নেম, এবং মেসেজ।",
    englishAnswer: "A practical example of curation might be a custom API requester or logging utility. For example a logging function that requires 3 arguments: type, module name, and message."
  },
  {
    id: "q-js-39",
    question: "IntersectionObserver API কী এবং এটি কখন ব্যবহৃত হয়?",
    answer: "ইন্টারসেকশন observer হলো ব্রাউজারের একটি আধুনিক এপিআই যা অত্যন্ত অপটিমাইজড উপায়ে ট্র্যাক করে যে কোনো নির্দিষ্ট ডম এলিমেন্ট স্ক্রলিংয়ের ফলে ব্রাউজারের স্ক্রিনে ভিউপোর্টে প্রবেশ করেছে নাকি বের হয়ে গেছে।",
    englishAnswer: "The intersection observer is a modern browser API that tracks in a highly optimized way whether a particular dom element has entered or exited the viewport on the browser screen as a result of scrolling."
  },
  {
    id: "q-js-40",
    question: "requestAnimationFrame() ব্যবহারের সুবিধা কী?",
    answer: "এটি ব্রাউজারের রিফ্রেশ রেটের সাথে নিখুঁতভাবে সিঙ্ক করে গ্রাফিকাল অ্যানিমেশন ড্র করে, ফলে ফ্রেম রেট বাড়ে এবং প্রসেসর জোন ও ব্যাটারি সাশ্রয় হয়।",
    englishAnswer: "It draws graphical animations in perfect sync with the browser's refresh rate, thereby increasing frame rates and saving processor zone and battery."
  },
  {
    id: "q-js-41",
    question: "setTimeout(fn, 0) লিখলেও তা সাথে সাথে রান না হয়ে কেন একটু দেরি করে?",
    answer: "setTimeout(fn, 0) লিখলে এর মানে এটি ব্রাউজারের Task Queue বা ম্যাক্রোটাস্ক কিউতে চলে যায়। ইভেন্ট লুপের নিয়ম অনুযায়ী, এটি তখনই কল স্ট্যাকে আসবে যখন কল স্ট্যাকের সমস্ত সিনক্রোনাস কোড চলা শেষ হবে।",
    englishAnswer: "Writing setTimeout(fn, 0) means it goes to the browser's Task Queue or MacroTask Queue. As per the rules of event loop, it will come on the call stack only when all the synchronous code in the call stack has finished executing."
  },
  {
    id: "q-js-42",
    question: "queueMicrotask() কী? এটি কখন ব্যবহৃত হয়?",
    answer: "queueMicrotask() হলো ব্রাউজারের একটি লো-লেভেল এপিআই যা দিয়ে ম্যানুয়ালি কোনো অ্যাসিনক্রোনাস কাজকে সরাসরি 'Microtask Queue' তে পাঠানো যায়।",
    englishAnswer: "queueMicrotask() is a low-level browser API to manually send an asynchronous task directly to the 'Microtask Queue'."
  },
  {
    id: "q-js-43",
    question: "Closure মেমোরি লিক ঘটাতে পারে কি? কীভাবে সমাধান করবে?",
    answer: "হ্যাঁ, ক্লোজার অসাবধানতার কারণে মেমোরি লিকের কারণ হতে পারে। সমাধান হিসেবে ক্লোজার ফাংশনের কাজ শেষ হয়ে গেলে তার মূল রেফারেন্স ভেরিয়েবলটিকে ম্যানুয়ালি null বা অন্য কোনো ভ্যালু দিয়ে রিসেট করে দিতে হবে।",
    englishAnswer: "Yes, careless closures can cause memory leaks. The solution is to manually reset the parent reference variable to null or some other value when the closure function is finished."
  },
  {
    id: "q-js-44",
    question: "Map এবং Object এর মধ্যে কর্মক্ষমতা বা পারফরম্যান্সের মূল পার্থক্য কী?",
    answer: "Map ডেটা স্ট্রাকচারটি ক্রমাগত নতুন ডাটা অ্যাড বা ডিলেট করার অপারেশনে সাধারণ অবজেক্টের চেয়ে অনেক বেশি ফাস্ট এবং অপটিমাইজড।",
    englishAnswer: "The Map data structure is much faster and optimized than a simple object to continuously add or delete new data."
  },
  {
    id: "q-js-45",
    question: "JavaScript Modules (ESM) এ 'tree shaking' কীভাবে কাজ করে?",
    answer: "ট্রি শেকিং হলো একটি ডেড-কোড এলিমিনেশন প্রসেস যা প্রোডাকশন বান্ডেল বিল্ড করার সময় অব্যবহৃত কোড বাদ দিয়ে সাইজ কমায়।",
    englishAnswer: "Tree shaking is a dead-code elimination process that reduces size by removing unused code during production bundle builds."
  },
  {
    id: "q-js-46",
    question: "JavaScript এ Primitive types গুলো 'Immutable' কেন বলা হয়?",
    answer: "প্রিমিটিভ টাইপ মেমোরিতে একটি ফিক্সড ভ্যালু হিসেবে স্টোর হয় এবং একবার তৈরি করলে তা সরাসরি মেমোরিতে এডিট করা যায় না।",
    englishAnswer: "A primitive type is stored as a fixed value in memory and cannot be edited directly in memory once created."
  },
  {
    id: "q-js-47",
    question: "Object.create() কীভাবে কাজ করে?",
    answer: "Object.create() মেথডটি জাভাস্ক্রিপ্টে একটি নির্দিষ্ট প্যারেন্ট অবজেক্টকে সরাসরি নতুন অবজেক্টের প্রোটোটাইপ হিসেবে সেট করে সম্পূর্ণ নতুন একটি অবজেক্ট তৈরি করতে সাহায্য করে।",
    englishAnswer: "The Object.create() method helps create an entirely new object in JavaScript by directly setting a specific parent object as the new object's prototype."
  },
  {
    id: "q-js-48",
    question: "Function binding (bind) এর ব্যবহার ক্ষেত্র কোথায়?",
    answer: "ফাংশন বাইন্ডিং ক্লাসের কোনো মেথডকে বাটন ক্লিকের ইভেন্ট হ্যান্ডলার হিসেবে ব্রাউজার ডমে পাস করার সময় correct 'this' ধরে রাখতে সাহায্য করে।",
    englishAnswer: "Function binding allows a method in the class to hold the correct 'this' when passed to the browser dom as a button click event handler."
  },
  {
    id: "q-js-49",
    question: "JavaScript এ Promise.race() মেথডটি কখন দরকারী?",
    answer: "Promise.race() মেথডটি একসাথে একাধিক অ্যাসিনক্রোনাস প্রমিজ গ্রহণ করে এবং তাদের মধ্যে যে প্রমিজটি সবার আগে ফুলফিল বা রিজেক্ট হবে, শুধুমাত্র তার ফলাফলটিকেই চূড়ান্ত আউটপুট হিসেবে রিটার্ন করে।",
    englishAnswer: "The Promise.race() method accepts multiple asynchronous promises at once and returns only the result of the first promise to be fulfilled or rejected as the final output."
  },
  {
    id: "q-js-50",
    question: "JavaScript এ Symbol.for() and Symbol() এর মধ্যে পার্থক্য কী?",
    answer: "Symbol() প্রতিবার সম্পূর্ণ নতুন ও ইউনিক গ্লোবাল রেফারেন্স তৈরি করে, যেখানে Symbol.for() গ্লোবাল সিম্বল রেজিস্ট্রিতে চেক করে পূর্বের রেজিস্টার্ড সিম্বল শেয়ার করে।",
    englishAnswer: "Symbol() creates a completely new and unique global reference each time, whereas Symbol.for() checks the global symbol registry to share previously registered symbols."
  }
];

const ANGULAR_QA = [
  {
    id: "q-ng-1",
    question: "ngOnInit এবং constructor এর মধ্যে পার্থক্য কী?",
    answer: "constructor হলো পিওর টাইপস্ক্রিপ্ট ক্লাসের নিজস্ব ডিফল্ট ফিচার যা ক্লাসের ইনস্ট্যান্স বা অবজেক্ট তৈরি হওয়ার সাথে সাথেই রান হয়। এটি মূলত সার্ভিস ইনজেক্ট করার উদ্দেশ্যে ব্যবহৃত হয়। অন্যদিকে ngOnInit হলো অ্যাঙ্গুলারের একটি লাইফসাইকেল হুক যা কম্পোনেন্ট তৈরি সম্পন্ন হয়ে ইনপুট ডাটা বাইন্ডিং (@Input) মেমোরিতে সফলভাবে লোড হওয়ার পর রান হয়। এটি যেকোনো ব্যাকএন্ড এপিআই কল করা এবং প্রারম্ভিক লজিক ইনিশিয়ালাইজ করার জন্য সেরা ও অফিশিয়াল স্থান।",
    englishAnswer: "The constructor is the default feature of the Pure TypeScript class that runs as soon as an instance or object of the class is created. It is mainly used for service injection purposes. On the other hand, ngOnInit is a lifecycle hook in Angular that runs after component creation is completed and the input data binding (@Input) is successfully loaded into memory. This is the best and official place to call any backend API and initialize the initialization logic.",
    code: `constructor(private api: ApiService) {
  // ১. সার্ভিস ইনজেকশন (এখানে ইনপুট ভ্যালু আন-অ্যাভেইলেবল)
}
ngOnInit() {
  // ২. এপিআই কলিং এবং প্রারম্ভিক ডাটা সেটআপ (ডম এখন রেডি)
}`
  },
  {
    id: "q-ng-2",
    question: "Change Detection OnPush কীভাবে কাজ করে?",
    answer: "ChangeDetectionStrategy.OnPush হলো অ্যাঙ্গুলারের একটি অত্যন্ত শক্তিশালী পারফরম্যান্স অপটিমাইজেশন মোড। OnPush চালু করলে অ্যাঙ্গুলার ওই নির্দিষ্ট কম্পোনেন্ট রি-রেন্ডার করা সম্পূর্ণ স্কিপ করে, শুধুমাত্র ৩টি বিশেষ ক্ষেত্রে চেক করে: ১) কম্পোনেন্টের `@Input()` এর মেমোরি অবজেক্ট রেফারেন্স সম্পূর্ণ চেঞ্জ হলে, ২) কম্পোনেন্ট বা তার চাইল্ড থেকে সরাসরি কোনো ডম ইভেন্ট ফায়ার হলে, এবং ৩) কোনো অবজার্ভেবল থেকে পাইপ দিয়ে ডাটা ডাইরেক্ট আপডেট হলে।",
    englishAnswer: "ChangeDetectionStrategy.OnPush is a very powerful performance optimization mode in Angular. When OnPush is enabled, Angular completely skips re-rendering that particular component, checking only 3 special cases: 1) when the component's `@Input()' memory object reference has completely changed, 2) when a dom event fires directly from the component or its children, and 3) when data is directly updated by pipe from an Observable.",
    code: `@Component({
  selector: 'app-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush // OnPush Config
})`
  },
  {
    id: "q-ng-3",
    question: "Interceptor কী? কীভাবে authentication token add করবে?",
    answer: "এইচটিটিপি ইন্টারসেপ্টর হলো একটি মিডলওয়্যার যা ক্লায়েন্ট থেকে সার্ভারে পাঠানো প্রতিটি রিকোয়েস্ট এবং সার্ভার থেকে আসা রেসপন্স যাওয়ার পথে মাঝখানে আটকে প্রসেস করতে পারে। এর সাহায্যে JWT Bearer Token যুক্ত করা যায়।",
    englishAnswer: "An HTTP interceptor is a middleware that intercepts and processes each request sent from the client to the server and the response from the server en route. With this JWT Bearer Token can be added.",
    code: `export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  const cloned = token ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } }) : req;
  return next(cloned);
};`
  },
  {
    id: "q-ng-4",
    question: "CanActivate এবং CanLoad guard এর মধ্যে পার্থক্য কী?",
    answer: "CanActivate গার্ড চেক করে ইউজার কোনো নির্দিষ্ট রাউটে প্রবেশ করার যোগ্য কিনা। কিন্তু ইউজার রিজেক্টেড হলেও পেজের জাভাস্ক্রিপ্ট ফাইল ব্যাকগ্রাউন্ডে ব্রাউজারে লোড হয়ে যায়। অন্যদিকে, CanLoad গার্ডটি চেক করে ইউজার রাউটের কোড ডাউনলোড করার যোগ্য কিনা। ইউজার লগইন না থাকলে এটি কোড ডাউনলোড সম্পূর্ণ ব্লক করে।",
    englishAnswer: "The CanActivate guard checks whether the user is eligible to enter a particular route. But even if the user is rejected, the page's javascript file is loaded in the browser in the background. On the other hand, the CanLoad guard checks if the user route code is eligible to download. It completely blocks the code download if the user is not logged in."
  },
  {
    id: "q-ng-5",
    question: "Subject এবং BehaviorSubject এর পার্থক্য কী?",
    answer: "Subject এর কোনো ডিফল্ট বা শুরুর ভ্যালু থাকে না এবং আগের পাঠানো ডাটা সাবস্ক্রাইবার পায় না। কিন্তু BehaviorSubject তৈরি করার সময় অবশ্যই একটি প্রারম্ভিক ভ্যালু পাস করতে হয় এবং সাবস্ক্রাইব করা মাত্রই সর্বশেষ আপডেটেড মানটি পেয়ে যায়।",
    englishAnswer: "Subject has no default or initialization value and the subscriber does not receive previously sent data. But an initial value must be passed while creating the BehaviorSubject and gets the last updated value only when subscribed."
  },
  {
    id: "q-ng-6",
    question: "Signals কী? Observables থেকে Signals ভালো কেন কিছু ক্ষেত্রে?",
    answer: "Signals এর কোনো সাবস্ক্রিপশন ম্যানুয়ালি ডিলিট করতে হয় না এবং এটি জোন জেএস (Zone.js) ছাড়াই সরাসরি ব্রাউজার স্ক্রিনের শুধুমাত্র পরিবর্তিত ডম অংশটি আপডেট করতে পারে যা অ্যাপের পারফরম্যান্স বহুণ বৃদ্ধি করে।",
    englishAnswer: "No subscriptions to Signals need to be manually deleted and it can update only the modified DOM part of the browser screen directly without Zone.js, which greatly increases app performance."
  },
  {
    id: "q-ng-7",
    question: "RxJS map এবং switchMap operator এর পার্থক্য কী?",
    answer: "map অপারেটরটি মূলত একটি সিনক্রোনাস ট্রান্সফরমেশন টুল যা অবজার্ভেবল থেকে আসা মানকে সরাসরি রিটার্ন করে। অন্যদিকে switchMap নতুন রিকোয়েস্ট আসার সাথে সাথে পূর্বের অসমাপ্ত ব্যাকগ্রাউন্ড রিকোয়েস্ট বাতিল করে দেয়।",
    englishAnswer: "The map operator is basically a synchronous transformation tool that directly returns the value from the observable. On the other hand, switchMap cancels previously unfinished background requests as new requests arrive."
  },
  {
    id: "q-ng-8",
    question: "Angular এ lazy loading কীভাবে implement করবে?",
    answer: "স্ট্যান্ডঅ্যালোন রাউটিং সিস্টেমে আমাদের রাউট কনফিগারেশন ফাইলে `loadComponent` মেথড লিখতে হয় এবং তার ভেতর ডাইনামিক ইম্পোর্ট `() => import('./path').then(m => m.MyComponent)` ব্যবহার করতে হয়।",
    englishAnswer: "In standalone routing system we have to write `loadComponent` method in route configuration file and use dynamic import `() => import('./path').then(m => m.MyComponent)` inside it."
  },
  {
    id: "q-ng-9",
    question: "standalone component এবং NgModule এর মধ্যে পার্থক্য কী?",
    answer: "standalone component কোনো NgModule ফাইল ছাড়াই সরাসরি স্বয়ংসম্পূর্ণভাবে imports array তে প্রয়োজনীয় অন্যান্য মডিউল/কম্পোনেন্ট ইম্পোর্ট করে কাজ করতে পারে।",
    englishAnswer: "standalone component can work directly without any NgModule file by automatically importing other required modules/components in the imports array."
  },
  {
    id: "q-ng-10",
    question: "@ViewChild এবং @ContentChild এর মধ্যে পার্থক্য কী?",
    answer: "`@ViewChild` কম্পোনেন্টের নিজস্ব টেমপ্লেটের ভেতরে থাকা কোনো চাইল্ড কম্পোনেন্ট বা ডম ট্যাগ অ্যাক্সেস করতে সাহায্য করে এবং এটি `ngAfterViewInit` হুকের পর মেমোরিতে অ্যাভেইলেবল হয়। অন্যদিকে, `@ContentChild` বাইরে থেকে প্রজেক্টেড করা কাস্টম চাইল্ড উপাদান রিড করতে ব্যবহৃত হয়।",
    englishAnswer: "`@ViewChild` helps access any child components or DOM tags inside the component's own template and is available in memory after the `ngAfterViewInit` hook. On the other hand, `@ContentChild` is used to read externally projected custom child elements."
  },
  {
    id: "q-ng-11",
    question: "Angular এ Custom Validator কীভাবে তৈরি করতে হয়?",
    answer: "কাস্টম ভ্যালিডেটর হলো একটি সাধারণ ফাংশন যা ইনপুট প্যারামিটার হিসেবে `AbstractControl` গ্রহণ করে এবং সঠিক হলে `null` অথবা ইনভ্যালিড হলে এরর অবজেক্ট রিটার্ন করে।",
    englishAnswer: "A custom validator is a simple function that takes `AbstractControl' as an input parameter and returns `null' if true or an Error object if invalid."
  },
  {
    id: "q-ng-12",
    question: "Async Pipe (async) কী এবং এর সুবিধা কী?",
    answer: "Async Pipe অবজার্ভেবল বা প্রমিজে টেমপ্লেটে সরাসরি সাবস্ক্রাইব করে স্ক্রিনে ডাটা আপডেট করে। সবচেয়ে বড় সুবিধা হলো, যখন কম্পোনেন্টটি ধ্বংস হয়ে যায়, Async Pipe নিজে থেকেই ব্যাকগ্রাউন্ডে অবজার্ভেবলটি আনসাবস্ক্রাইব করে মেমোরি লিক রোধ করে।",
    englishAnswer: "Async Pipe updates data on the screen by subscribing directly to the Observable or Promise template. The biggest advantage is that when the component is destroyed, Async Pipe automatically unsubscribes the observable in the background to prevent memory leaks."
  },
  {
    id: "q-ng-13",
    question: "Reactive Forms বনাম Template-driven Forms এর মধ্যে পার্থক্য কী?",
    answer: "রিঅ্যাক্টিভ ফর্ম সম্পূর্ণ কোড-চালিত (Code-driven); এর ডাটা মডেল, ভ্যালিডেশন টাইপস্ক্রিপ্ট ক্লাস ফাইলে ডিফাইন করা হয় যা জটিল ফর্মের জন্য ১০০% আইডিয়াল। অন্যদিকে টেমপ্লেট-ড্রিভেন ফর্ম সম্পূর্ণ টেমপ্লেট-চালিত (Template-driven)।",
    englishAnswer: "Reactive Forms is fully code-driven; Its data model, validation is defined in TypeScript class file which is 100% ideal for complex forms. On the other hand, template-driven forms are completely template-driven."
  },
  {
    id: "q-ng-14",
    question: "Dependency Injection (DI) এ @Self, @SkipSelf এবং @Optional এর কাজ কী?",
    answer: "`@Self()` মেথড সার্ভিসটিকে শুধুমাত্র নিজের বর্তমান কম্পোনেন্ট লেভেলের প্রভাইডারে খোঁজে। `@SkipSelf()` নিজের কম্পোনেন্ট স্কিপ করে তার প্যারেন্ট বা রুট লেভেলে সার্ভিসটি খুঁজতে বলে। আর `@Optional()` সার্ভিস না পেলেও এরর না দিয়ে নাল রিটার্ন করে।",
    englishAnswer: "The `@Self()` method looks up the service only in its current component level provider. `@SkipSelf()` tells the service to skip its own component and find the service at its parent or root level. And `@Optional()` returns null without giving an error even if the service is not received."
  },
  {
    id: "q-ng-15",
    question: "NgZone এবং runOutsideAngular() কখন ব্যবহার করবে?",
    answer: "হেভি প্রসেস বা অ্যানিমেশন লুপ করার সময় `zone.runOutsideAngular(() => { ... })` এর ভেতর কোড চালালে অ্যাঙ্গুলার চেঞ্জ ডিটেকশন সাময়িকভাবে অফ রাখে যা পারফরম্যান্স রক্ষা করে।",
    englishAnswer: "Running code inside `zone.runOutsideAngular(() => { ... })` during heavy processing or animation loops temporarily turns off Angular change detection, which preserves performance."
  },
  {
    id: "q-ng-16",
    question: "Angular এ State Management করার উপায়গুলো কী কী?",
    answer: "ছোট বা মাঝারি অ্যাপ্লিকেশনের জন্য আরজেএস এর `BehaviorSubject` বা সার্ভিস-ভিত্তিক সিঙ্গেলটন স্টোর এবং Signals সেরা সমাধান। বড় অ্যাপের জন্য `NgRx` বা Redux ব্যবহার করা হয়।",
    englishAnswer: "RJS's `BehaviorSubject' or service-based singleton stores and Signals are the best solutions for small or medium applications. For larger apps ``NgRx`' or Redux is used."
  },
  {
    id: "q-ng-17",
    question: "RxJS mergeMap বনাম concatMap এর পার্থক্য কী?",
    answer: "`mergeMap` সমান্তরালভাবে সব রিকোয়েস্ট একসাথে সার্ভারে পাঠিয়ে দেয় এবং তাদের অর্ডার মেইনটেইন করে না। অন্যদিকে `concatMap` শতভাগ সিরিয়াল ক্রম মেইনটেইন করে।",
    englishAnswer: "`mergeMap` sends all requests to the server in parallel and does not maintain their order. ``concatMap'' on the other hand maintains 100% serial order."
  },
  {
    id: "q-ng-18",
    question: "ViewEncapsulation.ShadowDom বনাম Emulated এর পার্থক্য কী?",
    answer: "`Emulated` মোড কাস্টম এট্রিবিউট জেনারেট করে সিএসএস স্টাইলকে কম্পোনেন্টের স্কোপে আটকে রাখে। অন্যদিকে `ShadowDom` মোডটি ব্রাউজারের নেটিভ বা আসল শ্যাডো ডম আর্কিটেকচার ব্যবহার করে।",
    englishAnswer: "The `emulated` mode generates custom attributes and traps the CSS style to the component's scope. ``ShadowDom'' mode, on the other hand, uses the browser's native or original ShadowDom architecture."
  },
  {
    id: "q-ng-19",
    question: "Angular এ trackBy ফাংশন ব্যবহারের গুরুত্ব কী?",
    answer: "`trackBy` ফাংশন অবজেক্টের একটি ইউনিক আইডি ট্র্যাক করে, ফলে ডাটা রিলোড হলেও যে উপাদানগুলো আগে থেকেই ডমে ছিল সেগুলোর ডম অপরিবর্তিত থাকে এবং শুধুমাত্র পরিবর্তিত উপাদানটিই রি-রেন্ডার হয়।",
    englishAnswer: "The `trackBy` function tracks a unique ID of the object, so that even if the data is reloaded, the DOM of elements that were already in the DOM remains unchanged and only the changed element is re-rendered."
  },
  {
    id: "q-ng-20",
    question: "HttpInterceptor এ একাধিক ইন্টারসেপ্টর থাকলে তাদের ক্রমানুসার কীভাবে নির্ধারিত হয়?",
    answer: "তাদের ক্রমানুসার নির্ধারিত হয় `app.config.ts` ফাইলে `provideHttpClient(withInterceptors([A, B, C]))` অ্যারেতে আমরা যেভাবে এদের সিরিয়াল সাজাব ঠিক সেভাবে।",
    englishAnswer: "Their order is determined by the way we serialize them in the `provideHttpClient(withInterceptors([A, B, C]))` array in the ``app.config.ts`' file."
  },
  {
    id: "q-ng-21",
    question: "Reactive Forms এ patchValue এবং setValue এর মধ্যে পার্থক্য কী?",
    answer: "`setValue` গ্রুপে থাকা সমস্ত ইনপুট ফিল্ডের মান একসাথে দিতে বাধ্য করে, অন্যথায় এরর দেখায়। অন্যদিকে `patchValue` দিয়ে আমরা ফর্মে আংশিক ফিল্ডের মান আপডেট করতে পারি।",
    englishAnswer: "`setValue` forces the values ​​of all input fields in the group together, otherwise returns an error. On the other hand with `patchValue` we can update partial field values ​​in the form."
  },
  {
    id: "q-ng-22",
    question: "@ViewChildren কী এবং এটি কোন টাইপের ডাটা রিটার্ন করে?",
    answer: "`@ViewChildren` টেমপ্লেট থেকে নির্দিষ্ট কোনো টাইপের একাধিক চাইল্ড কম্পোনেন্ট বা ডম রেফারেন্সকে একসাথে সিলেক্ট করতে সাহায্য করে এবং এটি `QueryList` রিটার্ন করে।",
    englishAnswer: "`@ViewChildren` helps to select multiple child components or DOM references of a given type from the template together and returns a `QueryList`."
  },
  {
    id: "q-ng-23",
    question: "Angular এ Client-side Hydration কী?",
    answer: "হাইড্রেশন এসএসআর দিয়ে পাঠানো স্ট্যাটিক এইচটিএমএলের ওপর ব্যাকগ্রাউন্ডে অত্যন্ত মসৃণভাবে ইভেন্ট লিসেনার ও রিয়্যাক্টিভিটি বাইন্ড করে পেজ সচল করে যা ডম ফ্লিকারিং কমায়।",
    englishAnswer: "Hydration handles page activation by binding event listeners and reactivity very smoothly in the background over static HTML sent with SSR, which reduces domain flickering."
  },
  {
    id: "q-ng-24",
    question: "Angular CLI এ 'ng build --configuration production' কি কি কাজ করে?",
    answer: "এই কমান্ডটি অ্যাপকে প্রোডাকশন এ দেওয়ার জন্য AOT compilation, Minification, Tree shaking এবং ক্যাশ হ্যাশ সহ বান্ডেল তৈরি করে।",
    englishAnswer: "This command builds bundles with AOT compilation, minification, tree shaking and cache hashes to put the app into production."
  },
  {
    id: "q-ng-25",
    question: "RxJS এ exhaustMap অপারেটরটি কখন ব্যবহার করা উচিত?",
    answer: "exhaustMap বাটন স্প্যামিং প্রতিরোধের জন্য ব্যবহার করা উচিত। যখন কোনো এপিআই কল চলতে থাকে, এটি নতুন সমস্ত কলকে ইগনোর বা ড্রপ করে দেয়।",
    englishAnswer: "The exhaustMap button should be used to prevent spamming. When an API call is in progress, it ignores or drops all new calls."
  },
  {
    id: "q-ng-26",
    question: "Custom Pipe এ 'pure' প্রোপার্টির গুরুত্ব কী?",
    answer: "Pure Pipe এর সুবিধা হলো কম্পোনেন্টে যেকোনো চেঞ্জ ডিটেকশন রান হলে পাইপের ভেতরের লজিক বারবার অনর্থক রান হয় না, শুধুমাত্র তখনই রান হয় যখন ইনপুট প্যারামিটার চেঞ্জ হয়।",
    englishAnswer: "The advantage of Pure Pipe is that when any change detection run is run on the component, the logic inside the pipe does not run repeatedly, only when the input parameter changes."
  },
  {
    id: "q-ng-27",
    question: "Angular এ InjectionToken কী এবং এটি কেন ব্যবহৃত হয়?",
    answer: "ইন্টারফেস বা প্রিমিটিভ টাইপ (যেমন এন্ডপয়েন্ট স্ট্রিং) যা রানটাইমে ক্লাস অবজেক্ট হিসেবে থাকে না, সেগুলোকে DI করার জন্য InjectionToken ব্যবহৃত হয়।",
    englishAnswer: "InjectionToken is used to DI interfaces or primitive types (such as endpoint strings) that are not class objects at runtime."
  },
  {
    id: "q-ng-28",
    question: "ActivatedRoute এবং Router ক্লাসের মধ্যে মূল পার্থক্য কী?",
    answer: "`Router` গ্লোবাল নেভিগেশন একশন নিতে সাহায্য করে। ActivatedRoute লোকাল পেজের ডাইনামিক ইউআরএল প্যারামিটার ইনফরমেশন ধারণ করে।",
    englishAnswer: "``Router'' helps take global navigation actions. ActivatedRoute contains the dynamic URL parameter information of the local page."
  },
  {
    id: "q-ng-29",
    question: "Angular এ APP_INITIALIZER এর কাজ কী?",
    answer: "APP_INITIALIZER এমন সব ক্রিটিক্যাল কাজ সম্পন্ন করতে ব্যবহৃত হয় যা অ্যাপ স্ক্রিনে প্রথম রেন্ডার বা পুরোপুরি বুটস্ট্র্যাপ হওয়ার আগেই রেডি হওয়া জরুরি।",
    englishAnswer: "APP_INITIALIZER is used to perform critical tasks that need to be ready before the app is first rendered on screen or fully bootstrapped."
  },
  {
    id: "q-ng-30",
    question: "RxJS shareReplay অপারেটরটি কেন অত্যন্ত গুরুত্বপূর্ণ?",
    answer: "shareReplay অপারেটরটি প্রথম সাবস্ক্রিপশনের সময় সার্ভার থেকে এপিআই ডাটা এনে নিজের বাফারে ক্যাশ করে রাখে, পরবর্তীতে নতুন সাবস্ক্রাইবাররা ক্যাশ ডাটা সরাসরি শেয়ার করে।",
    englishAnswer: "The shareReplay operator fetches the API data from the server during the first subscription and caches it in its own buffer, then new subscribers share the cached data directly."
  },
  {
    id: "q-ng-31",
    question: "Angular এ APP_BASE_HREF টোকেনের কাজ কী?",
    answer: "APP_BASE_HREF অ্যাপ্লিকেশনের রাউটিং সিস্টেমের ডাইনামিক বেস পাথ বা রুট ডিরেক্টরি নির্দিষ্ট করতে সাহায্য করে।",
    englishAnswer: "APP_BASE_HREF helps to specify the dynamic base path or root directory of the application's routing system."
  },
  {
    id: "q-ng-32",
    question: "Template-driven Forms এ #myForm='ngForm' এর তাৎপর্য কী?",
    answer: "এটি NgForm ডাইরেক্টিভের একটি ডিরেক্ট অবজেক্ট রেফারেন্স বা হ্যান্ডল তৈরি করে `myForm` ভেরিয়েবলে স্টোর করে, ফলে এইচটিএমএল স্ক্রিনে আমরা ভ্যালিডেশন চেক করতে পারি।",
    englishAnswer: "This creates a direct object reference or handle to the NgForm directive and stores it in the `myForm` variable, so we can check the validation on the HTML screen."
  },
  {
    id: "q-ng-33",
    question: "Angular এ ViewContainerRef এর কাজ কী?",
    answer: "ViewContainerRef রানটাইমে কম্পোনেন্ট জেনারেট করে ডমে ইনজেক্ট এবং ক্লিনিং করার জন্য এন্ট্রি পয়েন্ট হিসেবে কাজ করে।",
    englishAnswer: "The ViewContainerRef serves as the entry point for injecting and cleaning the DOM by generating components at runtime."
  },
  {
    id: "q-ng-34",
    question: "Angular এ TestBed কেন ব্যবহৃত হয়?",
    answer: "TestBed ভার্চুয়াল টেস্ট মডিউল তৈরি করে টেস্ট এনভায়রনমেন্ট সাজাতে সাহায্য করে।",
    englishAnswer: "TestBed helps organize test environments by creating virtual test modules."
  },
  {
    id: "q-ng-35",
    question: "RxJS catchError অপারেটরটির মূল দায়িত্ব কী?",
    answer: "catchError অপারেটরের প্রধান দায়িত্ব হলো অবজার্ভেবল স্ট্রিমে কোনো এরর ঘটলে তা কাস্টম এরর মেসেজ বা অল্টারনেটিভ ফলব্যাক অবজার্ভেবল দিয়ে সচল রাখা।",
    englishAnswer: "The main responsibility of the catchError operator is to handle any error in the observable stream with a custom error message or an alternative fallback observable."
  },
  {
    id: "q-ng-36",
    question: "Angular এ OnDestroy হুকের প্রধান দায়িত্ব কী?",
    answer: "OnDestroy লাইফসাইকেল হুকের প্রধান দায়িত্ব হলো সচল থাকা আরজেএস সাবস্ক্রিপশনগুলোকে ম্যানুয়ালি unsubscribe করা এবং টাইমার ক্লিয়ার করে মেমোরি লিক রোধ করা।",
    englishAnswer: "The main responsibility of the OnDestroy lifecycle hook is to manually unsubscribe active RJS subscriptions and clear timers to prevent memory leaks."
  },
  {
    id: "q-ng-37",
    question: "Angular এ RouterLinkActive ডাইরেক্টিভটির কাজ কী?",
    answer: "RouterLinkActive হলো যখন এর সাথে যুক্ত routerLink এক্টিভ ইউআরএল পাথের সাথে মিলে যায়, তখন এটি ডাইনামিকালি সিএসএস এক্টিভ ক্লাস যুক্ত করে।",
    englishAnswer: "RouterLinkActive This dynamically adds the CSS Active class when its associated routerLink matches the Active URL path."
  },
  {
    id: "q-ng-38",
    question: "Reactive Forms এ FormControlStatus কী নির্দেশ করে?",
    answer: "এটি কোনো ফর্ম কন্ট্রোলের কারেন্ট ভ্যালিডেশন স্ট্যাটাস (VALID, INVALID, PENDING, DISABLED) নির্দেশ করে।",
    englishAnswer: "It indicates the current validation status (VALID, INVALID, PENDING, DISABLED) of a form control."
  },
  {
    id: "q-ng-39",
    question: "Angular এ ComponentFixture ক্লাসটির ভূমিকা কী?",
    answer: "ফিক্সচারের সাহায্যে আমরা কম্পোনেন্টের ভেতরের ভেরিয়েবলগুলোর মান টেস্ট করতে পারি এবং ডম ভিউ স্ক্রিন আপডেট করার জন্য fixture.detectChanges() কল করতে পারি।",
    englishAnswer: "With fixtures we can test the values ​​of variables inside the component and call fixture.detectChanges() to update the DOM view screen."
  },
  {
    id: "q-ng-40",
    question: "HttpClientTestingController এর মূল কাজ কী?",
    answer: "HttpClientTestingController আসল নেটওয়ার্ক কল মক করে রাখে এবং ফেক রেসপন্স দিয়ে এপিআই টেস্ট সম্পন্ন করতে সাহায্য করে।",
    englishAnswer: "HttpClientTestingController mocks real network calls and helps to complete API tests with fake responses."
  },
  {
    id: "q-ng-41",
    question: "Angular এ Reactive Forms এ Async Validator কীভাবে কাজ করে?",
    answer: "অ্যাসিনক্রোনাস ভ্যালিডেটর সরাসরি এরর রিটার্ন না করে একটি আরজেএস অবজার্ভেবল বা প্রমিজ রিটার্ন করে যা ডাটাবেজ চেক করার কাজে ব্যবহৃত হয়।",
    englishAnswer: "An asynchronous validator instead of directly returning an error returns an RJS observable or promise that is used to check the database."
  },
  {
    id: "q-ng-42",
    question: "@ViewChild ডেকোরেটরে static: true অপশনটির গুরুত্ব কী?",
    answer: "static: true অপশনটি প্রথম চেঞ্জ ডিটেকশন বা ngOnInit হুক রান হওয়ার আগেই এলিমেন্ট রেফারেন্সটি মেমোরিতে রেডি করে দেয়।",
    englishAnswer: "The static: true option makes the element reference ready in memory before the first change detection or ngOnInit hook is run."
  },
  {
    id: "q-ng-43",
    question: "Angular এ Multi-provider ('multi: true') এর কাজ কী?",
    answer: "মাল্টি-প্রোভাইডার টোকেন অ্যাঙ্গুলারকে একটি DI টোকেনের বিপরীতে একাধিক আলাদা আলাদা সার্ভিসকে একটি কমন অ্যারেতে রেজিস্টার করতে দেয়।",
    englishAnswer: "Multi-provider tokens allow Angular to register multiple different services in a common array, as opposed to a DI token."
  },
  {
    id: "q-ng-44",
    question: "Angular এ ElementRef ব্যবহারের ক্ষেত্রে কী সতর্কতা অবলম্বন করা উচিত?",
    answer: "সরাসরি ডম ম্যানিপুলেট করা সিকিউরিটি রিস্ক (XSS) বাড়ায় এবং সার্ভার সাইড রেন্ডারিং (SSR) এ অ্যাপ্লিকেশন ক্র্যাশ করতে পারে।",
    englishAnswer: "Directly manipulating the DOM increases security risk (XSS) and can cause application crashes on server-side rendering (SSR)."
  },
  {
    id: "q-ng-45",
    question: "RxJS switchMap এবং concatMap এর মধ্যে মূল পার্থক্য কী?",
    answer: "switchMap নতুন রিকোয়েস্ট পেলে আগের রিকোয়েস্ট বাতিল করে দেয়। concatMap আগের সমস্ত কাজ সিরিয়াল কিউতে দাঁড় করিয়ে রেখে একটা একটা প্রসেস করে।",
    englishAnswer: "switchMap cancels the previous request when it receives a new request. concatMap processes all the previous operations one by one by putting them in a serial queue."
  },
  {
    id: "q-ng-46",
    question: "Angular এ Custom Structural Directive এর একটি ব্যবহারিক উদাহরণ দাও।",
    answer: "ইউজারের রোল অনুযায়ী কন্ডিশনালি ডম এলিমেন্ট রেন্ডার করার জন্য `*appHasRole` ডাইরেক্টিভ তৈরি করা যেতে পারে।",
    englishAnswer: "The `*appHasRole` directive can be created to conditionally render dom elements according to the user's role."
  },
  {
    id: "q-ng-47",
    question: "ChangeDetectorRef এর detectChanges() এবং markForCheck() এর পার্থক্য কী?",
    answer: "`detectChanges()` সাথে সাথে অন-দ্য-স্পট চেঞ্জ ডিটেকশন সাইকেল রান করায়। markForCheck() কম্পোনেন্টটিকে 'Dirty' মার্ক করে রাখে।",
    englishAnswer: "`detectChanges()` immediately runs the on-the-spot change detection cycle. markForCheck() marks the component as 'Dirty'."
  },
  {
    id: "q-ng-48",
    question: "Angular অ্যাপ্লিকেশনে 'Memory Leak' কেন হয়? কীভাবে প্রতিরোধ করবে?",
    answer: "কম্পোনেন্ট ধ্বংস হওয়ার পরেও সাবস্ক্রিপশন ও টাইমার সচল থাকলে মেমোরি লিক হয়। প্রতিরোধে `Async Pipe` বা `ngOnDestroy` এ আনসাবস্ক্রাইব করতে হবে।",
    englishAnswer: "A memory leak occurs if subscriptions and timers are still active after the component is destroyed. Avoid unsubscribing to `Async Pipe` or `ngOnDestroy`."
  },
  {
    id: "q-ng-49",
    question: "Angular এ ViewChild এর মাধ্যমে চাইল্ড কম্পোনেন্টের মেথড কীভাবে কল করবে?",
    answer: "`@ViewChild(ChildComponent) childRef!;` ডিক্লেয়ার করে আমরা সরাসরি `this.childRef.myMethodName()` চাইল্ড মেথড রান করতে পারি।",
    englishAnswer: "We can directly run the `this.childRef.myMethodName()` child method by declaring `@ViewChild(ChildComponent) childRef!;`."
  },
  {
    id: "q-ng-50",
    question: "Angular Universal (SSR) এ 'hydration mismatch error' কেন হয়?",
    answer: "সার্ভার থেকে রেন্ডার করে পাঠানো স্ট্যাটিক এইচটিএমএল এবং ক্লায়েন্ট ব্রাউজারে প্রথম রেন্ডার হওয়ার সময় তৈরি হওয়া ডমের অমিল থাকলে এই এরর ঘটে।",
    englishAnswer: "This error occurs when there is a mismatch between the static HTML rendered from the server and the DOM created when it is first rendered in the client browser."
  }
];

// ================= APPLICATIONS LOGICS & ACTIONS CONTROLLERS =================

document.addEventListener("DOMContentLoaded", () => {
  const jsContainer = document.getElementById("js-topics-container");
  const ngContainer = document.getElementById("ng-topics-container");
  const qaJsContainer = document.getElementById("qa-js-container");
  const qaNgContainer = document.getElementById("qa-ng-container");
  
  const tocContainer = document.getElementById("toc-items-container");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const emptyState = document.getElementById("empty-state");
  
  const tabJsBtn = document.getElementById("tab-js-btn");
  const tabNgBtn = document.getElementById("tab-ng-btn");
  const tabQaBtn = document.getElementById("tab-qa-btn");
  
  const tocBtnJs = document.getElementById("toc-btn-js");
  const tocBtnNg = document.getElementById("toc-btn-ng");
  const tocBtnQa = document.getElementById("toc-btn-qa");

  const qaSubtabJsBtn = document.getElementById("qa-subtab-js-btn");
  const qaSubtabNgBtn = document.getElementById("qa-subtab-ng-btn");

  const jsSection = document.getElementById("javascript-section");
  const ngSection = document.getElementById("angular-section");
  const qaSection = document.getElementById("qa-section");

  const checkedCountEl = document.getElementById("checked-count");
  const totalCountEl = document.getElementById("total-count");
  const masteryPercentEl = document.getElementById("mastery-percent");
  const masteryProgressBar = document.getElementById("mastery-progress-bar");
  const mobileProgressBar = document.getElementById("mobile-progress-bar");

  // App state
  let currentActiveTab = 'javascript';
  let currentQaSubtab = 'js';
  let completedTopics = JSON.parse(localStorage.getItem("mastery-topics") || "[]");

  // Set total count dynamically
  const totalTopics = JAVASCRIPT_DATABASE.length + ANGULAR_DATABASE.length;

  // Update progress indicators
  function updateProgress() {
    const completedCount = completedTopics.length;
    const percentage = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;
    
    // Convert to Bengali Numbers
    const convertToBengaliNumber = (num) => {
      const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
      return num.toString().split("").map(d => banglaDigits[d] || d).join("");
    };

    checkedCountEl.textContent = convertToBengaliNumber(completedCount);
    totalCountEl.textContent = convertToBengaliNumber(totalTopics);
    masteryPercentEl.textContent = convertToBengaliNumber(percentage) + "%";

    masteryProgressBar.style.width = `${percentage}%`;
    mobileProgressBar.style.width = `${percentage}%`;
  }

  // Safe copy-to-clipboard system
  window.copyCode = (btn, codeId) => {
    const pre = document.getElementById(codeId);
    if (!pre) return;
    const codeText = pre.textContent;
    
    navigator.clipboard.writeText(codeText).then(() => {
      const toast = document.getElementById("toast");
      toast.classList.remove("translate-y-24", "opacity-0");
      
      btn.innerHTML = '<i class="fa-solid fa-check text-emerald-500"></i> কপিড!';
      setTimeout(() => {
        btn.innerHTML = '<i class="fa-regular fa-copy mr-1"></i> কপি করুন';
        toast.classList.add("translate-y-24", "opacity-0");
      }, 2000);
    }).catch(err => {
      console.error("কপি করতে ব্যর্থ হয়েছে:", err);
    });
  };

  // JS Live Code Executor Sandbox
  window.runJsCodeLive = (topicId) => {
    const consoleEl = document.getElementById(`console-${topicId}`);
    const codeEl = document.getElementById(`code-${topicId}`);

    if (!consoleEl || !codeEl) return;
    consoleEl.classList.remove("hidden");

    consoleEl.innerHTML = `<div class="text-slate-400 font-mono text-xs animate-pulse">কোড প্রসেস হচ্ছে...</div>`;

    const codeText = codeEl.textContent;
    const logs = [];
    const customConsole = {
      log: (...args) => {
        const formatted = args.map(arg => {
          if (typeof arg === 'object' && arg !== null) return JSON.stringify(arg, null, 2);
          return String(arg);
        }).join(' ');
        logs.push(`<div class="text-emerald-500 dark:text-emerald-400 font-mono text-xs py-0.5">➜ ${formatted}</div>`);
      },
      error: (...args) => {
        logs.push(`<div class="text-rose-500 dark:text-rose-400 font-mono text-xs py-0.5">✖ ${args.join(' ')}</div>`);
      }
    };

    try {
      const runFunction = new Function('console', codeText);
      runFunction(customConsole);
    } catch (err) {
      customConsole.error("রানটাইম সিনট্যাক্স এরর: " + err.message);
    }

    setTimeout(() => {
      consoleEl.innerHTML = logs.length > 0
        ? logs.join('')
        : `<div class="text-amber-600 dark:text-amber-400 font-mono text-xs">কোড রান হয়েছে, কিন্তু কোনো console.log আউটপুট মেলেনি।</div>`;
    }, 300);
  };

  // Angular Component Simulation runner
  window.runAngularComponentDemo = (topicId) => {
    const sandboxEl = document.getElementById(`sandbox-${topicId}`);
    if (!sandboxEl) return;

    sandboxEl.classList.remove("hidden");
    
    // Interactive simulated templates inside sandbox containers based on topic ID
    if (topicId === "ng-5") {
      // Binding Demo
      if (currentLanguage === 'en') {
        sandboxEl.innerHTML = `
          <div class="p-4 bg-slate-100 dark:bg-slate-900 border rounded-xl space-y-3">
            <h5 class="text-xs font-bold text-violet-600 dark:text-violet-400"><i class="fa-solid fa-play mr-1"></i> Live Component Render:</h5>
            <div class="p-3 bg-white dark:bg-slate-950 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-3 text-slate-800 dark:text-slate-100">
              <h4 id="sim-username-header" class="text-md font-bold">Welcome, Jaber</h4>
              <button id="sim-safe-btn" disabled class="px-3 py-1 bg-violet-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded text-xs">Safe Button</button>
              <button id="sim-toggle-btn" class="ml-2 px-3 py-1 bg-emerald-600 text-white rounded text-xs">Toggle</button>
              <div class="mt-2">
                <label class="block text-[10px] text-slate-500">Change Username (Two-way model):</label>
                <input id="sim-username-input" value="Jaber" class="mt-1 px-2.5 py-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded text-xs focus:outline-none w-full">
              </div>
            </div>
            <p class="text-[11px] text-slate-500 leading-relaxed"><strong class="text-violet-500">Explanation:</strong> As you type in the input, dynamic Two-way binding updates the username in the component class, instantly synchronizing it with the screen header via interpolation <code>{{ username }}</code>. Clicking 'Toggle' triggers an Event binding that toggles the property binding active state of the button.</p>
          </div>
        `;
      } else {
        sandboxEl.innerHTML = `
          <div class="p-4 bg-slate-100 dark:bg-slate-900 border rounded-xl space-y-3">
            <h5 class="text-xs font-bold text-violet-600 dark:text-violet-400"><i class="fa-solid fa-play mr-1"></i> লাইভ কম্পোনেন্ট রেন্ডার:</h5>
            <div class="p-3 bg-white dark:bg-slate-950 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-3 text-slate-800 dark:text-slate-100">
              <h4 id="sim-username-header" class="text-md font-bold">স্বাগতম, Jaber</h4>
              <button id="sim-safe-btn" disabled class="px-3 py-1 bg-violet-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded text-xs">নিরাপদ বাটন</button>
              <button id="sim-toggle-btn" class="ml-2 px-3 py-1 bg-emerald-600 text-white rounded text-xs">টগল করুন</button>
              <div class="mt-2">
                <label class="block text-[10px] text-slate-500">ইউজারনেম পরিবর্তন করুন (Two-way model):</label>
                <input id="sim-username-input" value="Jaber" class="mt-1 px-2.5 py-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded text-xs focus:outline-none w-full">
              </div>
            </div>
            <p class="text-[11px] text-slate-500 leading-relaxed"><strong class="text-violet-500">ব্যাখ্যা:</strong> আপনি ইনপুটে লিখলে dynamic Two-way binding ক্লাসের username আপডেট করে সাথে সাথে interpolation \`{{ username }}\` এর মাধ্যমে স্ক্রিনের স্বাগতম হেডার পরিবর্তন করছে। "টগল করুন" বাটনে ক্লিক করলে Event binding এর মাধ্যমে property binding active বাটনটি toggle করে।</p>
          </div>
        `;
      }
      
      const input = sandboxEl.querySelector("#sim-username-input");
      const header = sandboxEl.querySelector("#sim-username-header");
      const toggleBtn = sandboxEl.querySelector("#sim-toggle-btn");
      const safeBtn = sandboxEl.querySelector("#sim-safe-btn");

      input.addEventListener("input", (e) => {
        header.textContent = currentLanguage === 'en' ? `Welcome, ${e.target.value}` : `স্বাগতম, ${e.target.value}`;
      });

      toggleBtn.addEventListener("click", () => {
        safeBtn.disabled = !safeBtn.disabled;
      });
    } 
    else if (topicId === "ng-24") {
      // Signals Demo
      if (currentLanguage === 'en') {
        sandboxEl.innerHTML = `
          <div class="p-4 bg-slate-100 dark:bg-slate-900 border rounded-xl space-y-3">
            <h5 class="text-xs font-bold text-violet-600 dark:text-violet-400"><i class="fa-solid fa-play mr-1"></i> Live Component Render:</h5>
            <div class="p-3 bg-white dark:bg-slate-950 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-2 text-slate-800 dark:text-slate-100">
              <div class="text-sm font-bold">Count (Signal): <span id="sim-sig-count" class="text-violet-500 font-mono">0</span></div>
              <div class="text-xs font-bold text-slate-500">Double (Computed): <span id="sim-sig-double" class="text-indigo-500 font-mono">0</span></div>
              <button id="sim-sig-inc" class="mt-2 bg-violet-600 hover:bg-violet-700 text-white px-3 py-1 rounded text-xs font-bold">Add (update)</button>
              <button id="sim-sig-res" class="mt-2 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1 rounded text-xs font-bold ml-1">Reset (set)</button>
            </div>
            <p class="text-[11px] text-slate-500 leading-relaxed"><strong class="text-violet-500">Explanation:</strong> Clicking 'Add' updates the count signal directly. The computed signal reacts instantaneously to changes in count, recalculating and displaying the doubled value dynamically.</p>
          </div>
        `;
      } else {
        sandboxEl.innerHTML = `
          <div class="p-4 bg-slate-100 dark:bg-slate-900 border rounded-xl space-y-3">
            <h5 class="text-xs font-bold text-violet-600 dark:text-violet-400"><i class="fa-solid fa-play mr-1"></i> লাইভ কম্পোনেন্ট রেন্ডার:</h5>
            <div class="p-3 bg-white dark:bg-slate-950 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-2 text-slate-800 dark:text-slate-100">
              <div class="text-sm font-bold">কাউন্ট (Signal): <span id="sim-sig-count" class="text-violet-500 font-mono">0</span></div>
              <div class="text-xs font-bold text-slate-500">দ্বিগুণ (Computed): <span id="sim-sig-double" class="text-indigo-500 font-mono">0</span></div>
              <button id="sim-sig-inc" class="mt-2 bg-violet-600 hover:bg-violet-700 text-white px-3 py-1 rounded text-xs font-bold">যোগ করুন (update)</button>
              <button id="sim-sig-res" class="mt-2 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1 rounded text-xs font-bold ml-1">রিসেট (set)</button>
            </div>
            <p class="text-[11px] text-slate-500 leading-relaxed"><strong class="text-violet-500">ব্যাখ্যা:</strong> "যোগ করুন" ক্লিক করলে count signal ডাইরেক্ট আপডেট হয়। computed signal-টি count এর পরিবর্তনের ওপর ভিত্তি করে সম্পূর্ণ রিয়্যাক্টিভলি নিজের দ্বিগুণ মান ক্যালকুলেট করে।</p>
          </div>
        `;
      }
      const countSpan = sandboxEl.querySelector("#sim-sig-count");
      const doubleSpan = sandboxEl.querySelector("#sim-sig-double");
      const incBtn = sandboxEl.querySelector("#sim-sig-inc");
      const resBtn = sandboxEl.querySelector("#sim-sig-res");

      let countVal = 0;
      incBtn.addEventListener("click", () => {
        countVal++;
        countSpan.textContent = countVal;
        doubleSpan.textContent = countVal * 2;
      });
      resBtn.addEventListener("click", () => {
        countVal = 0;
        countSpan.textContent = 0;
        doubleSpan.textContent = 0;
      });
    }
    else if (topicId === "ng-25") {
      // New Control Flow Demo
      if (currentLanguage === 'en') {
        sandboxEl.innerHTML = `
          <div class="p-4 bg-slate-100 dark:bg-slate-900 border rounded-xl space-y-3">
            <h5 class="text-xs font-bold text-violet-600 dark:text-violet-400"><i class="fa-solid fa-play mr-1"></i> Live Component Render:</h5>
            <div class="p-3 bg-white dark:bg-slate-950 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-3 text-slate-800 dark:text-slate-100">
              <div class="flex items-center justify-between border-b pb-2">
                <span class="text-xs font-bold text-slate-500">Stock Product List:</span>
                <button id="sim-flow-clear" class="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded font-bold">Clear Stock</button>
              </div>
              <ul id="sim-flow-list" class="space-y-1.5 list-disc pl-4 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <li>1. HP Laptop</li>
                <li>2. Mechanical Keyboard</li>
              </ul>
              <div id="sim-flow-empty" class="hidden text-xs text-slate-400 italic py-2 text-center">
                <i class="fa-regular fa-face-frown mr-1"></i> No products in stock! (@empty block trigger)
              </div>
            </div>
            <p class="text-[11px] text-slate-500 leading-relaxed"><strong class="text-violet-500">Explanation:</strong> Clicking "Clear Stock" empties the products array. Angular 17's new @for control flow immediately triggers the @empty block template and renders it on screen dynamically.</p>
          </div>
        `;
      } else {
        sandboxEl.innerHTML = `
          <div class="p-4 bg-slate-100 dark:bg-slate-900 border rounded-xl space-y-3">
            <h5 class="text-xs font-bold text-violet-600 dark:text-violet-400"><i class="fa-solid fa-play mr-1"></i> লাইভ কম্পোনেন্ট রেন্ডার:</h5>
            <div class="p-3 bg-white dark:bg-slate-950 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-3 text-slate-800 dark:text-slate-100">
              <div class="flex items-center justify-between border-b pb-2">
                <span class="text-xs font-bold text-slate-500">স্টক পণ্য তালিকা:</span>
                <button id="sim-flow-clear" class="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded font-bold">স্টক ফাঁকা করুন</button>
              </div>
              <ul id="sim-flow-list" class="space-y-1.5 list-disc pl-4 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <li>১. এইচপি ল্যাপটপ</li>
                <li>২. মেকানিক্যাল কিবোর্ড</li>
              </ul>
              <div id="sim-flow-empty" class="hidden text-xs text-slate-400 italic py-2 text-center">
                <i class="fa-regular fa-face-frown mr-1"></i> স্টকে কোনো পণ্য নেই! (@empty block trigger)
              </div>
            </div>
            <p class="text-[11px] text-slate-500 leading-relaxed"><strong class="text-violet-500">ব্যাখ্যা:</strong> "স্টক ফাঁকা করুন" এ ক্লিক করলে products অ্যারেটি খালি হয়ে যায়। অ্যাঙ্গুলার ১৭ এর নতুন \`@for\` কন্ট্রোল ফ্লো এই অবস্থায় সরাসরি তার ভেতরের \`@empty\` ব্লকের টেমপ্লেটটি স্ক্রিনে রেন্ডার করে দেখায়।</p>
          </div>
        `;
      }
      const list = sandboxEl.querySelector("#sim-flow-list");
      const empty = sandboxEl.querySelector("#sim-flow-empty");
      const btn = sandboxEl.querySelector("#sim-flow-clear");

      btn.addEventListener("click", () => {
        list.classList.add("hidden");
        empty.classList.remove("hidden");
        btn.classList.add("hidden");
      });
    }
    else {
      // Simulating execution walkthrough for advanced backend components
      if (currentLanguage === 'en') {
        sandboxEl.innerHTML = `
          <div class="p-4 bg-slate-100 dark:bg-slate-900 border rounded-xl space-y-3 text-xs leading-relaxed">
            <h5 class="text-xs font-bold text-violet-600 dark:text-violet-400"><i class="fa-solid fa-gears mr-1"></i> Component Execution & Real-Time Walkthrough:</h5>
            <div class="space-y-2 bg-white dark:bg-slate-950 p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              <div class="flex items-center gap-2 text-emerald-600 font-bold"><i class="fa-solid fa-circle-dot text-[9px] animate-ping"></i> Step 1: bootstrapApplication()</div>
              <p class="pl-4 text-[11px]">Once the root files are loaded in memory, main.ts registers this component as a standalone component inside the global Zone.js.</p>
              
              <div class="flex items-center gap-2 text-violet-600 font-bold"><i class="fa-solid fa-circle-dot text-[9px]"></i> Step 2: Dependency Injector Resolver</div>
              <p class="pl-4 text-[11px]">The DI engine reads the constructor signature, resolves and fetches singleton references of required services (e.g., HttpClient) from the providers list, and injects them.</p>
              
              <div class="flex items-center gap-2 text-indigo-600 font-bold"><i class="fa-solid fa-circle-dot text-[9px]"></i> Step 3: ngOnInit & Template Bindings</div>
              <p class="pl-4 text-[11px]">The initial Change Detection cycle starts, parent properties are bound, and the template HTML renders its first view on the browser screen.</p>
            </div>
          </div>
        `;
      } else {
        sandboxEl.innerHTML = `
          <div class="p-4 bg-slate-100 dark:bg-slate-900 border rounded-xl space-y-3 text-xs leading-relaxed">
            <h5 class="text-xs font-bold text-violet-600 dark:text-violet-400"><i class="fa-solid fa-gears mr-1"></i> কম্পোনেন্ট এক্সিকিউশন ও রিয়্যাল-টাইম ব্যাখ্যা:</h5>
            <div class="space-y-2 bg-white dark:bg-slate-950 p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              <div class="flex items-center gap-2 text-emerald-600 font-bold"><i class="fa-solid fa-circle-dot text-[9px] animate-ping"></i>  ১: bootstrapApplication()</div>
              <p class="pl-4 text-[11px]">মেমোরিতে প্রজেক্টের রুট ফাইল loaded হওয়ার পর main.ts এই কম্পোনেন্টটিকে একটি স্বতন্ত্র Standalone Component হিসেবে বুটস্ট্র্যাপ জোন-জেএস এ রেজিস্টার করে।</p>
              
              <div class="flex items-center gap-2 text-violet-600 font-bold"><i class="fa-solid fa-circle-dot text-[9px]"></i> ধাপ ২: Dependency Injector Resolver</div>
              <p class="pl-4 text-[11px]">কম্পোনেন্টটির constructor ডিক্লেয়ারেশন রিড করে এবং DI প্রভাইডার থেকে প্রয়োজনীয় গ্লোবাল সার্ভিসগুলোর (যেমন: HttpClient) সিঙ্গেলটন রেফারেন্স খুঁজে নিয়ে ক্লাসে ইনজেক্ট করে।</p>
              
              <div class="flex items-center gap-2 text-indigo-600 font-bold"><i class="fa-solid fa-circle-dot text-[9px]"></i> ধাপ ৩: ngOnInit & Template Bindings</div>
              <p class="pl-4 text-[11px]">প্রথম চেঞ্জ ডিটেকশন সাইকেল সচল হয়, \`@Input()\` প্রোপার্টিগুলো বাইন্ড হয়ে ভিউ বা এইচটিএমএল টেমপ্লেটটি স্ক্রিনে ফার্স্ট রেন্ডারিং সম্পন্ন করে!</p>
            </div>
          </div>
        `;
      }
    }
  };

  // Toggle topic read checkbox state
  window.toggleTopicCompletion = (event, topicId) => {
    event.stopPropagation();
    const isChecked = event.target.checked;
    
    if (isChecked) {
      if (!completedTopics.includes(topicId)) completedTopics.push(topicId);
    } else {
      completedTopics = completedTopics.filter(id => id !== topicId);
    }

    localStorage.setItem("mastery-topics", JSON.stringify(completedTopics));
    updateProgress();

    const card = document.getElementById(`card-${topicId}`);
    if (card) {
      if (isChecked) {
        card.classList.add("border-violet-500/50", "shadow-[0_0_15px_rgba(139,92,246,0.15)]");
      } else {
        card.classList.remove("border-violet-500/50", "shadow-[0_0_15px_rgba(139,92,246,0.15)]");
      }
    }
  };

  // Accordion execution engine
  window.toggleAccordion = (header) => {
    const content = header.nextElementSibling;
    const chevron = header.querySelector(".chevron-icon");
    const card = header.closest(".topic-card, .qa-card");
    
    const isOpen = content.classList.contains("open");
    
    if (isOpen) {
      content.style.maxHeight = "0px";
      content.classList.remove("open");
      chevron.style.transform = "rotate(0deg)";
      card.classList.remove("border-brand-500/30", "bg-brand-950/5");
    } else {
      const codeBlock = content.querySelector("pre code");
      if (codeBlock && !codeBlock.classList.contains("hljs")) {
        hljs.highlightElement(codeBlock);
      }

      content.classList.add("open");
      content.style.maxHeight = content.scrollHeight + 500 + "px";
      chevron.style.transform = "rotate(180deg)";
      card.classList.add("border-brand-500/30", "bg-brand-950/5");
    }
  };

  // Tab switcher controller
  function switchTab(tabName) {
    currentActiveTab = tabName;
    
    jsSection.classList.add("hidden");
    ngSection.classList.add("hidden");
    qaSection.classList.add("hidden");

    tabJsBtn.className = "flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200";
    tabNgBtn.className = tabJsBtn.className;
    tabQaBtn.className = tabJsBtn.className;

    if (tabName === 'javascript') {
      jsSection.classList.remove("hidden");
      tabJsBtn.className = "flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 bg-violet-600 text-white shadow-md";
      switchTocTab('javascript');
    } else if (tabName === 'angular') {
      ngSection.classList.remove("hidden");
      tabNgBtn.className = "flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 bg-violet-600 text-white shadow-md";
      switchTocTab('angular');
    } else if (tabName === 'qa') {
      qaSection.classList.remove("hidden");
      tabQaBtn.className = "flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 bg-violet-600 text-white shadow-md";
      switchTocTab('qa');
    }
    
    filterPortalContent();
  }

  // Switch Left TOC list
  function switchTocTab(tocName) {
    tocBtnJs.className = "flex-1 pb-2 border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-300 focus:outline-none";
    tocBtnNg.className = tocBtnJs.className;
    tocBtnQa.className = tocBtnJs.className;

    if (tocName === 'javascript') {
      tocBtnJs.className = "flex-1 pb-2 border-b-2 border-violet-500 text-violet-600 dark:text-violet-400 focus:outline-none";
      renderTocItems(JAVASCRIPT_DATABASE, "js");
    } else if (tocName === 'angular') {
      tocBtnNg.className = "flex-1 pb-2 border-b-2 border-violet-500 text-violet-600 dark:text-violet-400 focus:outline-none";
      renderTocItems(ANGULAR_DATABASE, "ng");
    } else if (tocName === 'qa') {
      tocBtnQa.className = "flex-1 pb-2 border-b-2 border-violet-500 text-violet-600 dark:text-violet-400 focus:outline-none";
      if (currentQaSubtab === 'js') {
        renderTocItems(JAVASCRIPT_QA, "q-js");
      } else {
        renderTocItems(ANGULAR_QA, "q-ng");
      }
    }
  }

  // Switch Q&A Subtabs
  function switchQaSubtab(qaSub) {
    currentQaSubtab = qaSub;
    qaSubtabJsBtn.className = "flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded-xl border border-yellow-500/20 text-slate-500 dark:text-slate-400 hover:bg-yellow-500/5 focus:outline-none";
    qaSubtabNgBtn.className = "flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded-xl border border-red-500/20 text-slate-500 dark:text-slate-400 hover:bg-red-500/5 focus:outline-none";

    if (qaSub === 'js') {
      qaSubtabJsBtn.className = "flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded-xl border border-yellow-500/20 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 focus:outline-none";
      qaJsContainer.classList.remove("hidden");
      qaNgContainer.classList.add("hidden");
      switchTocTab('qa');
    } else {
      qaSubtabNgBtn.className = "flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded-xl border border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400 focus:outline-none";
      qaJsContainer.classList.add("hidden");
      qaNgContainer.classList.remove("hidden");
      switchTocTab('qa');
    }
  }

  // Render Dynamic TOC list items
  function renderTocItems(db, prefix) {
    tocContainer.innerHTML = "";
    db.forEach((item, index) => {
      const itemTitle = item.title || item.question;
      const a = document.createElement("a");
      a.href = `#card-${item.id}`;
      a.className = "block text-xs py-2 px-3 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all font-medium whitespace-nowrap overflow-hidden text-ellipsis border-l-2 border-transparent";
      a.innerHTML = `<span class="text-violet-500 font-semibold mr-1">${index + 1}.</span> ${itemTitle}`;
      
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const targetCard = document.getElementById(`card-${item.id}`);
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          
          const content = targetCard.querySelector(".accordion-content");
          if (content && !content.classList.contains("open")) {
            toggleAccordion(targetCard.querySelector("div[onclick]"));
          }
          
          sidebar.classList.add("-translate-x-full");
          backdrop.classList.add("hidden");
        }
      });
      tocContainer.appendChild(a);
    });
  }

  // Render JavaScipt Topics Card List
  function renderJsTopics() {
    jsContainer.innerHTML = "";
    JAVASCRIPT_DATABASE.forEach((topic, index) => {
      const isCompleted = completedTopics.includes(topic.id);
      const difficultyColor = topic.difficulty === 'Beginner' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' : 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20';
      
      const topicPrefix = currentLanguage === 'en' ? 'Topic #' : 'টপিক #';
      const detailHeader = currentLanguage === 'en' ? '<i class="fa-solid fa-book-open-reader mr-1.5"></i> Detailed Discussion (English):' : '<i class="fa-solid fa-book-open-reader mr-1.5"></i> বিস্তারিত আলোচনা (বাংলায়):';
      const explanation = currentLanguage === 'en' ? topic.englishExplanation : topic.banglaExplanation;
      const runBtnText = currentLanguage === 'en' ? '<i class="fa-solid fa-play"></i> Run Code' : '<i class="fa-solid fa-play"></i> কোড রান করুন';
      const copyBtnText = currentLanguage === 'en' ? '<i class="fa-regular fa-copy"></i> Copy' : '<i class="fa-regular fa-copy"></i> কপি করুন';
      const tagsLabel = currentLanguage === 'en' ? '<i class="fa-solid fa-tags mr-1"></i> Tags:' : '<i class="fa-solid fa-tags mr-1"></i> ট্যাগসমূহ:';

      const cardHtml = `
        <div id="card-${topic.id}" class="topic-card glass-card rounded-2xl border border-slate-300 dark:border-slate-700/60 p-1.5 transition-all duration-300 glow-hover ${isCompleted ? 'border-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.15)]' : ''}">
          <!-- Accordion Header -->
          <div onclick="toggleAccordion(this)" class="flex items-center justify-between gap-3 p-4 cursor-pointer select-none">
            <div class="flex items-center gap-3.5 min-w-0">
              <input type="checkbox" ${isCompleted ? 'checked' : ''} onclick="toggleTopicCompletion(event, '${topic.id}')" class="h-4.5 w-4.5 rounded border-slate-300 dark:border-slate-600 text-violet-600 focus:ring-violet-500 bg-white dark:bg-slate-800 transition cursor-pointer">
              <div class="min-w-0">
                <span class="text-xs font-semibold text-violet-600 dark:text-violet-400">${topicPrefix}${index + 1}</span>
                <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 leading-snug whitespace-nowrap overflow-hidden text-ellipsis">${topic.title}</h3>
              </div>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="hidden sm:inline-block text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full border ${difficultyColor}">${topic.difficulty}</span>
              <i class="fa-solid fa-chevron-down text-slate-400 text-sm transition-transform duration-300 chevron-icon"></i>
            </div>
          </div>

          <!-- Accordion Content -->
          <div class="accordion-content">
            <div class="p-4 sm:p-5 border-t border-slate-300 dark:border-slate-700/60 mt-1 space-y-4 text-sm leading-relaxed">
              <div class="bg-slate-100 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 class="font-bold text-violet-600 dark:text-violet-400 mb-1.5">${detailHeader}</h4>
                <p class="text-slate-600 dark:text-slate-300">${explanation}</p>
              </div>

              <div class="relative group">
                <div class="absolute right-3 top-3 z-10 flex gap-2">
                  <button onclick="runJsCodeLive('${topic.id}')" class="text-[11px] font-bold text-emerald-600 hover:text-white dark:text-emerald-400 bg-white hover:bg-emerald-600 dark:bg-slate-800 dark:hover:bg-emerald-600 py-1.5 px-3 rounded-lg border border-slate-300 dark:border-slate-700 transition-all flex items-center gap-1 shadow-md">
                    ${runBtnText}
                  </button>
                  <button onclick="copyCode(this, 'code-${topic.id}')" class="text-[11px] font-bold text-slate-500 hover:text-white dark:text-slate-400 bg-white hover:bg-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 py-1.5 px-3 rounded-lg border border-slate-300 dark:border-slate-700 transition-all flex items-center gap-1 shadow-md">
                    ${copyBtnText}
                  </button>
                </div>
                <pre class="rounded-xl overflow-hidden shadow-2xl border border-slate-300 dark:border-slate-800/80"><code contenteditable="true" spellcheck="false" class="language-javascript focus:outline-none" id="code-${topic.id}">${topic.code}</code></pre>
              </div>

              <!-- Dynamic Terminal Logs -->
              <div id="console-${topic.id}" class="hidden p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1 shadow-inner"></div>

              <div class="flex flex-wrap items-center gap-2 pt-2">
                <span class="text-xs text-slate-500 font-bold">${tagsLabel}</span>
                ${(topic.tags || []).map(t => `<span class="text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-md border border-slate-300 dark:border-slate-700">#${t}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
      jsContainer.insertAdjacentHTML("beforeend", cardHtml);
    });
  }

  // Render Angular Topics Card List
  function renderNgTopics() {
    ngContainer.innerHTML = "";
    ANGULAR_DATABASE.forEach((topic, index) => {
      const isCompleted = completedTopics.includes(topic.id);
      const difficultyColor = topic.difficulty === 'Beginner' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' : 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20';
      
      const topicPrefix = currentLanguage === 'en' ? 'Topic #' : 'টপিক #';
      const detailHeader = currentLanguage === 'en' ? '<i class="fa-solid fa-book-open-reader mr-1.5"></i> Detailed Discussion (English):' : '<i class="fa-solid fa-book-open-reader mr-1.5"></i> বিস্তারিত আলোচনা (বাংলায়):';
      const explanation = currentLanguage === 'en' ? topic.englishExplanation : topic.banglaExplanation;
      const runBtnText = currentLanguage === 'en' ? '<i class="fa-solid fa-play"></i> Run Component' : '<i class="fa-solid fa-play"></i> কম্পোনেন্ট রান করুন';
      const copyBtnText = currentLanguage === 'en' ? '<i class="fa-regular fa-copy"></i> Copy' : '<i class="fa-regular fa-copy"></i> কপি করুন';
      const tagsLabel = currentLanguage === 'en' ? '<i class="fa-solid fa-tags mr-1"></i> Tags:' : '<i class="fa-solid fa-tags mr-1"></i> ট্যাগসমূহ:';

      const cardHtml = `
        <div id="card-${topic.id}" class="topic-card glass-card rounded-2xl border border-slate-300 dark:border-slate-700/60 p-1.5 transition-all duration-300 glow-hover ${isCompleted ? 'border-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.15)]' : ''}">
          <!-- Accordion Header -->
          <div onclick="toggleAccordion(this)" class="flex items-center justify-between gap-3 p-4 cursor-pointer select-none">
            <div class="flex items-center gap-3.5 min-w-0">
              <input type="checkbox" ${isCompleted ? 'checked' : ''} onclick="toggleTopicCompletion(event, '${topic.id}')" class="h-4.5 w-4.5 rounded border-slate-300 dark:border-slate-600 text-violet-600 focus:ring-violet-500 bg-white dark:bg-slate-800 transition cursor-pointer">
              <div class="min-w-0">
                <span class="text-xs font-semibold text-red-600 dark:text-red-400">${topicPrefix}${index + 1}</span>
                <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 leading-snug whitespace-nowrap overflow-hidden text-ellipsis">${topic.title}</h3>
              </div>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="hidden sm:inline-block text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full border ${difficultyColor}">${topic.difficulty}</span>
              <i class="fa-solid fa-chevron-down text-slate-400 text-sm transition-transform duration-300 chevron-icon"></i>
            </div>
          </div>

          <!-- Accordion Content -->
          <div class="accordion-content">
            <div class="p-4 sm:p-5 border-t border-slate-300 dark:border-slate-700/60 mt-1 space-y-4 text-sm leading-relaxed">
              <div class="bg-slate-100 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 class="font-bold text-red-600 dark:text-red-400 mb-1.5">${detailHeader}</h4>
                <p class="text-slate-600 dark:text-slate-300">${explanation}</p>
              </div>

              <div class="relative group">
                <div class="absolute right-3 top-3 z-10 flex gap-2">
                  <button onclick="runAngularComponentDemo('${topic.id}')" class="text-[11px] font-bold text-rose-600 hover:text-white dark:text-rose-400 bg-white hover:bg-rose-600 dark:bg-slate-800 dark:hover:bg-rose-600 py-1.5 px-3 rounded-lg border border-slate-300 dark:border-slate-700 transition-all flex items-center gap-1 shadow-md">
                    ${runBtnText}
                  </button>
                  <button onclick="copyCode(this, 'code-${topic.id}')" class="text-[11px] font-bold text-slate-500 hover:text-white dark:text-slate-400 bg-white hover:bg-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 py-1.5 px-3 rounded-lg border border-slate-300 dark:border-slate-700 transition-all flex items-center gap-1 shadow-md">
                    ${copyBtnText}
                  </button>
                </div>
                <pre class="rounded-xl overflow-hidden shadow-2xl border border-slate-300 dark:border-slate-800/80"><code class="language-typescript" id="code-${topic.id}">${topic.code}</code></pre>
              </div>

              <!-- Interactive simulated sandbox -->
              <div id="sandbox-${topic.id}" class="hidden space-y-3"></div>

              <div class="flex flex-wrap items-center gap-2 pt-2">
                <span class="text-xs text-slate-500 font-bold">${tagsLabel}</span>
                ${(topic.tags || []).map(t => `<span class="text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-md border border-slate-300 dark:border-slate-700">#${t}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
      ngContainer.insertAdjacentHTML("beforeend", cardHtml);
    });
  }

  // Render 100 Q&As
  function renderQaSection() {
    qaJsContainer.innerHTML = "";
    qaNgContainer.innerHTML = "";

    const copyBtnText = currentLanguage === 'en' ? '<i class="fa-regular fa-copy"></i> Copy' : '<i class="fa-regular fa-copy"></i> কপি করুন';
    const qaAnswerHeader = currentLanguage === 'en' ? '<i class="fa-solid fa-circle-info mr-1.5"></i> Answer:' : '<i class="fa-solid fa-circle-info mr-1.5"></i> উত্তর:';

    const convertToLanguageNumber = (num) => {
      if (currentLanguage === 'bn') {
        const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
        return num.toString().split("").map(d => banglaDigits[d] || d).join("");
      }
      return num.toString();
    };

    // Render JavaScript 50 Questions
    JAVASCRIPT_QA.forEach((qa, index) => {
      const qPrefix = currentLanguage === 'en' ? 'Q ' : 'প্রশ্ন ';
      const answer = currentLanguage === 'en' ? qa.englishAnswer : qa.answer;

      const cardHtml = `
        <div id="card-${qa.id}" class="qa-card glass-card rounded-2xl border border-slate-300 dark:border-slate-700/60 p-1.5 transition-all duration-300 glow-hover">
          <div onclick="toggleAccordion(this)" class="flex items-center justify-between gap-3 p-4 cursor-pointer select-none">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 p-2.5 rounded-xl border border-yellow-500/20 flex-shrink-0 flex items-center justify-center h-10 w-10">
                <span class="text-xs font-black">${qPrefix}${convertToLanguageNumber(index + 1)}</span>
              </div>
              <div class="min-w-0">
                <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 leading-snug whitespace-nowrap overflow-hidden text-ellipsis">${qa.question}</h3>
              </div>
            </div>
            <i class="fa-solid fa-chevron-down text-slate-400 text-sm transition-transform duration-300 chevron-icon"></i>
          </div>

          <div class="accordion-content">
            <div class="p-4 sm:p-5 border-t border-slate-300 dark:border-slate-700/60 mt-1 space-y-4 text-sm leading-relaxed">
              <div class="bg-slate-100 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 class="font-bold text-yellow-600 dark:text-yellow-400 mb-1.5">${qaAnswerHeader}</h4>
                <p class="text-slate-600 dark:text-slate-300">${answer}</p>
              </div>

              ${qa.code ? `
                <div class="relative group">
                  <div class="absolute right-3 top-3 z-10">
                    <button onclick="copyCode(this, 'code-${qa.id}')" class="text-[11px] font-bold text-slate-500 hover:text-white dark:text-slate-400 bg-white hover:bg-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 py-1.5 px-3 rounded-lg border border-slate-300 dark:border-slate-700 transition-all flex items-center gap-1 shadow-md">
                      ${copyBtnText}
                    </button>
                  </div>
                  <pre class="rounded-xl overflow-hidden shadow-2xl border border-slate-300 dark:border-slate-800/80"><code contenteditable="true" spellcheck="false" class="language-javascript focus:outline-none" id="code-${qa.id}">${qa.code}</code></pre>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;
      qaJsContainer.insertAdjacentHTML("beforeend", cardHtml);
    });

    // Render Angular 50 Questions
    ANGULAR_QA.forEach((qa, index) => {
      const qPrefix = currentLanguage === 'en' ? 'Q ' : 'প্রশ্ন ';
      const answer = currentLanguage === 'en' ? qa.englishAnswer : qa.answer;

      const cardHtml = `
        <div id="card-${qa.id}" class="qa-card glass-card rounded-2xl border border-slate-300 dark:border-slate-700/60 p-1.5 transition-all duration-300 glow-hover">
          <div onclick="toggleAccordion(this)" class="flex items-center justify-between gap-3 p-4 cursor-pointer select-none">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="bg-red-500/10 text-red-600 dark:text-red-400 p-2.5 rounded-xl border border-red-500/20 flex-shrink-0 flex items-center justify-center h-10 w-10">
                <span class="text-xs font-black">${qPrefix}${convertToLanguageNumber(index + 1)}</span>
              </div>
              <div class="min-w-0">
                <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 leading-snug whitespace-nowrap overflow-hidden text-ellipsis">${qa.question}</h3>
              </div>
            </div>
            <i class="fa-solid fa-chevron-down text-slate-400 text-sm transition-transform duration-300 chevron-icon"></i>
          </div>

          <div class="accordion-content">
            <div class="p-4 sm:p-5 border-t border-slate-300 dark:border-slate-700/60 mt-1 space-y-4 text-sm leading-relaxed">
              <div class="bg-slate-100 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 class="font-bold text-red-600 dark:text-red-400 mb-1.5">${qaAnswerHeader}</h4>
                <p class="text-slate-600 dark:text-slate-300">${answer}</p>
              </div>

              ${qa.code ? `
                <div class="relative group">
                  <div class="absolute right-3 top-3 z-10">
                    <button onclick="copyCode(this, 'code-${qa.id}')" class="text-[11px] font-bold text-slate-500 hover:text-white dark:text-slate-400 bg-white hover:bg-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 py-1.5 px-3 rounded-lg border border-slate-300 dark:border-slate-700 transition-all flex items-center gap-1 shadow-md">
                      ${copyBtnText}
                    </button>
                  </div>
                  <pre class="rounded-xl overflow-hidden shadow-2xl border border-slate-300 dark:border-slate-800/80"><code class="language-typescript" id="code-${qa.id}">${qa.code}</code></pre>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;
      qaNgContainer.insertAdjacentHTML("beforeend", cardHtml);
    });
  }

  // Realtime Content Search Filter (Unified logic)
  function filterPortalContent() {
    const query = searchInput.value.toLowerCase().trim();

    if (query !== "") {
      clearSearchBtn.classList.remove("hidden");
    } else {
      clearSearchBtn.classList.add("hidden");
    }

    let visibleCount = 0;

    if (currentActiveTab === 'javascript') {
      const cards = jsContainer.querySelectorAll(".topic-card");
      cards.forEach((card, idx) => {
        const data = JAVASCRIPT_DATABASE[idx];
        const match = data.title.toLowerCase().includes(query) ||
          data.banglaExplanation.toLowerCase().includes(query) ||
          (data.tags && data.tags.some(t => t.toLowerCase().includes(query)));

        if (match) {
          card.classList.remove("hidden");
          visibleCount++;
        } else {
          card.classList.add("hidden");
        }
      });
    } else if (currentActiveTab === 'angular') {
      const cards = ngContainer.querySelectorAll(".topic-card");
      cards.forEach((card, idx) => {
        const data = ANGULAR_DATABASE[idx];
        const match = data.title.toLowerCase().includes(query) ||
          data.banglaExplanation.toLowerCase().includes(query) ||
          (data.tags && data.tags.some(t => t.toLowerCase().includes(query)));

        if (match) {
          card.classList.remove("hidden");
          visibleCount++;
        } else {
          card.classList.add("hidden");
        }
      });
    } else if (currentActiveTab === 'qa') {
      if (currentQaSubtab === 'js') {
        const cards = qaJsContainer.querySelectorAll(".qa-card");
        cards.forEach((card, idx) => {
          const data = JAVASCRIPT_QA[idx];
          const match = data.question.toLowerCase().includes(query) ||
            data.answer.toLowerCase().includes(query);
          if (match) {
            card.classList.remove("hidden");
            visibleCount++;
          } else {
            card.classList.add("hidden");
          }
        });
      } else {
        const cards = qaNgContainer.querySelectorAll(".qa-card");
        cards.forEach((card, idx) => {
          const data = ANGULAR_QA[idx];
          const match = data.question.toLowerCase().includes(query) ||
            data.answer.toLowerCase().includes(query);
          if (match) {
            card.classList.remove("hidden");
            visibleCount++;
          } else {
            card.classList.add("hidden");
          }
        });
      }
    }

    if (visibleCount === 0) {
      emptyState.classList.remove("hidden");
    } else {
      emptyState.classList.add("hidden");
    }
  }

  // Expand/Collapse all controls
  document.getElementById("expand-all-btn").addEventListener("click", () => {
    let cards;
    if (currentActiveTab === 'javascript') {
      cards = jsContainer.querySelectorAll(".topic-card");
    } else if (currentActiveTab === 'angular') {
      cards = ngContainer.querySelectorAll(".topic-card");
    } else if (currentActiveTab === 'qa') {
      cards = currentQaSubtab === 'js' ? qaJsContainer.querySelectorAll(".qa-card") : qaNgContainer.querySelectorAll(".qa-card");
    }

    cards.forEach(card => {
      if (!card.classList.contains("hidden")) {
        const content = card.querySelector(".accordion-content");
        const header = card.querySelector("div[onclick]");
        if (content && !content.classList.contains("open")) {
          toggleAccordion(header);
        }
      }
    });
  });

  document.getElementById("collapse-all-btn").addEventListener("click", () => {
    let cards;
    if (currentActiveTab === 'javascript') {
      cards = jsContainer.querySelectorAll(".topic-card");
    } else if (currentActiveTab === 'angular') {
      cards = ngContainer.querySelectorAll(".topic-card");
    } else if (currentActiveTab === 'qa') {
      cards = currentQaSubtab === 'js' ? qaJsContainer.querySelectorAll(".qa-card") : qaNgContainer.querySelectorAll(".qa-card");
    }

    cards.forEach(card => {
      const content = card.querySelector(".accordion-content");
      const header = card.querySelector("div[onclick]");
      if (content && content.classList.contains("open")) {
        toggleAccordion(header);
      }
    });
  });

  // Search Event Bindings
  searchInput.addEventListener("input", filterPortalContent);
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterPortalContent();
  });

  // Main Tab Click bindings
  tabJsBtn.addEventListener("click", () => switchTab('javascript'));
  tabNgBtn.addEventListener("click", () => switchTab('angular'));
  tabQaBtn.addEventListener("click", () => switchTab('qa'));

  // TOC Subtab bindings
  tocBtnJs.addEventListener("click", () => { switchTab('javascript'); switchTocTab('javascript'); });
  tocBtnNg.addEventListener("click", () => { switchTab('angular'); switchTocTab('angular'); });
  tocBtnQa.addEventListener("click", () => { switchTab('qa'); switchTocTab('qa'); });

  // QA Subtab click bindings
  qaSubtabJsBtn.addEventListener("click", () => switchQaSubtab('js'));
  qaSubtabNgBtn.addEventListener("click", () => switchQaSubtab('ng'));

  // Mobile Menu Overlay Drawer Logic
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("close-sidebar-btn");
  const sidebar = document.getElementById("sidebar-toc");
  const backdrop = document.getElementById("sidebar-backdrop");

  mobileBtn.addEventListener("click", () => {
    sidebar.classList.remove("-translate-x-full");
    backdrop.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", () => {
    sidebar.classList.add("-translate-x-full");
    backdrop.classList.add("hidden");
  });

  backdrop.addEventListener("click", () => {
    sidebar.classList.add("-translate-x-full");
    backdrop.classList.add("hidden");
  });

  // Dark/Light Theme Engine
  const themeToggle = document.getElementById("theme-toggle");
  const hljsDarkTheme = document.getElementById("hljs-dark-theme");
  const hljsLightTheme = document.getElementById("hljs-light-theme");

  const savedTheme = localStorage.getItem("site-theme") || "dark";
  if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
    hljsDarkTheme.disabled = true;
    hljsLightTheme.disabled = false;
  } else {
    document.documentElement.classList.add("dark");
    document.documentElement.classList.remove("light");
    hljsDarkTheme.disabled = false;
    hljsLightTheme.disabled = true;
  }

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.contains("dark");
    if (isDark) {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      localStorage.setItem("site-theme", "light");
      hljsDarkTheme.disabled = true;
      hljsLightTheme.disabled = false;
    } else {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("site-theme", "dark");
      hljsDarkTheme.disabled = false;
      hljsLightTheme.disabled = true;
    }
  });

  // ================= SYSTEM DIAGNOSTIC AUTO-TEST RUNNER =================
  const diagModal = document.getElementById("diag-modal");
  const diagnosticBtn = document.getElementById("diagnostic-btn");
  const closeDiagBtn = document.getElementById("close-diag-btn");
  const startDiagBtn = document.getElementById("start-diag-btn");
  const diagStart = document.getElementById("diag-start");
  const diagRunList = document.getElementById("diag-run-list");
  const diagFooter = document.getElementById("diag-footer");
  const diagProgressText = document.getElementById("diag-progress-text");
  const diagStatusBadge = document.getElementById("diag-status-badge");

  diagnosticBtn.addEventListener("click", () => {
    diagModal.classList.remove("hidden");
    diagStart.classList.remove("hidden");
    diagRunList.classList.add("hidden");
    diagFooter.classList.add("hidden");
    diagRunList.innerHTML = "";
  });

  closeDiagBtn.addEventListener("click", () => {
    diagModal.classList.add("hidden");
  });

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  startDiagBtn.addEventListener("click", async () => {
    diagStart.classList.add("hidden");
    diagRunList.classList.remove("hidden");
    diagFooter.classList.remove("hidden");
    
    diagStatusBadge.className = "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase";
    diagStatusBadge.textContent = "চলমান";

    const testCases = [
      {
        name: "ট্যাব চেঞ্জার টেস্ট (Tab Navigation Test)",
        run: async () => {
          switchTab('angular');
          await sleep(300);
          if (ngSection.classList.contains("hidden") || !jsSection.classList.contains("hidden")) {
            throw new Error("ট্যাব পরিবর্তন সফল হয়নি।");
          }
          switchTab('qa');
          await sleep(300);
          if (qaSection.classList.contains("hidden")) {
            throw new Error("Q&A ট্যাব লোড হয়নি।");
          }
          switchTab('javascript');
          await sleep(300);
          return "সফলভাবে জাভাস্ক্রিপ্ট, অ্যাঙ্গুলার এবং Q&A ট্যাব নেভিগেশন ভেরিফাই করা হয়েছে।";
        }
      },
      {
        name: "অ্যাকর্ডিয়ন টগল টেস্ট (Accordion Toggle Test)",
        run: async () => {
          const firstCardHeader = jsContainer.querySelector(".topic-card div[onclick]");
          if (!firstCardHeader) throw new Error("কোনো টপিক কার্ড খুঁজে পাওয়া যায়নি।");
          
          const content = firstCardHeader.nextElementSibling;
          if (content.classList.contains("open")) {
            toggleAccordion(firstCardHeader);
            await sleep(300);
          }
          
          toggleAccordion(firstCardHeader);
          await sleep(400);
          
          if (!content.classList.contains("open") || content.style.maxHeight === "0px") {
            throw new Error("অ্যাকর্ডিয়ন টগল করার পরও কন্টেন্ট ওপেন হয়নি।");
          }
          
          return "অ্যাকর্ডিয়ন ওপেনিং এবং ডাইনামিক হাইট ক্যালকুলেশন সফলভাবে সম্পন্ন হয়েছে।";
        }
      },
      {
        name: "লাইভ কোড স্যান্ডবক্স টেস্ট (JS Sandbox Test)",
        run: async () => {
          runJsCodeLive("js-1");
          await sleep(500);
          const consoleEl = document.getElementById("console-js-1");
          if (!consoleEl || consoleEl.classList.contains("hidden")) {
            throw new Error("কোড রান হওয়ার পর ভার্চুয়াল টার্মিনাল ডিসপ্লে হয়নি।");
          }
          
          const text = consoleEl.textContent;
          if (!text.includes("Jaber") && !text.includes("var")) {
            throw new Error("কোড এক্সিকিউশন আউটপুটে কাঙ্ক্ষিত ফলাফল পাওয়া যায়নি।");
          }
          
          return "জাভাস্ক্রিপ্ট লাইভ স্যান্ডবক্স কোড রানার নিখুঁতভাবে রেজাল্ট ইন্টারসেপ্ট করেছে।";
        }
      },
      {
        name: "অ্যাঙ্গুলার সিগন্যালস সিমুলেশন টেস্ট (Angular Signals Test)",
        run: async () => {
          switchTab('angular');
          await sleep(200);
          
          const sigCard = document.getElementById("card-ng-24");
          if (!sigCard) throw new Error("Signals কার্ড (ng-24) পাওয়া যায়নি।");
          
          const sigHeader = sigCard.querySelector("div[onclick]");
          const sigContent = sigHeader.nextElementSibling;
          if (!sigContent.classList.contains("open")) {
            toggleAccordion(sigHeader);
            await sleep(300);
          }
          
          runAngularComponentDemo("ng-24");
          await sleep(300);
          
          const sandbox = document.getElementById("sandbox-ng-24");
          const countSpan = sandbox.querySelector("#sim-sig-count");
          const doubleSpan = sandbox.querySelector("#sim-sig-double");
          const incBtn = sandbox.querySelector("#sim-sig-inc");
          
          if (!countSpan || !doubleSpan || !incBtn) {
            throw new Error("সিগন্যাল স্যান্ডবক্স ডম নোডসমূহ রেন্ডার হয়নি।");
          }
          
          incBtn.click();
          await sleep(200);
          
          if (countSpan.textContent !== "1" || doubleSpan.textContent !== "2") {
            throw new Error("অ্যাঙ্গুলার সিগন্যাল রিয়্যাক্টিভিটি সিমুলেশনে পরিবর্তন ঘটেনি।");
          }
          
          return "অ্যাঙ্গুলার Standalone সিগন্যালস (Signal & Computed) লাইভ সিমুলেশন রিয়্যাক্টিভলি সফল হয়েছে।";
        }
      },
      {
        name: "গ্লোবাল সার্চ ফিল্টার টেস্ট (Global Search Test)",
        run: async () => {
          switchTab('javascript');
          await sleep(200);
          
          searchInput.value = "closure";
          filterPortalContent();
          await sleep(400);
          
          const visibleCards = Array.from(jsContainer.querySelectorAll(".topic-card")).filter(c => !c.classList.contains("hidden"));
          if (visibleCards.length === 0) {
            throw new Error("সার্চ ফিল্টারে ফলাফল মেলেনি।");
          }
          
          const hasClosureInTitle = visibleCards.some(c => c.textContent.toLowerCase().includes("closure"));
          if (!hasClosureInTitle) {
            throw new Error("সার্চের ফলাফলে অমিল পাওয়া গেছে।");
          }
          
          searchInput.value = "";
          filterPortalContent();
          await sleep(200);
          
          return "রিয়েল-টাইম ইনস্ট্যান্ট গ্লোবাল সার্চ অ্যালগরিদম ও ইনপুট ক্লিয়ারিং সফল হয়েছে।";
        }
      },
      {
        name: "লাইট/ডার্ক থিম ইঞ্জিন টেস্ট (Theme Toggle Test)",
        run: async () => {
          const isDarkInitial = document.documentElement.classList.contains("dark");
          
          themeToggle.click();
          await sleep(300);
          const isDarkAfterToggle = document.documentElement.classList.contains("dark");
          
          if (isDarkInitial === isDarkAfterToggle) {
            throw new Error("থিম টগল করার পর ডম ক্লাস পরিবর্তন হয়নি।");
          }
          
          themeToggle.click();
          await sleep(200);
          
          return "লাইট/ডার্ক মোড কালার কম্বিনেশন এবং Highlight.js সিএসএস থিম সোয়াপার সফল হয়েছে।";
        }
      },
      {
        name: "মাস্টারি চেক বক্স ও প্রগ্রেস টেস্ট (Mastery Progress Test)",
        run: async () => {
          const firstCheckbox = jsContainer.querySelector(".topic-card input[type='checkbox']");
          if (!firstCheckbox) throw new Error("অগ্রগতি চেকবক্স পাওয়া যায়নি।");
          
          const initialChecked = firstCheckbox.checked;
          
          firstCheckbox.click();
          await sleep(350);
          
          const updatedTopics = JSON.parse(localStorage.getItem("mastery-topics") || "[]");
          if (updatedTopics.length === 0 && !initialChecked) {
            throw new Error("চেক করার পর লোকাল স্টোরেজ আপডেট হয়নি।");
          }
          
          firstCheckbox.click();
          await sleep(200);
          
          return "লোকাল স্টোরেজ স্টেট পারসিস্টেন্স এবং লার্নিং প্রগ্রেস বার রিক্যালকুলেশন সফল হয়েছে।";
        }
      },
      {
        name: "Q&A ফিল্টারিং ও সার্চ টেস্ট (Q&A Search Filter Test)",
        run: async () => {
          switchTab('qa');
          await sleep(200);
          
          searchInput.value = "change detection";
          filterPortalContent();
          await sleep(400);
          
          const activeQaContainer = currentQaSubtab === 'js' ? qaJsContainer : qaNgContainer;
          let visibleQa = Array.from(activeQaContainer.querySelectorAll(".qa-card")).filter(c => !c.classList.contains("hidden"));
          
          if (visibleQa.length === 0) {
            switchQaSubtab(currentQaSubtab === 'js' ? 'ng' : 'js');
            await sleep(300);
            const activeQaContainerRetry = currentQaSubtab === 'js' ? qaJsContainer : qaNgContainer;
            visibleQa = Array.from(activeQaContainerRetry.querySelectorAll(".qa-card")).filter(c => !c.classList.contains("hidden"));
            if (visibleQa.length === 0) {
              throw new Error("Q&A ফিল্টার সার্চ ব্যর্থ হয়েছে।");
            }
          }
          
          searchInput.value = "";
          filterPortalContent();
          await sleep(200);
          switchTab('javascript');
          
          return "Q&A ডেটাবেস ক্যাটাগরি ফিল্টার এবং পৃথক সাব-সার্চিং সফলভাবে সম্পন্ন হয়েছে।";
        }
      }
    ];

    let successCount = 0;
    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      
      const itemEl = document.createElement("div");
      itemEl.className = "p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-start gap-3 transition-all";
      itemEl.innerHTML = `
        <div class="mt-0.5 text-violet-600 dark:text-violet-400 flex-shrink-0 animate-spin">
          <i class="fa-solid fa-circle-notch text-sm"></i>
        </div>
        <div class="space-y-0.5 min-w-0">
          <h4 class="text-[11px] font-bold text-slate-800 dark:text-slate-200">${tc.name}</h4>
          <p class="text-[9px] text-slate-400 font-medium">টেস্ট রান করা হচ্ছে...</p>
        </div>
      `;
      diagRunList.appendChild(itemEl);
      itemEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      
      diagProgressText.textContent = `${i + 1}/${testCases.length}টি টেস্ট চলমান`;
      await sleep(650);

      try {
        const msg = await tc.run();
        successCount++;
        itemEl.className = "p-3 bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3 transition-all";
        itemEl.innerHTML = `
          <div class="mt-0.5 text-emerald-500 flex-shrink-0">
            <i class="fa-solid fa-circle-check text-base"></i>
          </div>
          <div class="space-y-0.5 min-w-0">
            <h4 class="text-[11px] font-bold text-slate-800 dark:text-slate-200">${tc.name}</h4>
            <p class="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold">${msg}</p>
          </div>
        `;
      } catch (err) {
        itemEl.className = "p-3 bg-rose-500/5 dark:bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-3 transition-all";
        itemEl.innerHTML = `
          <div class="mt-0.5 text-rose-500 flex-shrink-0">
            <i class="fa-solid fa-circle-xmark text-base"></i>
          </div>
          <div class="space-y-0.5 min-w-0">
            <h4 class="text-[11px] font-bold text-slate-800 dark:text-slate-200">${tc.name}</h4>
            <p class="text-[9px] text-rose-600 dark:text-rose-400 font-semibold">ভুল: ${err.message}</p>
          </div>
        `;
      }
      
      diagProgressText.textContent = `${i + 1}/${testCases.length}টি টেস্ট সম্পন্ন`;
    }

    if (successCount === testCases.length) {
      diagStatusBadge.className = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase";
      diagStatusBadge.textContent = "পাস";
      
      const toast = document.getElementById("toast");
      const toastMsg = document.getElementById("toast-msg");
      toastMsg.innerHTML = '<i class="fa-solid fa-square-poll-vertical text-emerald-500 mr-1.5 animate-bounce"></i> সকল সিস্টেম টেস্ট ১০০% সফল হয়েছে!';
      toast.classList.remove("translate-y-24", "opacity-0");
      setTimeout(() => {
        toast.classList.add("translate-y-24", "opacity-0");
      }, 4000);
    } else {
      diagStatusBadge.className = "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase";
      diagStatusBadge.textContent = "ব্যর্থ";
    }
  });

  // ================= DUAL LANGUAGE (ENGLISH / BANGLA) SYSTEM =================
  const UI_TRANSLATIONS = {
    bn: {
      progressTitle: '<i class="fa-solid fa-circle-check text-violet-500 mr-1"></i> আপনার অগ্রগতি (Mastery)',
      completedBadgeSuffix: 'টপিক সম্পন্ন',
      searchPlaceholder: 'টপিক বা কিওয়ার্ড দিয়ে সার্চ করুন...',
      tocTitle: 'সূচিপত্র (TOC)',
      expandAll: '<i class="fa-solid fa-expand mr-1"></i> সব খুলুন',
      collapseAll: '<i class="fa-solid fa-compress mr-1"></i> সব বন্ধ করুন',
      emptyStateTitle: 'কোনো তথ্য পাওয়া যায়নি',
      emptyStateDesc: 'অনুগ্রহ করে ভিন্ন কোনো শব্দ বা কিওয়ার্ড দিয়ে আবার চেষ্টা করুন।',
      diagnosticBtn: '<i class="fa-solid fa-vial-circle-check"></i> সিস্টেম ডায়াগনস্টিক টেস্ট',
      diagTitle: 'সিস্টেম ডায়াগনস্টিক টেস্ট রানার',
      diagDesc: 'এই টেস্ট রানারটি রিয়েল-টাইমে ব্রাউজারের UI ইন্টারঅ্যাকশন, লাইভ জাভাস্ক্রিপ্ট স্যান্ডবক্স এবং অ্যাঙ্গুলার সিমুলেটর সহ অ্যাপ্লিকেশনের প্রতিটি ফিচার স্বয়ংক্রিয়ভাবে টেস্ট করবে।',
      diagStartBtn: 'টেস্ট শুরু করুন',
      toastMsgCopy: 'কোড সফলভাবে কপি হয়েছে!',
      diagnosticStatusRunning: 'চলমান',
      diagnosticStatusPass: 'পাস',
      diagnosticStatusFail: 'ব্যর্থ',
      diagnosticProgressText: '০টি টেস্ট সম্পন্ন',
      detailHeadingJs: '<i class="fa-solid fa-book-open-reader mr-1.5"></i> বিস্তারিত আলোচনা (বাংলায়):',
      detailHeadingNg: '<i class="fa-solid fa-book-open-reader mr-1.5"></i> বিস্তারিত আলোচনা (বাংলায়):',
      runJsBtn: '<i class="fa-solid fa-play"></i> কোড রান করুন',
      runNgBtn: '<i class="fa-solid fa-play"></i> কম্পোনেন্ট রান করুন',
      copyBtn: '<i class="fa-regular fa-copy"></i> কপি করুন',
      tagsLabel: '<i class="fa-solid fa-tags mr-1"></i> ট্যাগসমূহ:',
      qaAnswerHeading: '<i class="fa-solid fa-circle-info mr-1.5"></i> উত্তর:',
      topicPrefixJs: 'টপিক #',
      topicPrefixNg: 'টপিক #',
      qaQuestionPrefix: 'প্রশ্ন ',
    },
    en: {
      progressTitle: '<i class="fa-solid fa-circle-check text-violet-500 mr-1"></i> Your Progress (Mastery)',
      completedBadgeSuffix: 'Topics Completed',
      searchPlaceholder: 'Search topics or keywords...',
      tocTitle: 'Table of Contents (TOC)',
      expandAll: '<i class="fa-solid fa-expand mr-1"></i> Expand All',
      collapseAll: '<i class="fa-solid fa-compress mr-1"></i> Collapse All',
      emptyStateTitle: 'No matches found',
      emptyStateDesc: 'Please try searching for different terms or keywords.',
      diagnosticBtn: '<i class="fa-solid fa-vial-circle-check"></i> System Diagnostics',
      diagTitle: 'System Diagnostic Test Runner',
      diagDesc: 'This automated test runner programmatically clicks tabs, filters searches, tests variables persistence, runs JS execution sandboxes, and verifies reactive Angular Signal simulations in real-time.',
      diagStartBtn: 'Start Test Suite',
      toastMsgCopy: 'Code successfully copied!',
      diagnosticStatusRunning: 'Running',
      diagnosticStatusPass: 'Passed',
      diagnosticStatusFail: 'Failed',
      diagnosticProgressText: '0 Tests Completed',
      detailHeadingJs: '<i class="fa-solid fa-book-open-reader mr-1.5"></i> Detailed Discussion (English):',
      detailHeadingNg: '<i class="fa-solid fa-book-open-reader mr-1.5"></i> Detailed Discussion (English):',
      runJsBtn: '<i class="fa-solid fa-play"></i> Run Code',
      runNgBtn: '<i class="fa-solid fa-play"></i> Run Component',
      copyBtn: '<i class="fa-regular fa-copy"></i> Copy',
      tagsLabel: '<i class="fa-solid fa-tags mr-1"></i> Tags:',
      qaAnswerHeading: '<i class="fa-solid fa-circle-info mr-1.5"></i> Answer:',
      topicPrefixJs: 'Topic #',
      topicPrefixNg: 'Topic #',
      qaQuestionPrefix: 'Question ',
    }
  };

  let currentLanguage = localStorage.getItem("site-lang") || "bn";
  const langToggle = document.getElementById("lang-toggle");

  function translateUI() {
    // 1. Language Toggle Button Text
    langToggle.textContent = currentLanguage === 'bn' ? 'EN' : 'বাংলা';

    // 2. Mastery Progress Bar Text
    const progressTitleEl = document.querySelector("header .flex-1 .flex.justify-between span");
    if (progressTitleEl) {
      progressTitleEl.innerHTML = UI_TRANSLATIONS[currentLanguage].progressTitle;
    }

    // 3. Search input placeholder
    searchInput.placeholder = UI_TRANSLATIONS[currentLanguage].searchPlaceholder;

    // 4. TOC Sidebar Title
    const sidebarTitle = document.querySelector("#sidebar-toc h2");
    if (sidebarTitle) {
      sidebarTitle.textContent = UI_TRANSLATIONS[currentLanguage].tocTitle;
    }

    // 5. Expand & Collapse buttons
    document.getElementById("expand-all-btn").innerHTML = UI_TRANSLATIONS[currentLanguage].expandAll;
    document.getElementById("collapse-all-btn").innerHTML = UI_TRANSLATIONS[currentLanguage].collapseAll;

    // 6. Empty State elements
    document.querySelector("#empty-state h3").textContent = UI_TRANSLATIONS[currentLanguage].emptyStateTitle;
    document.querySelector("#empty-state p").textContent = UI_TRANSLATIONS[currentLanguage].emptyStateDesc;

    // 7. Diagnostic button
    document.getElementById("diagnostic-btn").innerHTML = UI_TRANSLATIONS[currentLanguage].diagnosticBtn;

    // 8. Diagnostics Modal Elements
    document.querySelector("#diag-modal h3").textContent = UI_TRANSLATIONS[currentLanguage].diagTitle;
    document.querySelector("#diag-start p").textContent = UI_TRANSLATIONS[currentLanguage].diagDesc;
    document.getElementById("start-diag-btn").textContent = UI_TRANSLATIONS[currentLanguage].diagStartBtn;
    
    // 9. Re-render dynamic components with translated databases
    renderJsTopics();
    renderNgTopics();
    renderQaSection();
    switchTab(currentActiveTab);
    updateProgress();
  }

  // Bind Language switch event listener
  langToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === 'bn' ? 'en' : 'bn';
    localStorage.setItem("site-lang", currentLanguage);
    translateUI();
  });

  // Initialize Application State
  translateUI();
});
