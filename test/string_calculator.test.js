import { StringCalculator } from "../src/index.js";
import { NegativeNumberError } from "../src/utils/negative_number_error";

describe("StringCalculator.add — base kata", () => {
  let calc;
  beforeEach(() => (calc = new StringCalculator()));

  test("empty -> 0", () => {
    expect(calc.add("")).toBe(0);
    expect(calc.add("   ")).toBe(0);
    expect(calc.add(null)).toBe(0);
    expect(calc.add(undefined)).toBe(0);
  });

  test("single number", () => {
    expect(calc.add("1")).toBe(1);
    expect(calc.add("42")).toBe(42);
    expect(calc.add("  99  ")).toBe(99);
  });

  test("two numbers (comma)", () => {
    expect(calc.add("1,5")).toBe(6);
  });

  test("any amount of numbers", () => {
    expect(calc.add("1,2,3,4,5")).toBe(15);
  });

  test("newlines as delimiter", () => {
    expect(calc.add("1\n2,3")).toBe(6);
  });

  test("custom single-char delimiter", () => {
    expect(calc.add("//;\n1;2")).toBe(3);
  });

  test("negative throws with all listed", () => {
    expect(() => calc.add("1,-2,3,-4")).toThrow(NegativeNumberError);
    try {
      calc.add("1,-2,3,-4");
    } catch (e) {
      expect(e).toBeInstanceOf(NegativeNumberError);
      expect(e.negatives).toEqual([-2, -4]);
      expect(e.message).toBe("negative numbers not allowed -2,-4");
    }
  });
});

describe("StringCalculator.add — extended features", () => {
  let calc;
  beforeEach(() => (calc = new StringCalculator()));

  test("ignore numbers > 1000", () => {
    expect(calc.add("2,1001")).toBe(2);
    expect(calc.add("1000,1")).toBe(1001);
  });

  test("single custom delimiter of any length: //[***]\\n", () => {
    expect(calc.add("//[***]\n1***2***3")).toBe(6);
  });

  test("multiple custom delimiters: //[*][%]\\n", () => {
    expect(calc.add("//[*][%]\n1*2%3")).toBe(6);
  });

  test("multiple multi-char delimiters: //[***][%%]\\n", () => {
    expect(calc.add("//[***][%%]\n1***2%%3")).toBe(6);
    expect(calc.add("//[abc][XYZ]\n4abc5XYZ6")).toBe(15);
  });

  test("custom header also still accepts newline as delimiter", () => {
    expect(calc.add("//[;]\n1;2\n3")).toBe(6);
  });

  test("single custom delimiter without brackets (multi-char)", () => {
    expect(calc.add("//***\n1***2***3")).toBe(6);
  });

  test("literal \\n in header (e.g., raw strings) works", () => {
    expect(calc.add("//;\\n1;2")).toBe(3);
  });

  test("CRLF header works", () => {
    expect(calc.add("//;\r\n1;2;1001")).toBe(3);
  });
});
