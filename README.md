# Activity 11: Debugging Challenge A - Discovery Challenge

Practice fundamental JavaScript concepts through 6 debugging exercises covering console output, variables, operators, control flow, loops, and functions.

## 🚀 Getting Started (See Results in 30 Seconds!)

```bash
chmod +x setup.sh
./setup.sh
npm start
```

Open http://localhost:8080 and navigate between challenge folders.

**Alternative:** Open `index.html` directly in any challenge folder (no live reload)

### 🎯 What's Already Working (67% Complete)

**67% of the code is implemented for you:**

- ✅ **Challenge 1**: Hello messages with console.log() and alert() (100% complete)
- ✅ **Challenge 2**: Variable declaration, assignment, and reassignment (100% complete)
- ✅ **Challenge 3**: Calculator with addition and multiplication (100% complete)
- ✅ **Challenge 4**: Grade calculator with if-else statements (100% complete)
- ⚠️ **Challenge 5**: For loop multiplication table (TODO - 0%)
- ⚠️ **Challenge 6**: Function with parameter and calculation (TODO - 0%)

## 📚 Learning Objectives

By completing this activity, you will:
- ✅ Use console.log() and alert() for output
- ✅ Declare, assign, and reassign variables
- ✅ Work with prompts and user input
- ✅ Perform mathematical operations and type conversion
- ✅ Implement conditional logic with if-else statements
- ✅ Create for loops and iterate through ranges
- ✅ Define functions with parameters

**Estimated time:** 25 minutes (2 challenges remaining)

## 📋 Challenges Overview (2 Exercises Remaining - 33%)

### ✅ COMPLETED: Challenge 1 - Hello Messages (Working)

**What's Working:**
- Console logs "Hello!"
- Alert shows "Hello!"
- Advanced: Chained prompt-alert in one line

**How It Works:**
```javascript
console.log("Hello!");
alert("Hello!");
alert(prompt("What's your reply?"));
```

---

### ✅ COMPLETED: Challenge 2 - Introduction App (Working)

**What's Working:** Variable declaration, assignment, and reassignment with prompts

**Success Criteria:**

**Basic Task:**
- [ ] Declare variables `name` and `age`
- [ ] Use `prompt()` to get values from user
- [ ] Log both values to console with labels

**Advanced Task:**
- [ ] Reassign same variables for second person
- [ ] Prompt again and log second person's info
- [ ] Demonstrate variable reuse without declaring new ones

**Hints:**
```javascript
// Basic - First person
let name = prompt("Enter name:");
let age = prompt("Enter age:");
console.log("Name:", name);
console.log("Age:", age);

// Advanced - Reassign for second person
name = prompt("Enter second person's name:");  // No 'let' - reassignment!
age = prompt("Enter second person's age:");
console.log("Name:", name);
console.log("Age:", age);
```

**Test It:**
1. Enter first person: "Bob", 25 → Console shows Bob, 25
2. Enter second person: "Alice", 30 → Console shows Alice, 30
3. Verify variables were reused (not redeclared)

**Key Topics:** Variables, assignment, reassignment

---

### ✅ COMPLETED: Challenge 3 - Calculator (Working)

**What's Working:** Addition and multiplication with type conversion (+prompt)

**Success Criteria:**

**Basic Task:**
- [ ] Prompt for two numbers
- [ ] Convert string inputs to numbers (parseFloat or +)
- [ ] Add the numbers
- [ ] Display result in console or alert

**Advanced Task:**
- [ ] Also multiply the same numbers
- [ ] Reassign answer variable for second operation
- [ ] Show both results clearly labeled

**Hints:**
```javascript
// Get and convert inputs
const num1 = parseFloat(prompt("Enter first number:"));
const num2 = parseFloat(prompt("Enter second number:"));

// Basic - Addition
let answer = num1 + num2;
console.log("The total is " + answer);

// Advanced - Multiplication (reassign answer)
answer = num1 * num2;
console.log("The product is " + answer);
```

**Test It:**
1. Enter 5 and 3
2. Addition output: "The total is 8"
3. Multiplication output: "The product is 15"

**Key Topics:** Mathematical operations, type conversion with parseFloat()

---

### ✅ COMPLETED: Challenge 4 - Grade Calculator (Working)

**What's Working:** If-else conditional logic for grade ranges (G, D, C, B, A)

