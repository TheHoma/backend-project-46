import fs from "node:fs";
import path from "node:path";
import { test, expect } from "vitest";
import genDiff from "../src/index.js";

const getFixturePath = (filename) => path.join(import.meta.dirname, "..", "__fixtures__", filename);
const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), "utf-8").trim();

test.each(["json", "yml"])("stylish diff for nested %s files", (format) => {
  const filepath1 = getFixturePath(`nested1.${format}`);
  const filepath2 = getFixturePath(`nested2.${format}`);

  const expected = readFixture("expected_stylish.txt");

  expect(genDiff(filepath1, filepath2)).toEqual(expected);
  expect(genDiff(filepath1, filepath2, "stylish")).toEqual(expected);
});

test.each(["json", "yml"])("plain diff for nested %s files", (format) => {
  const filepath1 = getFixturePath(`nested1.${format}`);
  const filepath2 = getFixturePath(`nested2.${format}`);

  const expected = readFixture("expected_plain.txt");
  expect(genDiff(filepath1, filepath2, "plain")).toEqual(expected);
});

test.each(["json", "yml"])("json diff for nested %s files", (format) => {
  const filepath1 = getFixturePath(`nested1.${format}`);
  const filepath2 = getFixturePath(`nested2.${format}`);

  const expected = readFixture("expected_json.txt");
  const result = genDiff(filepath1, filepath2, "json");

  expect(JSON.parse(result)).toEqual(JSON.parse(expected));
});
