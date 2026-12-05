import _ from "lodash";

const spacesCount = 4;
const leftShift = 2;

const getIndent = (depth) => " ".repeat(depth * spacesCount - leftShift);
const getBracketIndent = (depth) => " ".repeat((depth - 1) * spacesCount);

const stringify = (value, depth) => {
  if (!_.isPlainObject(value)) {
    return String(value);
  }

  const formattedEntries = Object.entries(value).map(
    ([key, val]) => `${getIndent(depth + 1)}  ${key}: ${stringify(val, depth + 1)}`,
  );

  return ["{", ...formattedEntries, `${getBracketIndent(depth + 1)}}`].join("\n");
};

const formatStylish = (diff) => {
  const iter = (nodes, depth) => {
    const formattedNodes = nodes.flatMap((node) => {
      switch (node.type) {
        case "added":
          return `${getIndent(depth)}+ ${node.key}: ${stringify(node.value, depth)}`;
        case "deleted":
          return `${getIndent(depth)}- ${node.key}: ${stringify(node.value, depth)}`;
        case "unchanged":
          return `${getIndent(depth)}  ${node.key}: ${stringify(node.value, depth)}`;
        case "changed":
          return [
            `${getIndent(depth)}- ${node.key}: ${stringify(node.oldValue, depth)}`,
            `${getIndent(depth)}+ ${node.key}: ${stringify(node.newValue, depth)}`,
          ];
        case "nested":
          return `${getIndent(depth)}  ${node.key}: ${iter(node.children, depth + 1)}`;
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });
    return ["{", ...formattedNodes, `${getBracketIndent(depth)}}`].join("\n");
  };
  return iter(diff, 1);
};

export default formatStylish;
