import { Tree, prettyPrint } from "./tree.js";

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(array);

console.log("=== Initial Tree ===");
prettyPrint(tree.root);

console.log("\n=== In-Order Traversal ===");
const inOrderValues = [];
tree.inOrderForEach((value) => inOrderValues.push(value));
console.log(inOrderValues);

console.log("\n=== Pre-Order Traversal ===");
const preOrderValues = [];
tree.preOrderForEach((value) => preOrderValues.push(value));
console.log(preOrderValues);

console.log("\n=== Post-Order Traversal ===");
const postOrderValues = [];
tree.postOrderForEach((value) => postOrderValues.push(value));
console.log(postOrderValues);

console.log("\n=== Depth-First on Empty Tree ===");
const emptyTree = new Tree([]);
const emptyCheck = [];
emptyTree.inOrderForEach((v) => emptyCheck.push(v));
emptyTree.preOrderForEach((v) => emptyCheck.push(v));
emptyTree.postOrderForEach((v) => emptyCheck.push(v));
console.log("Empty tree DFS values:", emptyCheck);

console.log("\n=== Missing Callback Error Tests ===");
for (const method of ["inOrderForEach", "preOrderForEach", "postOrderForEach"]) {
  try {
    tree[method]();
  } catch (error) {
    console.log(`${method} caught expected error:`, error.message);
  }
}