let head = null;
let count = 0;
let traversalNodes = [];
let currentIndex = -1;
let traversalStarted = false;

function createNode(data) {
    return {
        data: data,
        next: null
    };
}

// Insert node at end
function insertNode() {
    let input = document.getElementById("value");
    let value = input.value;

    if (value === "") {
        showMessage("Please enter a value.");
        return;
    }

    let newNode = createNode(Number(value));

    if (head === null) {
        head = newNode;
    } else {
        let temp = head;

        while (temp.next !== null) {
            temp = temp.next;
        }

        temp.next = newNode;
    }

    count++;
    input.value = "";

    resetTraversalState();
    showMessage(value + " inserted successfully.");
    displayList();
}

// Start traversal
function startTraversal() {
    if (head === null) {
        showMessage("Linked List is empty.");
        return;
    }

    traversalNodes = [];
    let temp = head;

    while (temp !== null) {
        traversalNodes.push(temp);
        temp = temp.next;
    }

    currentIndex = 0;
    traversalStarted = true;

    updateTraversal();
}

// Move to next node
function nextNode() {
    if (!traversalStarted) {
        showMessage("Click Start Traversal first.");
        return;
    }

    if (currentIndex >= traversalNodes.length - 1) {
        showMessage("Traversal completed!");
        return;
    }

    currentIndex++;
    updateTraversal();
}

// Update current node
function updateTraversal() {
    let nodes = document.querySelectorAll(".node");

    nodes.forEach(node => {
        node.classList.remove("active");
    });

    nodes[currentIndex].classList.add("active");

    let value = traversalNodes[currentIndex].data;

    document.getElementById("currentNode").textContent = value;

    showMessage(
        "Visiting node " + value +
        " (Position " + (currentIndex + 1) + ")"
    );

    if (currentIndex === traversalNodes.length - 1) {
        showMessage("Visiting " + value + ". This is the last node. Traversal complete!");
    }
}

// Display linked list
function displayList() {
    let display = document.getElementById("listDisplay");

    document.getElementById("headValue").textContent =
        head === null ? "NULL" : head.data;

    document.getElementById("nodeCount").textContent = count;

    display.innerHTML = "";

    if (head === null) {
        display.innerHTML = "<p>Linked List is empty.</p>";
        return;
    }

    let temp = head;

    while (temp !== null) {
        let node = document.createElement("div");
        node.className = "node";
        node.textContent = temp.data;

        display.appendChild(node);

        if (temp.next !== null) {
            let arrow = document.createElement("span");
            arrow.className = "arrow";
            arrow.textContent = "→";
            display.appendChild(arrow);
        }

        temp = temp.next;
    }

    let nullBox = document.createElement("strong");
    nullBox.textContent = "NULL";
    display.appendChild(nullBox);
}

// Reset traversal only
function resetTraversal() {
    resetTraversalState();
    displayList();

    showMessage("Traversal has been reset.");
}

function resetTraversalState() {
    traversalNodes = [];
    currentIndex = -1;
    traversalStarted = false;

    document.getElementById("currentNode").textContent = "-";
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}

displayList();