**Success Criteria:**
- [ ] Prompt for marks (0-100)
- [ ] Use if-else if chain to determine grade
- [ ] Show grade in alert based on these ranges:
  - 0-39: G (Fail)
  - 40-59: D (Pass)
  - 60-69: C (Credit)
  - 70-84: B (Distinction)
  - 85-100: A (High Distinction)

**Hints:**
```javascript
const marks = parseInt(prompt("Enter marks (0-100):"));

if (marks < 40) {
  alert("Grade: G (Fail)");
} else if (marks < 60) {
  alert("Grade: D (Pass)");
} else if (marks < 70) {
  alert("Grade: C (Credit)");
} else if (marks < 85) {
  alert("Grade: B (Distinction)");
} else {
  alert("Grade: A (High Distinction)");
}
```

**Test It:**
1. Enter 35 → Alert: "Grade: G (Fail)"
2. Enter 75 → Alert: "Grade: B (Distinction)"
3. Enter 90 → Alert: "Grade: A (High Distinction)"

**Key Topics:** If-else statements, conditional logic

---

### TODO: Challenge 5 - For Loop Multiplication (Your Task) - 10 minutes

**Goal:** Create multiplication table using for loop

**Success Criteria:**
- [ ] Create for loop counting from 1 to 10
- [ ] Multiply each number by 10
- [ ] Log each result to console
- [ ] Output format: "1 x 10 = 10", "2 x 10 = 20", etc.

**Hints:**
```javascript
// Loop from 1 to 10
for (let i = 1; i <= 10; i++) {
  const result = i * 10;
  console.log(i + " x 10 = " + result);
}

// Console output:
// 1 x 10 = 10
// 2 x 10 = 20
// 3 x 10 = 30
// ...
// 10 x 10 = 100
```

**Test It:**
1. Console should show 10 lines
2. First line: "1 x 10 = 10"
3. Last line: "10 x 10 = 100"
4. Each line shows correct multiplication

**Key Topics:** For loops, iteration, multiplication

---

### TODO: Challenge 6 - Function with Parameter (Your Task) - 15 minutes

**Goal:** Create reusable function with parameter and return value

**Success Criteria:**
- [ ] Define function `multiple5` with one parameter
- [ ] Function multiplies parameter by 5
- [ ] Function returns the result
- [ ] Prompt user for number
- [ ] Call function with user's number
- [ ] Display result in alert with message

**Hints:**
```javascript
// Define function
function multiple5(num) {
  return num * 5;
}

// Get user input
const userNum = parseFloat(prompt("Enter a number:"));

// Call function and display result
const result = multiple5(userNum);
alert("Multiply your number " + userNum + " with 5 is " + result);
```

**Test It:**
1. Enter 7 → Alert: "Multiply your number 7 with 5 is 35"
2. Enter 12 → Alert: "Multiply your number 12 with 5 is 60"
3. Verify function can be called multiple times

**Key Topics:** Functions, parameters, return values, function calls

---

## 📂 Expected Folder Structure

```
debugging-challenge-questions/
├── Challenge-1-Hello/
│   ├── index.html
│   └── script.js          ← Your solution here
├── Challenge-2-Intro/
│   ├── index.html
│   └── script.js          ← Your solution here
├── Challenge-3-Calculator/
│   ├── index.html
│   └── script.js          ← Your solution here
├── Challenge-4-Grades/
│   ├── index.html
│   └── script.js          ← Your solution here
├── Challenge-5-Loops/
│   ├── index.html
│   └── script.js          ← Your solution here
└── Challenge-6-Function/
    ├── index.html
    └── script.js          ← Your solution here
```

## ✅ Completion Checklist

Before moving on, make sure you've completed:

**Challenge 1 (Hello):**
- [ ] Basic: Console logging and alerts working
- [ ] Advanced: One-line prompt-alert chain implemented

**Challenge 2 (Intro):**
- [ ] Basic: Variable declaration and assignment with prompts
- [ ] Advanced: Variable reassignment for second person (no redeclaration)

**Challenge 3 (Calculator):**
- [ ] Basic: Calculator adds two numbers correctly with type conversion
- [ ] Advanced: Multiplication also working, answer variable reassigned

**Challenge 4 (Grades):**
- [ ] Grade calculator with all 5 ranges (G, D, C, B, A)
- [ ] If-else if chain works correctly for all test cases

