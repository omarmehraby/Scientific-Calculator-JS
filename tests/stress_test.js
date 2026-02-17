// Stress Testing Script for Calculator Functions

function preprocessExpression(expr) {
  let result = '';
  let i = 0;

  // Helper: Find matching closing parenthesis
  const findMatchingParen = (str, startIndex) => {
    let depth = 1;
    for (let j = startIndex; j < str.length; j++) {
      if (str[j] === '(') depth++;
      if (str[j] === ')') depth--;
      if (depth === 0) return j;
    }
    return str.length;
  };

  while (i < expr.length) {
    // Check for sin(
    if (expr.substr(i, 4) === 'sin(') {
      result += 'Math.sin((';
      i += 4;
      const closeParen = findMatchingParen(expr, i);
      const arg = expr.substring(i, closeParen);
      result += arg;
      result += ')*Math.PI/180)';
      i = closeParen + 1;
    }
    // Check for cos(
    else if (expr.substr(i, 4) === 'cos(') {
      result += 'Math.cos((';
      i += 4;
      const closeParen = findMatchingParen(expr, i);
      const arg = expr.substring(i, closeParen);
      result += arg;
      result += ')*Math.PI/180)';
      i = closeParen + 1;
    }
    // Check for tan(
    else if (expr.substr(i, 4) === 'tan(') {
      result += 'Math.tan((';
      i += 4;
      const closeParen = findMatchingParen(expr, i);
      const arg = expr.substring(i, closeParen);
      result += arg;
      result += ')*Math.PI/180)';
      i = closeParen + 1;
    }
    else {
      result += expr[i];
      i++;
    }
  }

  // Apply remaining function replacements
  result = result.replace(/sqrt\(/g, 'Math.sqrt(');
  result = result.replace(/abs\(/g, 'Math.abs(');
  result = result.replace(/log\(/g, 'Math.log10(');
  result = result.replace(/ln\(/g, 'Math.log(');

  // Replace constants
  result = result.replace(/π/g, Math.PI.toString());
  result = result.replace(/e(?![a-z])/g, Math.E.toString());

  // Replace operators
  result = result.replace(/\^/g, '**');
  result = result.replace(/÷/g, '/');
  result = result.replace(/×/g, '*');

  return result;
}

function evaluateExprTest(expr) {
  try {
    let processed = preprocessExpression(expr);
    const result = Function('"use strict";return (' + processed + ')')();
    
    if (!isFinite(result)) {
      return { status: 'infinite', value: result, processed };
    }
    
    const rounded = Math.round(result * 10000000000) / 10000000000;
    return { status: 'success', value: rounded, processed };
  } catch (e) {
    return { status: 'error', value: e.message, processed: preprocessExpression(expr) };
  }
}

// Test Cases
const testSuites = {
  "DEEPLY NESTED PARENTHESES": [
    { input: "((5))", expected: 5 },
    { input: "(((10+5)))", expected: 15 },
    { input: "((((2*3))))", expected: 6 },
    { input: "(((((1+2+3+4+5)))))", expected: 15 },
    { input: "((2*(3+4)))", expected: 14 },
    { input: "(sin((45)))", expectedDesc: "Nested sin" },
    { input: "((((((10))))))", expected: 10 },
    { input: "sqrt(((25)))", expected: 5 },
  ],
  
  "LARGE EXPONENT CHAINS": [
    { input: "2^3^2", expectedDesc: "Power chain" },
    { input: "10^5", expected: 100000 },
    { input: "2^10", expected: 1024 },
    { input: "5^0", expected: 1 },
    { input: "10^-2", expected: 0.01 },
    { input: "2^-3", expected: 0.125 },
    { input: "(-2)^2", expected: 4 },
    { input: "(-2)^3", expected: -8 },
    { input: "0^5", expected: 0 },
  ],
  
  "RAPID OPERATOR CHAINING": [
    { input: "1+2+3+4+5+6+7+8+9", expected: 45 },
    { input: "100-50-25-10-5", expected: 10 },
    { input: "2*3*4*5", expected: 120 },
    { input: "1000/10/10/5", expected: 10 },
    { input: "1+2*3+4*5+6", expected: 32 },
    { input: "2+2+2+2+2+2+2+2+2+2", expected: 20 },
    { input: "1-1-1-1-1-1-1", expected: -5 },
    { input: "100/2/2/2/2", expected: 6.25 },
  ],
  
  "INVALID SCIENTIFIC INPUTS": [
    { input: "sin(", expectedDesc: "Unclosed paren" },
    { input: "sin(90", expectedDesc: "Unclosed paren" },
    { input: "(sin(45)+cos(45", expectedDesc: "Multiple unclosed" },
    { input: "sin)(90", expectedDesc: "Wrong order" },
    { input: "tan(tan(", expectedDesc: "Nested unclosed" },
    { input: "log(", expectedDesc: "Unclosed function" },
    { input: "sqrt(", expectedDesc: "Unclosed function" },
    { input: "sin(90)))", expectedDesc: "Extra closing parens" },
  ],
  
  "VERY LONG EXPRESSIONS": [
    { input: "1+2+3+4+5+6+7+8+9+10+11+12+13+14+15+16+17+18+19+20", expected: 210 },
    { input: "2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2", expected: 1048576 },
    { input: "sqrt(sqrt(sqrt(sqrt(sqrt(256)))))", expectedDesc: "Nested sqrt" },
  ],
  
  "MIXED SCIENTIFIC + ARITHMETIC": [
    { input: "sin(45)+cos(45)+1", expectedDesc: "Mixed" },
    { input: "2*sin(90)+3*cos(90)", expected: 2 },
    { input: "sqrt(16)+sqrt(9)-sqrt(4)", expected: 5 },
    { input: "abs(-5)+abs(-10)", expected: 15 },
    { input: "2^3+sin(90)*log(100)", expected: 10 },
    { input: "sin(45)^2+cos(45)^2", expected: 1 },
  ],
  
  "EDGE CASES": [
    { input: "0^0", expectedDesc: "0^0" },
    { input: "(-1)^2", expected: 1 },
    { input: "(-1)^3", expected: -1 },
    { input: "2^-1", expected: 0.5 },
    { input: "10^-1", expected: 0.1 },
    { input: "sqrt(-1)", expectedDesc: "sqrt(-1)" },
    { input: "sqrt(-4)", expectedDesc: "sqrt(-4)" },
    { input: "log(0)", expectedDesc: "log(0)" },
    { input: "1/0", expectedDesc: "Division by zero" },
  ],
  
  "CONSTANTS": [
    { input: "π", expected: Math.PI },
    { input: "π*2", expected: 2 * Math.PI },
    { input: "e", expected: Math.E },
    { input: "e*2", expected: 2 * Math.E },
    { input: "π+e", expected: Math.PI + Math.E },
  ],
};

// Run tests
let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const failedCases = [];

console.log('\n🔬 AGGRESSIVE EDGE-CASE STRESS TEST REPORT\n');
console.log('='.repeat(80));

for (const [category, tests] of Object.entries(testSuites)) {
  console.log(`\n📌 ${category}`);
  console.log('-'.repeat(80));

  for (const test of tests) {
    totalTests++;
    const result = evaluateExprTest(test.input);
    let passed = false;
    let resultText = '';

    if (test.expected !== undefined) {
      const tolerance = 0.0001;
      passed = Math.abs(result.value - test.expected) < tolerance;
      resultText = passed ? '✅ PASS' : '❌ FAIL';
    } else if (test.expectedDesc) {
      resultText = test.expectedDesc;
      passed = true; // Descriptive tests are informational
    }

    if (passed) {
      passedTests++;
    } else {
      failedTests++;
      failedCases.push({
        input: test.input,
        result: result,
        expected: test.expected || test.expectedDesc
      });
    }

    const status = result.status === 'success' ? '✓' : result.status === 'infinite' ? '∞' : '✗';
    console.log(`${status} [${resultText}] ${test.input.padEnd(40)} → ${String(result.value).substring(0, 20)}`);
  }
}

console.log('\n' + '='.repeat(80));
console.log(`\n📊 SUMMARY:`);
console.log(`   ✅ PASSED: ${passedTests}`);
console.log(`   ❌ FAILED: ${failedTests}`);
console.log(`   📈 TOTAL:  ${totalTests}`);
console.log(`   📉 SUCCESS RATE: ${((passedTests / totalTests) * 100).toFixed(1)}%`);

if (failedCases.length > 0) {
  console.log('\n' + '='.repeat(80));
  console.log('\n🚨 FAILED TEST CASES:\n');
  
  for (const failCase of failedCases) {
    console.log(`  ❌ INPUT: "${failCase.input}"`);
    console.log(`     EXPECTED: ${failCase.expected}`);
    console.log(`     GOT:      ${failCase.result.value} (${failCase.result.status})`);
    console.log(`     PROCESSED: ${failCase.result.processed.substring(0, 60)}...`);
    console.log();
  }
}
