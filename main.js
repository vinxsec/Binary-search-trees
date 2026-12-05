import { Tree, prettyPrint } from "./tree.js";

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(array);

console.log("=== Initial Tree ===");
prettyPrint(tree.root);

console.log("\n=== Level-Order Traversal (values) ===");
const levelOrderValues = [];
tree.levelOrderForEach((value) => {
  levelOrderValues.push(value);
});
console.log(levelOrderValues);

console.log("\n=== Level-Order on Empty Tree ===");
const emptyTree = new Tree([]);
const emptyValues = [];
emptyTree.levelOrderForEach((value) => emptyValues.push(value));
console.log("Empty tree values:", emptyValues);

console.log("\n=== Missing Callback Error Test ===");
try {
  tree.levelOrderForEach();
} catch (error) {
  console.log("Caught expected error:", error.message);
}