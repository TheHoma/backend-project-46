import fs from "node:fs";
import path from "node:path";
import parse from "./parsers.js";
import buildDiff from "./buildDiff.js";
import format from "./formatters/index.js";

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath);
const getExtension = (filepath) => path.extname(filepath).slice(1);
const readFile = (filepath) => fs.readFileSync(getFullPath(filepath), "utf8");

const gendiff = (filepath1, filepath2, formatName = "stylish") => {
  const data1 = readFile(filepath1);
  const data2 = readFile(filepath2);

  const obj1 = parse(data1, getExtension(filepath1));
  const obj2 = parse(data2, getExtension(filepath2));

  const diff = buildDiff(obj1, obj2);
  return format(diff, formatName);
};

export default gendiff;
