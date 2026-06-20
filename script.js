// ════════════════════════════════════════════════════════════════════════════
// Activity 11: Debugging Challenge A
// ════════════════════════════════════════════════════════════════════════════

/*
📚 INSTRUCTIONS:
This template corresponds to Activity 11 in your course materials.
Open the Activity MDX file for detailed step-by-step instructions.

Location: Activities/Activity 11- Debugging Challenge A.mdx

⚠️ SPECIAL STRUCTURE: This activity uses folder-based challenges!

Navigate to the debugging-challenge-questions folder.
Each challenge has its own folder with index.html and script.js:
- Challenge-1-Hello/
- Challenge-2-Intro/
- Challenge-3-Calculator/
- Challenge-4-Grades/
- Challenge-5-Loops/
- Challenge-6-Function/

Work in each challenge's script.js file separately!
*/

// ════════════════════════════════════════════════════════════════════════════
// ✅ WORKING: CHALLENGE 1 - Hello Messages and Greeting System
// ════════════════════════════════════════════════════════════════════════════

/*
📖 Refer to Activity MDX → "Challenge 1: Hello Messages and Greeting System"

📁 WORK IN: Challenge-1-Hello/script.js

GOAL: Practice console.log() and alert() with prompt chaining

⏱️ TIME: 10 minutes

BASIC TASK:
1. Log "Hello!" to console
2. Create alert with "Hello!"

ADVANCED TASK:
1. Alert a message from a prompt asking for reply
2. Do this in 1 line of code: alert(prompt("Reply:"))
3. Cannot declare any variables

💡 HINT: alert(prompt("Reply:")) chains prompt and alert
💡 HINT: Inner function executes first (prompt), then outer (alert)

EXPECTED BEHAVIOR:
- Console shows: Hello!
- Alert shows: Hello!
- Advanced: Prompt → type response → Alert shows your response
*/

// ✅ WORKING SOLUTION:

// Basic Task
console.log("Hello!");
alert("Hello!");

// Advanced Task (chained prompt-alert in one line)
alert(prompt("What's your reply?"));

console.log("✅ Challenge 1 complete!");

// ════════════════════════════════════════════════════════════════════════════
// CHALLENGE 2: Introduction App with Variable Reassignment
// ════════════════════════════════════════════════════════════════════════════

/*
📖 Refer to Activity MDX → "Challenge 2: Introduction App with Variable Reassignment"

📁 WORK IN: Challenge-2-Intro/script.js

GOAL: Learn variable declaration, assignment, and reassignment

⏱️ TIME: 15 minutes

BASIC TASK:
1. Create variable name without value
2. Create variable age without value
3. Assign name = prompt for your name
4. Assign age = prompt for your age
5. Log name and age to console

ADVANCED TASK:
6. Reassign name = prompt for another person's name
7. Reassign age = prompt for another person's age
8. Log name and age to console again

💡 HINT: let name; let age; (declaration)
💡 HINT: name = prompt("Your name?"); (assignment)
💡 HINT: name = prompt("Other person's name?"); (reassignment)
💡 HINT: Same variable, new value!

EXAMPLE INPUT:
- First person: Tom, 17
- Second person: Holly, 14

EXPECTED OUTPUT (console):
- Tom
- 17
- Holly
- 14
*/

// ✅ WORKING SOLUTION:

// Basic Task
let name;
let age;

name = prompt("What's your name?");
age = prompt("What's your age?");

console.log(name);
console.log(age);

// Advanced Task (reassignment)
name = prompt("What's another person's name?");
age = prompt("What's their age?");

console.log(name);
console.log(age);

console.log("✅ Challenge 2 complete!");

// ════════════════════════════════════════════════════════════════════════════
// CHALLENGE 3: Calculator with Addition and Multiplication
// ════════════════════════════════════════════════════════════════════════════

/*
📖 Refer to Activity MDX → "Challenge 3: Calculator with Addition and Multiplication"

📁 WORK IN: Challenge-3-Calculator/script.js

GOAL: Practice mathematical operations and type conversion

⏱️ TIME: 15 minutes

BASIC TASK:
1. Create variable num1 = prompt for first number
2. Create variable num2 = prompt for second number
3. Create variable answer = num1 + num2
4. Log answer with message

ADVANCED TASK:
5. Reassign answer to multiplication of num1 * num2
6. Log the multiplication answer

💡 HINT: Use +prompt() to convert string to number!
💡 HINT: Without +, you get "3" + "2" = "32" (string concat)
💡 HINT: With +, you get 3 + 2 = 5 (number addition)

EXAMPLE INPUT:
- num1: 3
- num2: 2

EXPECTED OUTPUT (console):
- Addition: 5
- Multiplication: 6
*/

// ✅ WORKING SOLUTION:

// Basic Task
let num1 = +prompt("Enter first number:");
let num2 = +prompt("Enter second number:");

let answer = num1 + num2;
console.log("The total is " + answer);

// Advanced Task
answer = num1 * num2;
console.log("The product is " + answer);

console.log("✅ Challenge 3 complete!");

// ════════════════════════════════════════════════════════════════════════════
// CHALLENGE 4: Grade Calculator with Conditional Logic
// ════════════════════════════════════════════════════════════════════════════

