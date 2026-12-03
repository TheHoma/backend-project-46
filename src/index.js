import fs from "node:fs";
import path from "node:path";
import _ from 'lodash';
import parse from "./parse.js";


const getFullPath = (filepath) => path.resolve(process.cwd(), filepath)
const getExtension = (filepath) => path.extname(filepath).slice(1);
const readFile = (filepath) => fs.readFileSync(getFullPath(filepath), 'utf8');

const buildDiff = (obj1, obj2) => {
    const keys = _.sortBy([...new Set(
        [...Object.keys(obj1), ...Object.keys(obj2)]
    )]);

    const diff = keys.flatMap((key) => {
        if (!Object.hasOwn(obj2, key)) {
            return `  - ${key}: ${obj1[key]}`;
        }

        if (!Object.hasOwn(obj1, key)) {
            return `  + ${key}: ${obj2[key]}`;
        }

        if (obj1[key] !== obj2[key]) {
            return [
                `  - ${key}: ${obj1[key]}`,
                `  + ${key}: ${obj2[key]}`,
            ];
        }

        return `    ${key}: ${obj1[key]}`;
    });

    return `{\n${diff.join('\n')}\n}`;
}

const gendiff = (filepath1, filepath2) => {
    const data1 = readFile(filepath1);
    const data2 = readFile(filepath2);

    const obj1 = parse(data1, getExtension(filepath1));
    const obj2 = parse(data2, getExtension(filepath2));

    return buildDiff(obj1, obj2);
}

export default gendiff;