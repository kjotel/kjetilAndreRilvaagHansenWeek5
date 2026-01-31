// Task 2 - The String Formatter

function format_name(first, last) {
  first = first.trim().toLowerCase();
  last = last.trim().toLowerCase();

  // Capitalize first letter
  first = first.charAt(0).toUpperCase() + first.slice(1);
  last = last.charAt(0).toUpperCase() + last.slice(1);

  return last + ", " + first;
}

function assertEquals(actual, expected, description) {
  if (actual === expected) {
    console.log("PASS:", description);
  } else {
    console.log("FAIL:", description, "Expected:", expected, "Got:", actual);
  }
}

function testFormatName() {
  // Test 1: normal input
  assertEquals(
    format_name("John", "Smith"),
    "Smith, John",
    "formats normal first and last name",
  );

  // Test 2: extra whitespace
  assertEquals(
    format_name(" John ", " Smith "),
    "Smith, John",
    "removes extra whitespace",
  );

  // Test 3: incorrect casing
  assertEquals(
    format_name("jOhN", "sMiTh"),
    "Smith, John",
    "normalizes incorrect casing",
  );

  // Test 4: whitespace + incorrect casing combined
  assertEquals(
    format_name("  jOhN  ", "  sMiTh  "),
    "Smith, John",
    "handles whitespace and casing together",
  );
}

testFormatName();
