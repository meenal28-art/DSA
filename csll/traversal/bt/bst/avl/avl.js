

"use strict";

// AVL Tree Node
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

let root = null;

// Get node height
function getHeight(node) {
    return node ? node.height : 0;
}

// Get balance factor
function getBalance(node) {
    if (!node) return 0;

    return getHeight(node.left) - getHeight(node.right);
}

// Update height
function updateHeight(node) {
    node.height = 1 + Math.max(
        getHeight(node.left),
        getHeight(node.right)
    );
}

// Right rotation
function rightRotate(y) {
    const x = y.left;
    const temp = x.right;

    x.right = y;
    y.left = temp;

    updateHeight(y);
    updateHeight(x);

    return x;
}

// Left rotation
function leftRotate(x) {
    const y = x.right;
    const temp = y.left;

    y.left = x;
    x.right = temp;

    updateHeight(x);
    updateHeight(y);

    return y;
}

// Balance the tree
function balanceNode(node) {
    if (!node) return null;

    updateHeight(node);

    const balance = getBalance(node);

    // LL Rotation
    if (balance > 1 && getBalance(node.left) >= 0) {
        return rightRotate(node);
    }

    // LR Rotation
    if (balance > 1 && getBalance(node.left) < 0) {
        node.left = leftRotate(node.left);
        return rightRotate(node);
    }

    // RR Rotation
    if (balance < -1 && getBalance(node.right) <= 0) {
        return leftRotate(node);
    }

    // RL Rotation
    if (balance < -1 && getBalance(node.right) > 0) {
        node.right = rightRotate(node.right);
        return leftRotate(node);
    }

    return node;
}

// Insert node
function insert(root, value) {
    if (!root) return new Node(value);

    if (value < root.value) {
        root.left = insert(root.left, value);
    } else if (value > root.value) {
        root.right = insert(root.right, value);
    } else {
        return root;
    }

    return balanceNode(root);
}

// Find minimum node
function findMin(node) {
    while (node.left) {
        node = node.left;
    }

    return node;
}

// Delete node
function deleteNode(root, value) {
    if (!root) return null;

    if (value < root.value) {
        root.left = deleteNode(root.left, value);
    } else if (value > root.value) {
        root.right = deleteNode(root.right, value);
    } else {
        if (!root.left || !root.right) {
            root = root.left || root.right;
        } else {
            const successor = findMin(root.right);

            root.value = successor.value;
            root.right = deleteNode(root.right, successor.value);
        }
    }

    return root ? balanceNode(root) : null;
}

// Search node
function search(root, value) {
    if (!root) return false;

    if (root.value === value) return true;

    if (value < root.value) {
        return search(root.left, value);
    }

    return search(root.right, value);
}

// Read input
function getInputValue() {
    const input = document.getElementById("value");
    const value = input.value.trim();

    if (value === "") {
        showMessage("Please enter a number.");
        return null;
    }

    const number = Number(value);

    if (!Number.isSafeInteger(number)) {
        showMessage("Please enter a valid whole number.");
        return null;
    }

    return number;
}

// Insert button
function handleInsert() {
    const value = getInputValue();

    if (value === null) return;

    if (search(root, value)) {
        showMessage("Duplicate values are not allowed!");
        return;
    }

    root = insert(root, value);

    showMessage(value + " inserted successfully. Tree balanced!");
    renderTree();
}

// Delete button
function handleDelete() {
    const value = getInputValue();

    if (value === null) return;

    if (!search(root, value)) {
        showMessage(value + " not found in the tree.");
        return;
    }

    root = deleteNode(root, value);

    showMessage(value + " deleted successfully. Tree rebalanced!");
    renderTree();
}

// Search button
function handleSearch() {
    const value = getInputValue();

    if (value === null) return;

    const found = search(root, value);

    if (found) {
        showMessage(value + " found in the AVL tree!");
    } else {
        showMessage(value + " not found!");
    }

    renderTree(found ? value : null);
}

// Inorder traversal
function inorder(node, result) {
    if (node) {
        inorder(node.left, result);
        result.push(node.value);
        inorder(node.right, result);
    }
}

// Preorder traversal
function preorder(node, result) {
    if (node) {
        result.push(node.value);
        preorder(node.left, result);
        preorder(node.right, result);
    }
}

// Postorder traversal
function postorder(node, result) {
    if (node) {
        postorder(node.left, result);
        postorder(node.right, result);
        result.push(node.value);
    }
}

// Level order traversal
function levelorder(node, result) {
    if (!node) return;

    const queue = [node];

    while (queue.length > 0) {
        const current = queue.shift();

        result.push(current.value);

        if (current.left) queue.push(current.left);
        if (current.right) queue.push(current.right);
    }
}

// Traversal button
function handleTraversal(type) {
    const result = [];

    if (type === "inorder") {
        inorder(root, result);
    } else if (type === "preorder") {
        preorder(root, result);
    } else if (type === "postorder") {
        postorder(root, result);
    } else if (type === "levelorder") {
        levelorder(root, result);
    }

    document.getElementById("output").textContent =
        result.length > 0
            ? result.join(" → ")
            : "Tree is empty.";

    showMessage(type.toUpperCase() + " traversal completed.");
}

// Display a tree node
function createTreeNode(node, highlight) {
    const wrapper = document.createElement("div");
    wrapper.className = "tree-node";

    const circle = document.createElement("div");
    circle.className = "node-value";
    circle.textContent = node.value;

    if (node.value === highlight) {
        circle.classList.add("found");
    }

    const info = document.createElement("div");
    info.className = "node-info";
    info.textContent =
        "H: " + node.height + " | BF: " + getBalance(node);

    wrapper.appendChild(circle);
    wrapper.appendChild(info);

    if (node.left || node.right) {
        const children = document.createElement("div");
        children.className = "children";

        [node.left, node.right].forEach(child => {
            const childBox = document.createElement("div");
            childBox.className = "child";

            if (child) {
                childBox.appendChild(
                    createTreeNode(child, highlight)
                );
            }

            children.appendChild(childBox);
        });

        wrapper.appendChild(children);
    }

    return wrapper;
}

// Display complete tree
function renderTree(highlight = null) {
    const tree = document.getElementById("tree");

    tree.innerHTML = "";

    if (!root) {
        const empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent = "Tree is empty. Insert a number!";
        tree.appendChild(empty);
        return;
    }

    tree.appendChild(createTreeNode(root, highlight));
}

// Display message
function showMessage(message) {
    document.getElementById("message").textContent = message;
}

// Reset tree
function resetTree() {
    root = null;

    renderTree();

    document.getElementById("output").textContent =
        "No traversal performed yet.";

    document.getElementById("value").value = "";

    showMessage("AVL Tree reset successfully!");
}

// Connect buttons
document.getElementById("insertBtn")
    .addEventListener("click", handleInsert);

document.getElementById("deleteBtn")
    .addEventListener("click", handleDelete);

document.getElementById("searchBtn")
    .addEventListener("click", handleSearch);

document.getElementById("resetBtn")
    .addEventListener("click", resetTree);

document.querySelectorAll("[data-traversal]")
    .forEach(button => {
        button.addEventListener("click", function () {
            handleTraversal(this.dataset.traversal);
        });
    });

// Allow Enter key to insert
document.getElementById("value")
    .addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            handleInsert();
        }
    });

// Initial display
renderTree();
