import { Tree, prettyPrint } from "./tree.js";

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(array);

console.log("=== Initial Tree ===");
prettyPrint(tree.root);

console.log("\n=== Node Heights ===");
console.log("Height of leaf (1):", tree.height(1));
console.log("Height of internal node (4):", tree.height(4));
console.log("Height of internal node (67):", tree.height(67));
console.log("Height of root (8):", tree.height(8));
console.log("Height of missing value (999):", tree.height(999));

console.log("\n=== Height on Empty Tree ===");
const emptyTree = new Tree([]);
console.log("Height in empty tree (8):", emptyTree.height(8));