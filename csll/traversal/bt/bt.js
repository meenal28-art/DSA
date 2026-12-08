let root = null;
let count = 0;

function createNode(data) {
    return {
        data: data,
        left: null,
        right: null
    };
}

// Insert node
function insertNode() {
    let input = document.getElementById("value");
    let value = input.value;

    if (value === "") {
        showMessage("Please enter a value.");
        return;
    }

    value = Number(value);

    if (!Number.isFinite(value)) {
        showMessage("Enter a valid number.");
        return;
    }

    if (root === null) {
        root = createNode(value);
        count++;
    } else {
        let temp = root;

        while (true) {
            if (value === temp.data) {
                showMessage("Duplicate values are not allowed.");
                return;
            }

            if (value < temp.data) {
                if (temp.left === null) {
                    temp.left = createNode(value);
                    count++;
                    break;
                }
                temp = temp.left;
            } else {
                if (temp.right === null) {
                    temp.right = createNode(value);
                    count++;
                    break;
                }
                temp = temp.right;
            }
        }
    }

    input.value = "";
    document.getElementById("traversalOutput").textContent =
        "Insert a node and choose a traversal.";

    showMessage(value + " inserted successfully.");
    displayTree();
}

// Search node
function searchNode() {
    let value = document.getElementById("value").value;

    if (value === "") {
        showMessage("Enter a value to search.");
        return;
    }

    value = Number(value);
    let temp = root;

    while (temp !== null) {
        if (temp.data === value) {
            showMessage(value + " found in the Binary Search Tree.");
            return;
        }

        temp = value < temp.data ? temp.left : temp.right;
    }

    showMessage(value + " not found.");
}

// Find minimum node
function findMinimum(node) {
    while (node.left !== null) {
        node = node.left;
    }
    return node;
}

// Delete node
function deleteNode() {
    let value = document.getElementById("value").value;

    if (value === "") {
        showMessage("Enter a value to delete.");
        return;
    }

    value = Number(value);

    if (!searchValue(value)) {
        showMessage(value + " not found.");
        return;
    }

    root = removeNode(root, value);
    count--;

    document.getElementById("value").value = "";
    showMessage(value + " deleted successfully.");
    displayTree();
}

// Check whether a value exists
function searchValue(value) {
    let temp = root;

    while (temp !== null) {
        if (temp.data === value) return true;
        temp = value < temp.data ? temp.left : temp.right;
    }

    return false;
}

// Delete logic
function removeNode(node, value) {
    if (node === null) return null;

    if (value < node.data) {
        node.left = removeNode(node.left, value);
    } else if (value > node.data) {
        node.right = removeNode(node.right, value);
    } else {
        if (node.left === null) return node.right;
        if (node.right === null) return node.left;

        let successor = findMinimum(node.right);
        node.data = successor.data;
        node.right = removeNode(node.right, successor.data);
    }

    return node;
}

// Inorder traversal
function inorder(node, result) {
    if (node !== null) {
        inorder(node.left, result);
        result.push(node.data);
        inorder(node.right, result);
    }
}

// Preorder traversal
function preorder(node, result) {
    if (node !== null) {
        result.push(node.data);
        preorder(node.left, result);
        preorder(node.right, result);
    }
}

// Postorder traversal
function postorder(node, result) {
    if (node !== null) {
        postorder(node.left, result);
        postorder(node.right, result);
        result.push(node.data);
    }
}

// Level order traversal
function levelorder(node, result) {
    if (node === null) return;

    let queue = [node];

    while (queue.length > 0) {
        let current = queue.shift();
        result.push(current.data);

        if (current.left !== null) {
            queue.push(current.left);
        }

        if (current.right !== null) {
            queue.push(current.right);
        }
    }
}

// Perform traversal
function traverse(type) {
    if (root === null) {
        showMessage("Binary Tree is empty.");
        return;
    }

    let result = [];

    if (type === "inorder") {
        inorder(root, result);
    } else if (type === "preorder") {
        preorder(root, result);
    } else if (type === "postorder") {
        postorder(root, result);
    } else if (type === "levelorder") {
        levelorder(root, result);
    }

    document.getElementById("traversalOutput").textContent =
        type.toUpperCase() + ": " + result.join(" → ");

    showMessage(type.toUpperCase() + " traversal completed.");
}

// Build visual tree
function buildTree(node) {
    if (node === null) return "";

    let left = buildTree(node.left);
    let right = buildTree(node.right);

    return `
        <div class="tree">
            <div class="tree-node">${node.data}</div>
            ${
                node.left || node.right
                ? `<div class="children">
                    ${node.left
                        ? `<div class="child">${left}</div>`
                        : `<div class="child"></div>`}
                    ${node.right
                        ? `<div class="child">${right}</div>`
                        : `<div class="child"></div>`}
                  </div>`
                : ""
            }
        </div>
    `;
}

// Display tree
function displayTree() {
    document.getElementById("rootValue").textContent =
        root === null ? "NULL" : root.data;

    document.getElementById("nodeCount").textContent = count;

    let display = document.getElementById("treeDisplay");

    if (root === null) {
        display.innerHTML =
            '<p class="empty">Binary Tree is empty. Insert a node to begin.</p>';
    } else {
        display.innerHTML = buildTree(root);
    }
}

// Reset tree
function resetTree() {
    root = null;
    count = 0;

    document.getElementById("value").value = "";
    document.getElementById("traversalOutput").textContent =
        "No traversal performed yet.";

    showMessage("Binary Tree has been reset.");
    displayTree();
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}

displayTree();