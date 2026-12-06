import _ from "lodash";

const stringify = (value) => {
  if (_.isPlainObject(value)) {
    return "[complex value]";
  }

  if (typeof value === "string") {
    return `'${value}'`;
  }

  return String(value);
};

const formatPlain = (diff) => {
  const iter = (nodes, ancestry) => {
    const formattedNodes = nodes.flatMap((node) => {
      const propertyPath = ancestry ? `${ancestry}.${node.key}` : node.key;

      switch (node.type) {
        case "added":
          return `Property '${propertyPath}' was added with value: ${stringify(node.value)}`;
        case "deleted":
          return `Property '${propertyPath}' was removed`;
        case "unchanged":
          return [];
        case "changed":
          return `Property '${propertyPath}' was updated. From ${stringify(node.oldValue)} to ${stringify(node.newValue)}`;
        case "nested":
          return iter(node.children, propertyPath);
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });
    return formattedNodes.join("\n");
  };
  return iter(diff, "");
};

export default formatPlain;
