import { NegativeNumberError } from "./utils/negative_number_error.js";
import { parseDelimiters } from "./utils/parse_delimiter.js";

export class StringCalculator {
  add(numbers) {
    const input = (numbers ?? "").trim();
    if (!input) return 0;

    let payload = input;
    let delimiters = [",", "\n"];

    if (input.startsWith("//")) {
      const match = input.match(/^\/\/(.+?)(?:\n|\r\n|\\n)([\s\S]*)$/);
      if (!match) throw new Error("Invalid custom delimiter header");

      const [, header, rest] = match;
      delimiters = parseDelimiters(header);
      delimiters.push("\n");
      payload = rest.replace(/\r\n/g, "\n").replace(/\\n/g, "\n");
    } else {
      payload = payload.replace(/\r\n/g, "\n").replace(/\\n/g, "\n");
    }

    const splitter = new RegExp(`(?:${delimiters.join("|")})`, "g");
    const tokens = payload.split(splitter).filter((t) => t.length > 0);

    const negatives = [];
    let sum = 0;

    for (const t of tokens) {
      const v = parseInt(t.trim(), 10);
      if (Number.isNaN(v)) {
        throw new Error(`Invalid number token: "${t}"`);
      }
      if (v < 0) negatives.push(v);
      else if (v <= 1000) sum += v;
    }

    if (negatives.length) {
      throw new NegativeNumberError(negatives);
    }
    return sum;
  }
}
