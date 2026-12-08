#include <stdio.h>

#define SIZE 5

int matrix[SIZE][SIZE];

// Initialize matrix
void initialize() {
    int i, j;

    for (i = 0; i < SIZE; i++) {
        for (j = 0; j < SIZE; j++) {
            matrix[i][j] = 0;
        }
    }
}

// Insert element
void insert() {
    int row, col, value;

    printf("Enter row (0-4): ");
    scanf("%d", &row);

    printf("Enter column (0-4): ");
    scanf("%d", &col);

    printf("Enter non-zero value: ");
    scanf("%d", &value);

    if (row < 0 || row >= SIZE ||
        col < 0 || col >= SIZE || value == 0) {
        printf("Invalid input.\n");
        return;
    }

    if (matrix[row][col] != 0) {
        printf("Position already occupied.\n");
        return;
    }

    matrix[row][col] = value;

    printf("Element inserted successfully.\n");
}

// Delete element
void deleteElement() {
    int row, col;

    printf("Enter row: ");
    scanf("%d", &row);

    printf("Enter column: ");
    scanf("%d", &col);

    if (row < 0 || row >= SIZE ||
        col < 0 || col >= SIZE) {
        printf("Invalid position.\n");
        return;
    }

    if (matrix[row][col] == 0) {
        printf("No element found.\n");
        return;
    }

    matrix[row][col] = 0;

    printf("Element deleted successfully.\n");
}

// Search element
void search() {
    int row, col;

    printf("Enter row: ");
    scanf("%d", &row);

    printf("Enter column: ");
    scanf("%d", &col);

    if (row < 0 || row >= SIZE ||
        col < 0 || col >= SIZE) {
        printf("Invalid position.\n");
        return;
    }

    if (matrix[row][col] != 0) {
        printf("Element found: %d\n", matrix[row][col]);
    } else {
        printf("Element not found.\n");
    }
}

// Display matrix
void display() {
    int i, j;

    printf("\nSparse Matrix:\n");

    for (i = 0; i < SIZE; i++) {
        for (j = 0; j < SIZE; j++) {
            printf("%4d", matrix[i][j]);
        }
        printf("\n");
    }

    printf("\nTriplet Representation:\n");
    printf("Row\tColumn\tValue\n");

    for (i = 0; i < SIZE; i++) {
        for (j = 0; j < SIZE; j++) {
            if (matrix[i][j] != 0) {
                printf("%d\t%d\t%d\n",
                       i, j, matrix[i][j]);
            }
        }
    }
}

int main() {
    int choice;

    initialize();

    while (1) {
        printf("\n--- SPARSE MATRIX ---\n");
        printf("1. Insert\n");
        printf("2. Delete\n");
        printf("3. Search\n");
        printf("4. Display\n");
        printf("5. Reset\n");
        printf("6. Exit\n");

        printf("Enter your choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                insert();
                break;

            case 2:
                deleteElement();
                break;

            case 3:
                search();
                break;

            case 4:
                display();
                break;

            case 5:
                initialize();
                printf("Matrix reset successfully.\n");
                break;

            case 6:
                return 0;

            default:
                printf("Invalid choice.\n");
        }
    }

    return 0;
}