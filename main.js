import { Tree, prettyPrint } from "./tree.js";

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(array);

console.log("=== Initial Tree ===");
prettyPrint(tree.root);

console.log("\n=== Delete missing value (999) ===");
tree.deleteItem(999);
prettyPrint(tree.root);

console.log("\n=== Delete leaf node (1) ===");
tree.deleteItem(1);
console.log("Includes 1:", tree.includes(1));
prettyPrint(tree.root);

console.log("\n=== Delete node with one child (67) ===");
tree.deleteItem(67);
console.log("Includes 67:", tree.includes(67));
prettyPrint(tree.root);

console.log("\n=== Delete node with two children / root (8) ===");
tree.deleteItem(8);
console.log("Includes 8:", tree.includes(8), "| New root:", tree.root?.data);
prettyPrint(tree.root);

console.log("\n=== Delete from empty tree ===");
const emptyTree = new Tree([]);
emptyTree.deleteItem(10);
console.log("Empty tree root:", emptyTree.root);