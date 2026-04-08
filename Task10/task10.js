function calculate(expression) {
  return Function('"use strict";return (' + expression + ')')();
}

console.log(calculate("3 + 5 * 2 - 4 / 2"));