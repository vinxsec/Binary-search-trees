import { Tree, prettyPrint } from "./tree.js";

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(array);

console.log("=== Initial Tree ===");
prettyPrint(tree.root);
console.log("Is initially balanced?:", tree.isBalanced());

console.log("\n=== Unbalancing Tree ===");
tree.insert(7000);
tree.insert(8000);
tree.insert(9000);
tree.insert(10000);
prettyPrint(tree.root);
console.log("Is balanced after inserting deep branch?:", tree.isBalanced());

console.log("\n=== Empty Tree Balance ===");
const emptyTree = new Tree([]);
console.log("Is empty tree balanced?:", emptyTree.isBalanced());