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
        newNode.next = head;
    } else {
        let temp = head;

        while (temp.next !== head) {
            temp = temp.next;
        }

        temp.next = newNode;
        newNode.next = head;
    }

    count++;

    showMessage(value + " inserted successfully.");
    input.value = "";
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
        showMessage("Circular Linked List is empty.");
        return;
    }

    let number = Number(value);
    let current = head;
    let previous = null;

    do {
        if (current.data === number) {
            if (current === head && current.next === head) {
                head = null;
            } else if (current === head) {
                let last = head;

                while (last.next !== head) {
                    last = last.next;
                }

                head = head.next;
                last.next = head;
            } else {
                previous.next = current.next;
            }

            count--;
            input.value = "";

            showMessage(number + " deleted successfully.");
            displayList();
            return;
        }

        previous = current;
        current = current.next;

    } while (current !== head);

    showMessage("Value not found.");
}

// Search node
function searchNode() {
    let input = document.getElementById("value");
    let value = input.value;

    if (value === "") {
        showMessage("Enter a value to search.");
        return;
    }

    if (head === null) {
        showMessage("Circular Linked List is empty.");
        return;
    }

    let temp = head;
    let position = 1;

    do {
        if (temp.data === Number(value)) {
            showMessage(value + " found at position " + position + ".");
            return;
        }

        temp = temp.next;
        position++;

    } while (temp !== head);

    showMessage(value + " not found.");
}

// Display circular linked list
function displayList() {
    let display = document.getElementById("listDisplay");

    document.getElementById("headValue").textContent =
        head === null ? "NULL" : head.data;

    document.getElementById("nodeCount").textContent = count;

    display.innerHTML = "";

    if (head === null) {
        display.innerHTML =
            '<p class="empty">Circular Linked List is empty.</p>';
        return;
    }

    let temp = head;

    do {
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

    } while (temp !== head);

    let returnText = document.createElement("div");
    returnText.className = "return";
    returnText.textContent = "↖ LAST NODE POINTS BACK TO HEAD ↗";

    display.appendChild(returnText);
}

// Reset list
function resetList() {
    head = null;
    count = 0;

    document.getElementById("value").value = "";

    showMessage("Circular Linked List has been reset.");
    displayList();
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}

displayList();