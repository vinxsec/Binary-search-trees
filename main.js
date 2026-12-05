import { Tree, prettyPrint } from "./tree.js";

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(array);

console.log("=== Initial Tree ===");
prettyPrint(tree.root);

console.log("\n=== Node Depths ===");
console.log("Depth of root (8):", tree.depth(8));
console.log("Depth of node (4):", tree.depth(4));
console.log("Depth of node (3):", tree.depth(3));
console.log("Depth of node (6345):", tree.depth(6345));
console.log("Depth of missing value (999):", tree.depth(999));

console.log("\n=== Depth on Empty Tree ===");
const emptyTree = new Tree([]);
console.log("Depth in empty tree (8):", emptyTree.depth(8));