#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

struct Node *head = NULL;

// Insert node at end
void insert() {
    struct Node *newNode, *temp;

    newNode = (struct Node *)malloc(sizeof(struct Node));

    printf("Enter value: ");
    scanf("%d", &newNode->data);

    if (head == NULL) {
        head = newNode;
        newNode->next = head;
    } else {
        temp = head;

        while (temp->next != head) {
            temp = temp->next;
        }

        temp->next = newNode;
        newNode->next = head;
    }

    printf("Node inserted successfully.\n");
}

// Delete node
void deleteNode() {
    struct Node *temp, *prev, *last;
    int value;

    if (head == NULL) {
        printf("List is empty.\n");
        return;
    }

    printf("Enter value to delete: ");
    scanf("%d", &value);

    temp = head;
    prev = NULL;

    do {
        if (temp->data == value) {

            if (temp == head && temp->next == head) {
                head = NULL;
            }
            else if (temp == head) {
                last = head;

                while (last->next != head) {
                    last = last->next;
                }

                head = head->next;
                last->next = head;
            }
            else {
                prev->next = temp->next;
            }

            free(temp);
            printf("Node deleted successfully.\n");
            return;
        }

        prev = temp;
        temp = temp->next;

    } while (temp != head);

    printf("Value not found.\n");
}

// Search node
void search() {
    struct Node *temp;
    int value, position = 1;

    if (head == NULL) {
        printf("List is empty.\n");
        return;
    }

    printf("Enter value to search: ");
    scanf("%d", &value);

    temp = head;

    do {
        if (temp->data == value) {
            printf("Element found at position %d.\n", position);
            return;
        }

        temp = temp->next;
        position++;

    } while (temp != head);

    printf("Element not found.\n");
}

// Display list
void display() {
    struct Node *temp;

    if (head == NULL) {
        printf("Circular Linked List is empty.\n");
        return;
    }

    temp = head;

    printf("HEAD -> ");

    do {
        printf("%d -> ", temp->data);
        temp = temp->next;

    } while (temp != head);

    printf("HEAD\n");
}

// Reset list
void reset() {
    struct Node *temp, *nextNode;

    if (head == NULL) {
        printf("List is already empty.\n");
        return;
    }

    temp = head->next;

    while (temp != head) {
        nextNode = temp->next;
        free(temp);
        temp = nextNode;
    }

    free(head);
    head = NULL;

    printf("List reset successfully.\n");
}

int main() {
    int choice;

    while (1) {
        printf("\n--- CIRCULAR SINGLY LINKED LIST ---\n");
        printf("1. Insert\n");
        printf("2. Delete\n");
        printf("3. Search\n");
        printf("4. Display\n");
        printf("5. Reset\n");
        printf("6. Exit\n");

        printf("Enter your choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1: insert(); break;
            case 2: deleteNode(); break;
            case 3: search(); break;
            case 4: display(); break;
            case 5: reset(); break;
            case 6: reset(); return 0;
            default: printf("Invalid choice.\n");
        }
    }

    return 0;
}