**Challenge 5 (Loops):**
- [ ] For loop multiplication table (1x10 to 10x10)
- [ ] 10 lines displayed in correct format

**Challenge 6 (Function):**
- [ ] Function defined with parameter
- [ ] Function returns calculated value
- [ ] Function called with prompted number
- [ ] Alert shows formatted result message

**General:**
- [ ] All challenges display correct console/alert outputs
- [ ] No console errors (check F12 Developer Tools)
- [ ] Can explain each concept demonstrated

## 🐛 Common Issues & Solutions

**Issue**: Prompts returning strings instead of numbers (e.g., "5" + "3" = "53")
**Solution**: Use `parseFloat()`, `parseInt()`, or the `+` operator to convert:
```javascript
const num = parseFloat(prompt("Number:"));  // Converts to decimal
const age = parseInt(prompt("Age:"));       // Converts to integer
const value = +prompt("Value:");            // Shorthand conversion
```

**Issue**: Console not showing output
**Solution**:
- Check Console tab in Developer Tools (F12), not Elements tab
- Verify no syntax errors (red error messages in console)
- Ensure script.js is linked correctly in HTML

**Issue**: Alert not showing
**Solution**:
- Ensure pop-ups aren't blocked by browser
- Check `alert()` has parentheses: `alert()` not `alert`
- Verify code is inside script tag or external .js file

**Issue**: Variables not updating (showing old values)
**Solution**:
- Use assignment operator `=` when reassigning
- Don't use `let` or `const` when reassigning (only on first declaration)
```javascript
let name = "Bob";    // ✅ First declaration
name = "Alice";      // ✅ Reassignment

let name = "Alice";  // ❌ Error: name already declared
```

**Issue**: If-else not working correctly
**Solution**:
- Check condition order (start with smallest ranges first)
- Use `else if` not `elseif` (two words)
- Ensure correct comparison operators (<, <=, >, >=)

**Issue**: Function not returning value
**Solution**:
- Add `return` statement inside function
- Call function and capture result: `const result = myFunction(param);`
```javascript
// ❌ Wrong - no return
function multiply(x) {
  x * 5;
}

// ✅ Correct - returns value
function multiply(x) {
  return x * 5;
}
```

## 🎯 Testing Examples

**Challenge 3 (Calculator):**
- **Input**: 3 and 2
- **Expected addition output**: "The total is 5"
- **Expected multiplication output**: "The product is 6"

**Challenge 4 (Grades):**
- **Input**: 80 → **Output**: Alert showing "Grade: B (Distinction)"
- **Input**: 95 → **Output**: Alert showing "Grade: A (High Distinction)"

**Challenge 6 (Function):**
- **Input**: 7 → **Output**: Alert: "Multiply your number 7 with 5 is 35"
- **Input**: 12 → **Output**: Alert: "Multiply your number 12 with 5 is 60"

## 💡 Programming Concepts Review

### Type Conversion Methods
```javascript
// String to number
"123"          → parseFloat("123")     → 123
"42"           → parseInt("42")        → 42
"3.14"         → +"3.14"               → 3.14

// Avoid string concatenation bugs
"5" + "3"      // "53" (string concatenation)
5 + 3          // 8 (number addition)
```

### Variable Declaration vs Reassignment
```javascript
let x = 10;    // Declaration (first time)
x = 20;        // Reassignment (change value)
x = 30;        // Reassignment (change again)
```

### Conditional Logic Order Matters
```javascript
// ✅ Correct order (start with smallest)
if (score < 40) { }
else if (score < 60) { }
else if (score < 70) { }

// ❌ Wrong order (catches too much)
if (score < 70) { }      // Catches everything below 70!
else if (score < 60) { } // Never reached
```

## 📚 Additional Resources

- [MDN: Console](https://developer.mozilla.org/en-US/docs/Web/API/Console)
- [MDN: Variables](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#variables)
- [MDN: Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
- [MDN: Loops](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration)

## 🎯 Next Steps

After completing this activity:
1. Move on to Activity 12: Debugging Challenge B (DOM manipulation, arrays, objects, events)
2. Review any challenging concepts
3. Practice similar problems to reinforce learning
4. Try creating your own variations of each challenge

---

**Activity 11 | W2 Advanced JavaScript Foundations | 90 min**
