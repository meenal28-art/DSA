let head = null;
let count = 0;

function createNode(data) {
    return {
        data: data,
        next: null
    };
}

// Insert node at the end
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

    showMessage(value + " inserted successfully.");
    displayList();
}

// Delete node by value
function deleteNode() {
    let input = document.getElementById("value");
    let value = input.value;

    if (value === "") {
        showMessage("Enter the value to delete.");
        return;
    }

    if (head === null) {
        showMessage("Linked List is empty.");
        return;
    }

    let number = Number(value);

    if (head.data === number) {
        head = head.next;
        count--;
        input.value = "";
        showMessage(number + " deleted successfully.");
        displayList();
        return;
    }

    let temp = head;

    while (temp.next !== null && temp.next.data !== number) {
        temp = temp.next;
    }

    if (temp.next === null) {
        showMessage("Value not found.");
        return;
    }

    temp.next = temp.next.next;
    count--;
    input.value = "";

    showMessage(number + " deleted successfully.");
    displayList();
}

// Search for a node
function searchNode() {
    let input = document.getElementById("value");
    let value = input.value;

    if (value === "") {
        showMessage("Enter a value to search.");
        return;
    }

    let temp = head;
    let position = 1;

    while (temp !== null) {
        if (temp.data === Number(value)) {
            showMessage(value + " found at position " + position + ".");
            return;
        }

        temp = temp.next;
        position++;
    }

    showMessage(value + " not found.");
}

// Display linked list
function displayList() {
    let display = document.getElementById("listDisplay");

    document.getElementById("headValue").textContent =
        head === null ? "NULL" : head.data;

    document.getElementById("nodeCount").textContent = count;

    if (head === null) {
        display.innerHTML =
            '<p class="empty">Linked List is empty. Insert a node to begin.</p>';
        return;
    }

    display.innerHTML = "";

    let temp = head;

    while (temp !== null) {
        let node = document.createElement("div");
        node.className = "node";

        let data = document.createElement("span");
        data.className = "data";
        data.textContent = temp.data;

        let pointer = document.createElement("span");
        pointer.className = "pointer";
        pointer.textContent = "NEXT";

        node.appendChild(data);
        node.appendChild(pointer);
        display.appendChild(node);

        let arrow = document.createElement("span");
        arrow.className = "arrow";
        arrow.textContent = "→";
        display.appendChild(arrow);

        temp = temp.next;
    }

    let nullBox = document.createElement("span");
    nullBox.className = "null";
    nullBox.textContent = "NULL";
    display.appendChild(nullBox);
}

// Reset linked list
function resetList() {
    head = null;
    count = 0;

    document.getElementById("value").value = "";

    showMessage("Linked List has been reset.");
    displayList();
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}

displayList();