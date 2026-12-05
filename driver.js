import { Tree, prettyPrint } from "./tree.js";

function generateRandomArray(size = 15, maxExclusive = 100) {
  const result = [];
  for (let i = 0; i < size; i += 1) {
    result.push(Math.floor(Math.random() * maxExclusive));
  }
  return result;
}

function printTraversals(tree) {
  const levelOrder = [];
  const preOrder = [];
  const inOrder = [];
  const postOrder = [];

  tree.levelOrderForEach((val) => levelOrder.push(val));
  tree.preOrderForEach((val) => preOrder.push(val));
  tree.inOrderForEach((val) => inOrder.push(val));
  tree.postOrderForEach((val) => postOrder.push(val));

  console.log("Level order:", levelOrder.join(", "));
  console.log("Pre-order:  ", preOrder.join(", "));
  console.log("In-order:   ", inOrder.join(", "));
  console.log("Post-order: ", postOrder.join(", "));
}

// 1. Create a BST from an array of random numbers (< 100)
const tree = new Tree(generateRandomArray(15, 100));

console.log("=== Initial Tree ===");
prettyPrint(tree.root);

// 2. Confirm the tree is balanced
console.log("\n=== Step 2: Initial Balance Check ===");
console.log("isBalanced():", tree.isBalanced());

// 3. Print all elements in level, pre, post, and in order
console.log("\n=== Step 3: Initial Traversals ===");
printTraversals(tree);

// 4. Unbalance the tree by adding several numbers > 100
console.log("\n=== Step 4: Inserting Values > 100 ===");
const largeValues = [105, 142, 198, 250, 310, 475];
for (const num of largeValues) {
  tree.insert(num);
}
prettyPrint(tree.root);

// 5. Confirm the tree is unbalanced
console.log("\n=== Step 5: Post-Insertion Balance Check ===");
console.log("isBalanced():", tree.isBalanced());

// 6. Balance the tree
console.log("\n=== Step 6: Rebalancing Tree ===");
tree.rebalance();
prettyPrint(tree.root);

// 7. Confirm the tree is balanced
console.log("\n=== Step 7: Post-Rebalance Balance Check ===");
console.log("isBalanced():", tree.isBalanced());

// 8. Print all elements in level, pre, post, and in order
console.log("\n=== Step 8: Post-Rebalance Traversals ===");
printTraversals(tree);