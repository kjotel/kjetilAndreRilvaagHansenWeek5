// Task 3 - The Membership Checker

function is_adult(age) {
  return age >= 18;
}

function assertEquals(actual, expected, description) {
  if (actual === expected) {
    console.log("PASS:", description);
  } else {
    console.log("FAIL:", description, "Expected:", expected, "Got:", actual);
  }
}

function testIsAdult() {
  // Test 1: age over 18
  assertEquals(is_adult(20), true, "returns true for age over 18");

  // Test 2: exactly 18
  assertEquals(is_adult(18), true, "returns true for age exactly 18");

  // Test 3: under 18
  assertEquals(is_adult(17), false, "returns false for age under 18");

  // Test 4: very small age
  assertEquals(is_adult(0), false, "returns false for age 0");

  // Test 5: negative age (edge case)
  assertEquals(is_adult(-5), false, "returns false for negative age");
}

testIsAdult();
