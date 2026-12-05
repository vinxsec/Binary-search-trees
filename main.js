import { Tree, prettyPrint } from "./tree.js";

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(array);

console.log("=== Initial Tree ===");
prettyPrint(tree.root);

console.log("\n=== Insert 100 (new value) ===");
tree.insert(100);
console.log("Includes 100:", tree.includes(100));
prettyPrint(tree.root);

console.log("\n=== Insert 8 (duplicate value) ===");
tree.insert(8);
prettyPrint(tree.root);

console.log("\n=== Insert into empty tree ===");
const emptyTree = new Tree([]);
emptyTree.insert(15);
console.log("Root after insert:", emptyTree.root?.data);
prettyPrint(emptyTree.root);