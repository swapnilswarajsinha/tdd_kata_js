class NegativeNumberError extends Error {
  constructor(negatives) {
    super(`negative numbers not allowed ${negatives.join(",")}`);
    this.name = "NegativeNumberError";
    this.negatives = negatives;
  }
}

export { NegativeNumberError };
