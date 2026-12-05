import { Tree, prettyPrint } from "./tree.js";

const testArrays = [
  [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324],
  [],
  [42],
  [10, 10, 10],
];

for (const arr of testArrays) {
  console.log("=== Input:", JSON.stringify(arr), "===");
  const tree = new Tree(arr);
  console.log("Root:", tree.root?.data ?? null);
  prettyPrint(tree.root);
}