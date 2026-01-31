// Task 5 - The Error Handler

function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed");
  }
  return a / b;
}

function assertEquals(actual, expected, description) {
  if (actual === expected) {
    console.log("PASS:", description);
  } else {
    console.log("FAIL:", description, "Expected:", expected, "Got:", actual);
  }
}

function assertThrows(fn, description) {
  try {
    fn();
    console.log("FAIL:", description, "Expected an error");
  } catch (error) {
    console.log("PASS:", description);
  }
}

function testDivide() {
  // Test 1: normal division
  assertEquals(divide(10, 2), 5, "divides two numbers correctly");

  // Test 2: division resulting in decimal
  assertEquals(divide(5, 2), 2.5, "returns a decimal result when needed");

  // Test 3: dividing by zero (math crime)
  assertThrows(() => divide(10, 0), "throws error when dividing by zero");
}

testDivide();
