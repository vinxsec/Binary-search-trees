# Binary Search Trees

Implementation of a Binary Search Tree (BST) data structure and full-cycle driver script in JavaScript (ES modules) for The Odin Project.
Another soulles project. 

## Project Structure

* `tree.js`: Defines `Node`, `Tree` (construction, lookup, insertion, deletion, traversals, height/depth queries, balance verification, and rebalancing), and `prettyPrint` for ASCII tree visualization.
* `main.js`: Step-by-step testing script used during development to verify individual methods and edge cases.
* `driver.js`: End-to-end driver script running the complete random-build, unbalance, rebalance, and traversal workflow.

## Implemented Features & Methods

* **Tree Construction (`buildTree(array)`):** Deduplicates input values, sorts them numerically in ascending order, and recursively constructs a height-balanced BST from the midpoint of each subarray (`null` for empty/invalid arrays).
* **Visualization (`prettyPrint(node)`):** Prints the binary tree in the terminal with right subtrees above and left subtrees below each node.
* **Search & Mutation**
  * `includes(value)`: Iteratively searches for `value` using BST ordering and returns a boolean.
  * `insert(value)`: Iteratively inserts a new node without duplicating existing values, handling empty trees (`this.root === null`).
  * `deleteItem(value)`: Recursively removes a target node across leaf, single-child, and two-child cases (replacing two-child nodes with their in-order successor from the right subtree).
* **Traversals (Callback-Based)**
  * `levelOrderForEach(callback)`: Breadth-first traversal using a queue (`FIFO`).
  * `inOrderForEach(callback)`: Depth-first left-root-right traversal (visits BST values in ascending order).
  * `preOrderForEach(callback)`: Depth-first root-left-right traversal.
  * `postOrderForEach(callback)`: Depth-first left-right-root traversal.
* **Metrics, Balance & Rebalancing**
  * `height(value)`: Finds the target node and returns the number of edges on the longest path down to a leaf (`0` for a leaf node, `undefined` if not found).
  * `depth(value)`: Returns the number of edges from the root down to the target node (`0` for the root, `undefined` if not found).
  * `isBalanced()`: Checks in a single bottom-up pass that every node has a left-right subtree height difference of at most `1` and balanced subtrees.
  * `rebalance()`: Collects existing values via `inOrderForEach` and rebuilds a balanced tree via `buildTree`.

## Running the Scripts

Run from the project directory using Node.js:

```bash
node main.js
node driver.js