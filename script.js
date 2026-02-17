document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('display');
  let expr = '';
  let lastEquals = false;

  const updateDisplay = (v) => {
    display.textContent = v === '' ? '0' : v;
  };

  const clearAll = () => {
    expr = '';
    lastEquals = false;
    updateDisplay('0');
  };

  const isOperator = (c) => ['+', '-', '*', '/', '^'].includes(c);
  const isOpenParen = (c) => c === '(';
  const isCloseParen = (c) => c === ')';

 function appendNumber(n) {
  if (lastEquals) {
    expr = n;
    lastEquals = false;
    updateDisplay(expr);
    return;
  }

  if (n === '.') {
    const parts = expr.split(/[\+\-\*\/\^()]/);
    const lastNumber = parts[parts.length - 1];
    if (lastNumber.includes('.')) return;
  }

  expr += n;
  updateDisplay(expr);
}

  function appendOperator(op) {
    if (expr === '' && op === '-') {
      expr = '-';
      updateDisplay(expr);
      return;
    }
    if (expr === '') return;

    const last = expr.slice(-1);
    
    // Replace consecutive operators (except for closing paren or number)
    if (isOperator(last)) {
      expr = expr.slice(0, -1) + op;
    } else {
      expr += op;
    }
    
    lastEquals = false;
    updateDisplay(expr);
  }

  function appendParenthesis(paren) {
    if (lastEquals) {
      expr = paren;
      lastEquals = false;
    } else {
      expr += paren;
    }
    updateDisplay(expr);
  }

  function appendFunction(func) {
    if (lastEquals) {
      expr = func;
      lastEquals = false;
    } else {
      expr += func;
    }
    updateDisplay(expr);
  }

  function appendConstant(constant) {
    if (lastEquals) {
      expr = constant;
      lastEquals = false;
    } else {
      expr += constant;
    }
    updateDisplay(expr);
  }

  function backspace() {
    expr = expr.slice(0, -1);
    lastEquals = false;
    updateDisplay(expr);
  }

  function evaluateExpr() {
    if (expr === '') return;

    // Trim trailing operators
    while (expr && isOperator(expr.slice(-1))) {
      expr = expr.slice(0, -1);
    }

    if (expr === '') {
      updateDisplay('0');
      return;
    }

    // Validate parentheses are balanced
    let parenDepth = 0;
    for (let char of expr) {
      if (char === '(') parenDepth++;
      if (char === ')') parenDepth--;
      if (parenDepth < 0) {
        updateDisplay('Error');
        expr = '';
        lastEquals = true;
        return;
      }
    }
    if (parenDepth !== 0) {
      updateDisplay('Error');
      expr = '';
      lastEquals = true;
      return;
    }

    // Validate input
    if (!/^[0-9+\-*/(). πea-z√^.]+$/i.test(expr)) {
      updateDisplay('Error');
      expr = '';
      lastEquals = true;
      return;
    }

    try {
      // Preprocess expression to convert scientific functions
      let processed = preprocessExpression(expr);
      
      // Evaluate using Function (safer than eval)
      const result = Function('"use strict";return (' + processed + ')')();

      // Handle edge cases
      if (!isFinite(result)) {
        updateDisplay('Error');
        expr = '';
        
      } else {
        // Round to 10 decimal places to avoid floating point errors
        const rounded = Math.round(result * 10000000000) / 10000000000;
        expr = String(rounded);
        updateDisplay(expr);
      }

      lastEquals = true;
    } catch (e) {
      updateDisplay('Error');
      expr = '';
      lastEquals = true;
    }
  }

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

  // Attach event listeners to all buttons
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-value');
      if (!v) return;

      if (v === 'C') {
        clearAll();
      } else if (v === '=') {
        evaluateExpr();
      } else if (v === '⌫') {
        backspace();
      } else if (isOperator(v)) {
        appendOperator(v);
      } else if (isOpenParen(v) || isCloseParen(v)) {
        appendParenthesis(v);
      } else if (btn.classList.contains('func')) {
        appendFunction(v);
      } else if (btn.classList.contains('constant')) {
        appendConstant(v);
      } else if (btn.classList.contains('number') || v === '.') {
        appendNumber(v);
      }
    });
  });

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (key >= '0' && key <= '9') {
      appendNumber(key);
      e.preventDefault();
    } else if (key === '.') {
      appendNumber('.');
      e.preventDefault();
    } else if (['+', '-', '*', '/'].includes(key)) {
      appendOperator(key);
      e.preventDefault();
    } else if (key === '(' || key === ')') {
      appendParenthesis(key);
      e.preventDefault();
    } else if (key === 'Enter' || key === '=') {
      evaluateExpr();
      e.preventDefault();
    } else if (key === 'Backspace') {
      backspace();
      e.preventDefault();
    } else if (key.toLowerCase() === 'c') {
      clearAll();
      e.preventDefault();
    }
  });

  // Initialize
  updateDisplay('0');
});


