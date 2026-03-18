class Node {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class BinarySearchTree {
  constructor(root = null) {
    this.root = root;
  }

  /** insert(val): insert a new node into the BST with value val.
   * Returns the tree. Uses iteration. */
  insert(val) {
    const newNode = new Node(val);

    if (!this.root) {
      this.root = newNode;
      return this;
    }

    let current = this.root;

    while (true) {
      if (val < current.val) {
        if (!current.left) {
          current.left = newNode;
          return this;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return this;
        }
        current = current.right;
      }
    }
  }

  /** insertRecursively(val): insert a new node into the BST with value val.
   * Returns the tree. Uses recursion. */
  insertRecursively(val) {
    const newNode = new Node(val);

    if (!this.root) {
      this.root = newNode;
      return this;
    }

    function insertNode(current, node) {
      if (node.val < current.val) {
        if (!current.left) current.left = node;
        else insertNode(current.left, node);
      } else {
        if (!current.right) current.right = node;
        else insertNode(current.right, node);
      }
    }

    insertNode(this.root, newNode);
    return this;
  }

  /** find(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses iteration. */
  find(val) {
    let current = this.root;

    while (current) {
      if (val === current.val) return current;
      if (val < current.val) current = current.left;
      else current = current.right;
    }

    return undefined;
  }

  /** findRecursively(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses recursion. */
  findRecursively(val) {
    function findNode(current, val) {
      if (!current) return undefined;
      if (val === current.val) return current;
      if (val < current.val) return findNode(current.left, val);
      return findNode(current.right, val);
    }

    return findNode(this.root, val);
  }

  /** dfsPreOrder(): Traverse the array using pre-order DFS.
   * Return an array of visited nodes. */
  dfsPreOrder() {
    const values = [];

    function traverse(node) {
      if (!node) return;
      values.push(node.val);
      traverse(node.left);
      traverse(node.right);
    }

    traverse(this.root);
    return values;
  }

  /** dfsInOrder(): Traverse the array using in-order DFS.
   * Return an array of visited nodes. */
  dfsInOrder() {
    const values = [];

    function traverse(node) {
      if (!node) return;
      traverse(node.left);
      values.push(node.val);
      traverse(node.right);
    }

    traverse(this.root);
    return values;
  }

  /** dfsPostOrder(): Traverse the array using post-order DFS.
   * Return an array of visited nodes. */
  dfsPostOrder() {
    const values = [];

    function traverse(node) {
      if (!node) return;
      traverse(node.left);
      traverse(node.right);
      values.push(node.val);
    }

    traverse(this.root);
    return values;
  }

  /** bfs(): Traverse the array using BFS.
   * Return an array of visited nodes. */
  bfs() {
    const values = [];
    const queue = [];

    if (!this.root) return values;

    queue.push(this.root);

    while (queue.length) {
      const current = queue.shift();
      values.push(current.val);

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }

    return values;
  }

  /** Further Study!
   * remove(val): Removes a node in the BST with the value val.
   * Returns the removed node. */
  remove(val) {
    let parent = null;
    let current = this.root;

    while (current && current.val !== val) {
      parent = current;
      if (val < current.val) current = current.left;
      else current = current.right;
    }

    if (!current) return undefined;

    const removedNode = current;

    // case 1: two children
    if (current.left && current.right) {
      let successorParent = current;
      let successor = current.right;

      while (successor.left) {
        successorParent = successor;
        successor = successor.left;
      }

      current.val = successor.val;

      if (successorParent.left === successor) {
        successorParent.left = successor.right;
      } else {
        successorParent.right = successor.right;
      }

      return removedNode;
    }

    // case 2: zero or one child
    const child = current.left || current.right;

    // removing root
    if (!parent) {
      this.root = child;
      return removedNode;
    }

    if (parent.left === current) parent.left = child;
    else parent.right = child;

    return removedNode;
  }

  /** Further Study!
   * isBalanced(): Returns true if the BST is balanced, false otherwise. */
  isBalanced() {
    function height(node) {
      if (!node) return 0;
      return 1 + Math.max(height(node.left), height(node.right));
    }

    if (!this.root) return true;

    const leftHeight = height(this.root.left);
    const rightHeight = height(this.root.right);

    return Math.abs(leftHeight - rightHeight) <= 1;
  }

  /** Further Study!
   * findSecondHighest(): Find the second highest value in the BST, if it exists.
   * Otherwise return undefined. */
  findSecondHighest() {
    if (!this.root) return undefined;
    if (!this.root.left && !this.root.right) return undefined;

    let current = this.root;
    let parent = null;

    while (current.right) {
      parent = current;
      current = current.right;
    }

    if (current.left) {
      let temp = current.left;
      while (temp.right) {
        temp = temp.right;
      }
      return temp.val;
    }

    return parent.val;
  }
}

module.exports = BinarySearchTree;