import { Tree, prettyPrint } from "./tree.js";

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(array);

prettyPrint(tree.root);

console.log("Includes 8 (root):", tree.includes(8));
console.log("Includes 1 (leaf):", tree.includes(1));
console.log("Includes 6345 (max):", tree.includes(6345));
console.log("Includes 999 (missing):", tree.includes(999));
console.log("Includes 0 (missing):", tree.includes(0));

const emptyTree = new Tree([]);
console.log("Empty tree includes 1:", emptyTree.includes(1));