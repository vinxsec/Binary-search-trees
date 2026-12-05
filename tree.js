class Node {
  constructor(data, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

class Tree {
  constructor(array = []) {
    this.root = this.buildTree(array);
  }

  buildTree(array) {
    if (!Array.isArray(array) || array.length === 0) {
      return null;
    }

    const sortedUnique = [...new Set(array)].sort((a, b) => a - b);

    const buildRecursive = (start, end) => {
      if (start > end) {
        return null;
      }

      const mid = Math.floor((start + end) / 2);
      const node = new Node(sortedUnique[mid]);

      node.left = buildRecursive(start, mid - 1);
      node.right = buildRecursive(mid + 1, end);

      return node;
    };

    return buildRecursive(0, sortedUnique.length - 1);
  }

  includes(value) {
    let current = this.root;

    while (current !== null) {
      if (value === current.data) {
        return true;
      }

      if (value < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return false;
  }

  insert(value) {
    const newNode = new Node(value);

    if (this.root === null) {
      this.root = newNode;
      return;
    }

    let current = this.root;

    while (true) {
      if (value === current.data) {
        return;
      }

      if (value < current.data) {
        if (current.left === null) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }

  deleteItem(value) {
    const findMin = (node) => {
      let current = node;
      while (current.left !== null) {
        current = current.left;
      }
      return current;
    };

    const deleteRecursive = (node, target) => {
      if (node === null) {
        return null;
      }

      if (target < node.data) {
        node.left = deleteRecursive(node.left, target);
        return node;
      }

      if (target > node.data) {
        node.right = deleteRecursive(node.right, target);
        return node;
      }

      if (node.left === null && node.right === null) {
        return null;
      }

      if (node.left === null) {
        return node.right;
      }

      if (node.right === null) {
        return node.left;
      }

      const successor = findMin(node.right);
      node.data = successor.data;
      node.right = deleteRecursive(node.right, successor.data);
      return node;
    };

    this.root = deleteRecursive(this.root, value);
  }

  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    if (this.root === null) {
      return;
    }

    const queue = [this.root];

    while (queue.length > 0) {
      const current = queue.shift();
      callback(current.data);

      if (current.left !== null) {
        queue.push(current.left);
      }

      if (current.right !== null) {
        queue.push(current.right);
      }
    }
  }

  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    const traverse = (node) => {
      if (node === null) {
        return;
      }
      traverse(node.left);
      callback(node.data);
      traverse(node.right);
    };

    traverse(this.root);
  }

  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    const traverse = (node) => {
      if (node === null) {
        return;
      }
      callback(node.data);
      traverse(node.left);
      traverse(node.right);
    };

    traverse(this.root);
  }

  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    const traverse = (node) => {
      if (node === null) {
        return;
      }
      traverse(node.left);
      traverse(node.right);
      callback(node.data);
    };

    traverse(this.root);
  }

  height(value) {
    let targetNode = this.root;

    while (targetNode !== null && targetNode.data !== value) {
      targetNode = value < targetNode.data ? targetNode.left : targetNode.right;
    }

    if (targetNode === null) {
      return undefined;
    }

    const measureEdges = (node) => {
      if (node === null) {
        return -1;
      }
      return 1 + Math.max(measureEdges(node.left), measureEdges(node.right));
    };

    return measureEdges(targetNode);
  }

  depth(value) {
    let current = this.root;
    let edges = 0;

    while (current !== null) {
      if (value === current.data) {
        return edges;
      }

      current = value < current.data ? current.left : current.right;
      edges += 1;
    }

    return undefined;
  }

  isBalanced() {
    const checkBalance = (node) => {
      if (node === null) {
        return { balanced: true, height: -1 };
      }

      const left = checkBalance(node.left);
      if (!left.balanced) {
        return { balanced: false, height: 0 };
      }

      const right = checkBalance(node.right);
      if (!right.balanced) {
        return { balanced: false, height: 0 };
      }

      const isCurrentBalanced = Math.abs(left.height - right.height) <= 1;
      const currentHeight = 1 + Math.max(left.height, right.height);

      return {
        balanced: isCurrentBalanced,
        height: currentHeight,
      };
    };

    return checkBalance(this.root).balanced;
  }

  rebalance() {
    if (this.root === null) {
      return;
    }

    const values = [];
    this.inOrderForEach((value) => values.push(value));
    this.root = this.buildTree(values);
  }
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }
  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

export { Node, Tree, prettyPrint };