import fs from "node:fs";
import path from "node:path";
import { test, expect } from "vitest";
import genDiff from "../src/index.js";

const getFixturePath = (filename) => path.join(import.meta.dirname, "..", "__fixtures__", filename);
const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), "utf-8").trim();

test.each(["json", "yml"])("difference between %s files", (format) => {
  const filepath1 = getFixturePath(`file1.${format}`);
  const filepath2 = getFixturePath(`file2.${format}`);

  const expected = readFixture("expected_flat.txt");

  expect(genDiff(filepath1, filepath2)).toEqual(expected);
});