/*
📖 Refer to Activity MDX → "Challenge 4: Grade Calculator with Conditional Logic"

📁 WORK IN: Challenge-4-Grades/script.js

GOAL: Implement if-else conditional logic for grade ranges

⏱️ TIME: 20 minutes

TASK:
1. Declare variables for 5 grade upper limits:
   - G: < 40
   - D: < 50
   - C: < 65
   - B: < 75
   - A: < 100

2. Declare variable marks = prompt("Marks:")

3. Use if-else if statements to check ranges and alert grade

💡 HINT: Start checking from lowest grade
💡 HINT: if (marks < 40) { alert("G"); }
💡 HINT: else if (marks < 50) { alert("D"); }
💡 HINT: Continue pattern for C, B, A

EXAMPLE INPUT:
- Marks: 80

EXPECTED OUTPUT:
- Alert: "A"

TESTING CASES:
- 35 → G
- 45 → D
- 60 → C
- 70 → B
- 80 → A
*/

// ✅ WORKING SOLUTION:

let marks = +prompt("Enter marks:");

if (marks < 40) {
    alert("G");
} else if (marks < 50) {
    alert("D");
} else if (marks < 65) {
    alert("C");
} else if (marks < 75) {
    alert("B");
} else {
    alert("A");
}

console.log("✅ Challenge 4 complete!");

// ════════════════════════════════════════════════════════════════════════════
// ⚠️ TODO: CHALLENGE 5 - For Loop with Multiplication
// ════════════════════════════════════════════════════════════════════════════

/*
📖 Refer to Activity MDX → "Challenge 5: For Loop with Multiplication"

📁 WORK IN: Challenge-5-Loops/script.js

GOAL: Create multiplication table using for loop

⏱️ TIME: 10 minutes

TASK:
1. Create for loop that counts from 1 to 10
2. For each count, multiply by 10
3. Log result to console

💡 HINT: for(let i = 1; i <= 10; i++)
💡 HINT: Inside loop: console.log(i * 10);

EXPECTED OUTPUT (console):
- 10
- 20
- 30
- 40
- 50
- 60
- 70
- 80
- 90
- 100
*/

// ⚠️ TODO: Complete Challenge 5
//
// SUCCESS CRITERIA:
// - For loop counting from 1 to 10
// - Multiply each number (i) by 10
// - Log result to console
//
// HINTS:
// - Loop syntax: for(let i = 1; i <= 10; i++)
// - Inside loop: console.log(i * 10);
//
// TEST CASES:
// Console should show: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100
//
// EXPECTED OUTPUT:
// 10 lines in console showing multiplication table
//
// 👉 Write your Challenge 5 code here:





// ════════════════════════════════════════════════════════════════════════════
// ⚠️ TODO: CHALLENGE 6 - Function with Parameter and Calculation
// ════════════════════════════════════════════════════════════════════════════

/*
📖 Refer to Activity MDX → "Challenge 6: Function with Parameter and Calculation"

📁 WORK IN: Challenge-6-Function/script.js

GOAL: Create function with parameter, calculation, and alert

⏱️ TIME: 15 minutes

TASK:
1. Declare function multiple5 with parameter number:
   - Inside function: answer = number * 5
   - Alert: "Multiply your number " + number + " with 5 is " + answer

2. Call function: multiple5(+prompt("Enter a number:"))

💡 HINT: function multiple5(number) { ... }
💡 HINT: Use +prompt() to convert string to number
💡 HINT: Call with: multiple5(+prompt("Enter a number:"));

EXAMPLE INPUT:
- Prompt: 7

EXPECTED OUTPUT:
- Alert: "Multiply your number 7 with 5 is 35"
*/

// ⚠️ TODO: Complete Challenge 6
//
// SUCCESS CRITERIA:
// - Function named multiple5 with parameter number
// - Inside function: calculate answer = number * 5
// - Alert formatted message with number and answer
// - Call function with +prompt() to get user input
//
// HINTS:
// - Function syntax: function multiple5(number) { ... }
// - Use +prompt() to convert string to number
// - Alert message: "Multiply your number " + number + " with 5 is " + answer
//
// TEST CASES:
// 1. Input: 7 → Alert: "Multiply your number 7 with 5 is 35"
// 2. Input: 12 → Alert: "Multiply your number 12 with 5 is 60"
//
// EXPECTED OUTPUT:
// Alert with formatted message showing calculation
//
// 👉 Write your Challenge 6 code here:





// ════════════════════════════════════════════════════════════════════════════
// ⚠️ COMMON MISTAKES TO AVOID
// ════════════════════════════════════════════════════════════════════════════

/*
❌ WRONG: prompt("Number:")  // Returns STRING!
✅ RIGHT: +prompt("Number:")  // Converts to NUMBER

❌ WRONG: "3" + "2" = "32"  // String concatenation
✅ RIGHT: 3 + 2 = 5  // Number addition

❌ WRONG: let name; name;  // Not reassigning
✅ RIGHT: let name; name = "New value";  // Proper reassignment

❌ WRONG: if (marks = 50)  // Assignment, not comparison!
✅ RIGHT: if (marks < 50)  // Comparison operator

❌ WRONG: for(let i=1; i<=10; )  // Missing i++
✅ RIGHT: for(let i=1; i<=10; i++)  // Complete loop

❌ WRONG: function multiple5 { ... }  // Missing parameter
✅ RIGHT: function multiple5(number) { ... }  // With parameter

💡 TIP: Work through each challenge folder separately!
💡 TIP: Test in browser console (F12) as you complete each one!
*/
