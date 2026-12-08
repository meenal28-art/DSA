
let root = null;

class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

function getValue() {
    const input = document.getElementById("value");
    const value = input.value.trim();

    if (value === "" || !Number.isFinite(Number(value))) {
        showMessage("Please enter a valid number.");
        return null;
    }

    return Number(value);
}

function insert(root, value) {
    if (root === null) return new Node(value);

    if (value < root.value) {
        root.left = insert(root.left, value);
    } else if (value > root.value) {
        root.right = insert(root.right, value);
    }

    return root;
}

function insertNode() {
    const value = getValue();
    if (value === null) return;

    if (search(root, value)) {
        showMessage("Value already exists!");
        return;
    }

    root = insert(root, value);
    showMessage(value + " inserted successfully.");
    renderTree();
}

function search(root, value) {
    if (root === null) return false;
    if (root.value === value) return true;

    return value < root.value
        ? search(root.left, value)
        : search(root.right, value);
}

function searchNode() {
    const value = getValue();
    if (value === null) return;

    const found = search(root, value);
    showMessage(found ? value + " found!" : value + " not found.");
    renderTree(found ? value : null);
}

function findMin(node) {
    while (node.left !== null) {
        node = node.left;
    }
    return node;
}

function remove(root, value) {
    if (root === null) return null;

    if (value < root.value) {
        root.left = remove(root.left, value);
    } else if (value > root.value) {
        root.right = remove(root.right, value);
    } else {
        if (root.left === null) return root.right;
        if (root.right === null) return root.left;

        const successor = findMin(root.right);
        root.value = successor.value;
        root.right = remove(root.right, successor.value);
    }

    return root;
}

function deleteNode() {
    const value = getValue();
    if (value === null) return;

    if (!search(root, value)) {
        showMessage(value + " not found.");
        return;
    }

    root = remove(root, value);
    showMessage(value + " deleted successfully.");
    renderTree();
}

function inorder(node, result) {
    if (node) {
        inorder(node.left, result);
        result.push(node.value);
        inorder(node.right, result);
    }
}

function preorder(node, result) {
    if (node) {
        result.push(node.value);
        preorder(node.left, result);
        preorder(node.right, result);
    }
}

function postorder(node, result) {
    if (node) {
        postorder(node.left, result);
        postorder(node.right, result);
        result.push(node.value);
    }
}

function levelorder(node, result) {
    if (!node) return;

    let queue = [node];

    while (queue.length > 0) {
        let current = queue.shift();
        result.push(current.value);

        if (current.left) queue.push(current.left);
        if (current.right) queue.push(current.right);
    }
}

function traverse(type) {
    let result = [];

    if (type === "inorder") inorder(root, result);
    if (type === "preorder") preorder(root, result);
    if (type === "postorder") postorder(root, result);
    if (type === "levelorder") levelorder(root, result);

    document.getElementById("output").textContent =
        result.length ? result.join(" → ") : "Tree is empty.";

    showMessage(type.toUpperCase() + " traversal completed.");
}

function renderNode(node, highlight = null) {
    if (!node) return document.createTextNode("");

    const wrapper = document.createElement("div");
    wrapper.className = "tree-node";

    const value = document.createElement("div");
    value.className = "node-value";

    if (node.value === highlight) {
        value.classList.add("found");
    }

    value.textContent = node.value;
    wrapper.appendChild(value);

    if (node.left || node.right) {
        const children = document.createElement("div");
        children.className = "children";

        [node.left, node.right].forEach(child => {
            const childBox = document.createElement("div");
            childBox.className = "child";

            if (child) {
                childBox.appendChild(renderNode(child, highlight));
            }

            children.appendChild(childBox);
        });

        wrapper.appendChild(children);
    }

    return wrapper;
}

function renderTree(highlight = null) {
    const tree = document.getElementById("tree");
    tree.innerHTML = "";

    if (root) {
        tree.appendChild(renderNode(root, highlight));
    } else {
        tree.textContent = "Tree is empty. Insert a value!";
    }
}

function resetTree() {
    root = null;
    renderTree();
    document.getElementById("output").textContent =
        "No traversal performed yet.";
    showMessage("Tree has been reset.");
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}
