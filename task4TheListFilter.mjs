// Task 4 - The List Filter

function get_even_numbers(input_list) {
  let result = [];

  for (let i = 0; i < input_list.length; i++) {
    if (input_list[i] % 2 === 0) {
      result.push(input_list[i]);
    }
  }

  return result;
}

function assertEquals(actual, expected, description) {
  const same =
    actual.length === expected.length &&
    actual.every((value, index) => value === expected[index]);

  if (same) {
    console.log("PASS:", description);
  } else {
    console.log("FAIL:", description, "Expected:", expected, "Got:", actual);
  }
}

function testGetEvenNumbers() {
  // Test 1: mixed numbers
  assertEquals(
    get_even_numbers([1, 2, 3, 4, 5, 6]),
    [2, 4, 6],
    "returns only even numbers from a mixed list",
  );

  // Test 2: all even numbers
  assertEquals(
    get_even_numbers([2, 4, 6, 8]),
    [2, 4, 6, 8],
    "returns all numbers when all are even",
  );

  // Test 3: no even numbers
  assertEquals(
    get_even_numbers([1, 3, 5, 7]),
    [],
    "returns empty list when no even numbers exist",
  );

  // Test 4: empty list
  assertEquals(get_even_numbers([]), [], "returns empty list for empty input");

  // Test 5: negative numbers
  assertEquals(
    get_even_numbers([-4, -3, -2, -1, 0, 1]),
    [-4, -2, 0],
    "handles negative numbers and zero correctly",
  );
}

testGetEvenNumbers();
