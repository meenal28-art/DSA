const SIZE = 5;

let matrix = [];

function initializeMatrix() {
    matrix = [];

    for (let i = 0; i < SIZE; i++) {
        matrix[i] = [];

        for (let j = 0; j < SIZE; j++) {
            matrix[i][j] = 0;
        }
    }
}

function insertElement() {
    let row = Number(document.getElementById("row").value);
    let col = Number(document.getElementById("col").value);
    let valueInput = document.getElementById("value").value;

    if (
        document.getElementById("row").value === "" ||
        document.getElementById("col").value === "" ||
        valueInput === ""
    ) {
        showMessage("Please enter row, column and value.");
        return;
    }

    let value = Number(valueInput);

    if (
        !Number.isInteger(row) ||
        !Number.isInteger(col) ||
        row < 0 || row >= SIZE ||
        col < 0 || col >= SIZE
    ) {
        showMessage("Row and column must be between 0 and 4.");
        return;
    }

    if (!Number.isFinite(value) || value === 0) {
        showMessage("Enter a valid non-zero value.");
        return;
    }

    if (matrix[row][col] !== 0) {
        showMessage("That position already contains a value. Delete it first.");
        return;
    }

    matrix[row][col] = value;

    showMessage(value + " inserted at row " + row + ", column " + col + ".");

    clearInputs();
    displayMatrix();
}

function deleteElement() {
    let rowInput = document.getElementById("row").value;
    let colInput = document.getElementById("col").value;

    if (rowInput === "" || colInput === "") {
        showMessage("Enter the row and column to delete.");
        return;
    }

    let row = Number(rowInput);
    let col = Number(colInput);

    if (
        !Number.isInteger(row) ||
        !Number.isInteger(col) ||
        row < 0 || row >= SIZE ||
        col < 0 || col >= SIZE
    ) {
        showMessage("Invalid row or column.");
        return;
    }

    if (matrix[row][col] === 0) {
        showMessage("No non-zero element exists at this position.");
        return;
    }

    matrix[row][col] = 0;

    showMessage("Element deleted successfully.");
    clearInputs();
    displayMatrix();
}

function searchElement() {
    let rowInput = document.getElementById("row").value;
    let colInput = document.getElementById("col").value;

    if (rowInput === "" || colInput === "") {
        showMessage("Enter the row and column to search.");
        return;
    }

    let row = Number(rowInput);
    let col = Number(colInput);

    if (
        !Number.isInteger(row) ||
        !Number.isInteger(col) ||
        row < 0 || row >= SIZE ||
        col < 0 || col >= SIZE
    ) {
        showMessage("Invalid row or column.");
        return;
    }

    let value = matrix[row][col];

    if (value !== 0) {
        showMessage("Found value " + value + " at row " + row + ", column " + col + ".");
    } else {
        showMessage("No non-zero element found at this position.");
    }
}

function displayMatrix() {
    let display = document.getElementById("matrixDisplay");
    let triplet = document.getElementById("tripletDisplay");

    display.innerHTML = "";
    triplet.innerHTML = "";

    let count = 0;

    for (let i = 0; i < SIZE; i++) {
        for (let j = 0; j < SIZE; j++) {
            let cell = document.createElement("div");

            cell.className = matrix[i][j] !== 0
                ? "cell nonzero"
                : "cell";

            cell.textContent = matrix[i][j];

            display.appendChild(cell);

            if (matrix[i][j] !== 0) {
                count++;

                let tr = document.createElement("tr");

                tr.innerHTML =
                    "<td>" + i + "</td>" +
                    "<td>" + j + "</td>" +
                    "<td>" + matrix[i][j] + "</td>";

                triplet.appendChild(tr);
            }
        }
    }

    document.getElementById("count").textContent = count;
}

function resetMatrix() {
    initializeMatrix();
    clearInputs();

    showMessage("Matrix has been reset.");
    displayMatrix();
}

function clearInputs() {
    document.getElementById("row").value = "";
    document.getElementById("col").value = "";
    document.getElementById("value").value = "";
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}

initializeMatrix();
displayMatrix();