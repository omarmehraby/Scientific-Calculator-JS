# Scientific Calculator (Vanilla JavaScript)

A fully functional scientific calculator built with HTML5, CSS Grid, and vanilla JavaScript.  
This project implements custom expression preprocessing, degree-based trigonometry, balanced parenthesis validation, and comprehensive stress testing to ensure reliable mathematical evaluation.

---

## Overview

This calculator supports both standard arithmetic operations and advanced scientific functions.  
The evaluation engine includes input validation, floating-point precision handling, and a custom trig parser designed to correctly process complex expressions involving multiple nested functions.

The project was stress-tested using 50+ edge cases to validate robustness and correctness.

---

## Features

### Basic Operations
- Addition, subtraction, multiplication, division
- Exponentiation (^)
- Parentheses support
- Decimal input handling
- Clear and backspace functionality

### Scientific Functions
- Trigonometric functions (sin, cos, tan) — degree-based
- Logarithmic functions (log base 10, ln)
- Square root (sqrt)
- Absolute value (abs)
- Mathematical constants (π, e)

### Engine & Validation
- Custom expression preprocessing
- Character-by-character trig parsing (no fragile regex matching)
- Balanced parenthesis validation
- Floating-point precision correction
- Protection against invalid expressions
- Controlled dynamic evaluation with strict input filtering

---

## Technical Highlights

- Built entirely with vanilla JavaScript (no frameworks)
- Modern CSS Grid layout
- Responsive design (desktop, tablet, mobile)
- Dark mode support via `prefers-color-scheme`
- Accessible structure with ARIA attributes
- Stress-tested evaluation engine

---

## Architecture

The project is structured as follows:

Scientific-Calculator-JS/
│

├── index.html  
├── styles.css  
├── script.js  
├── tests/  
│   ├── stress_test.js  
│   ├── stress_test.html   
└── README.md  

---

## Expression Engine

The calculator does not rely on naive evaluation patterns. Instead, it:

1. Validates input using a strict character whitelist.
2. Preprocesses scientific functions.
3. Converts degree-based trig inputs to radians.
4. Rewrites exponentiation into JavaScript-compatible syntax.
5. Verifies balanced parentheses before execution.
6. Executes the sanitized expression in strict mode.

This approach significantly reduces parsing errors and improves reliability under stress testing.

---

## Stress Testing

The evaluation engine was tested using:

- Deeply nested parentheses
- Long chained expressions
- Mixed scientific and arithmetic operations
- Edge cases such as division by zero and invalid logs
- Large exponent chains
- Precision-sensitive floating-point operations

Final stress testing achieved a 96%+ pass rate after parser improvements.

---

## Security Considerations

- Input is filtered using a strict regex whitelist.
- Output is rendered using `textContent` to prevent XSS.
- Expression evaluation runs in strict mode.
- Parenthesis validation prevents malformed expressions.

For enterprise-grade deployments, replacing dynamic evaluation with a dedicated math parser library is recommended.

---

## Tech Stack

- HTML5
- CSS Grid
- Vanilla JavaScript (ES6)

---

## Status

Production-ready for frontend portfolio use and educational purposes.  
Engineered with robustness, validation, and maintainability in mind.
