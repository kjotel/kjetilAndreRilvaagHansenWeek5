// Task 1 - The Simple Calculator

// The Function
function multiply(a, b) {
  return a * b;
}

function testMultiply() {
  // Test 1: two positive integers
  console.log("3 * 4 =", multiply(3, 4), "Expected: 12");

  // Test 2: one number is 0
  console.log("5 * 0 =", multiply(5, 0), "Expected: 0");
  console.log("0 * 7 =", multiply(0, 7), "Expected: 0");

  // Test 3: one negative number
  console.log("-3 * 4 =", multiply(-3, 4), "Expected: -12");
  console.log("3 * -4 =", multiply(3, -4), "Expected: -12");

  // Test 4: two negative numbers
  console.log("-3 * -4 =", multiply(-3, -4), "Expected: 12");
}

testMultiply();
