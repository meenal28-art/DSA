#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left;
    struct Node *right;
};

struct Node *root = NULL;

// Create a new node
struct Node* createNode(int value) {
    struct Node *newNode =
        (struct Node*)malloc(sizeof(struct Node));

    if (newNode == NULL) {
        printf("Memory allocation failed.\n");
        exit(1);
    }

    newNode->data = value;
    newNode->left = NULL;
    newNode->right = NULL;

    return newNode;
}

// Insert node
struct Node* insert(struct Node *node, int value) {
    if (node == NULL) {
        return createNode(value);
    }

    if (value < node->data) {
        node->left = insert(node->left, value);
    }
    else if (value > node->data) {
        node->right = insert(node->right, value);
    }
    else {
        printf("Duplicate values are not allowed.\n");
    }

    return node;
}

// Search node
void search(struct Node *node, int value) {
    if (node == NULL) {
        printf("Element not found.\n");
        return;
    }

    if (node->data == value) {
        printf("Element found.\n");
    }
    else if (value < node->data) {
        search(node->left, value);
    }
    else {
        search(node->right, value);
    }
}

// Find minimum value node
struct Node* findMin(struct Node *node) {
    while (node->left != NULL) {
        node = node->left;
    }

    return node;
}

// Delete node
struct Node* deleteNode(struct Node *node, int value) {
    if (node == NULL) {
        return NULL;
    }

    if (value < node->data) {
        node->left = deleteNode(node->left, value);
    }
    else if (value > node->data) {
        node->right = deleteNode(node->right, value);
    }
    else {
        if (node->left == NULL) {
            struct Node *temp = node->right;
            free(node);
            return temp;
        }

        if (node->right == NULL) {
            struct Node *temp = node->left;
            free(node);
            return temp;
        }

        struct Node *temp = findMin(node->right);

        node->data = temp->data;

        node->right =
            deleteNode(node->right, temp->data);
    }

    return node;
}

// Inorder traversal
void inorder(struct Node *node) {
    if (node != NULL) {
        inorder(node->left);
        printf("%d ", node->data);
        inorder(node->right);
    }
}

// Preorder traversal
void preorder(struct Node *node) {
    if (node != NULL) {
        printf("%d ", node->data);
        preorder(node->left);
        preorder(node->right);
    }
}

// Postorder traversal
void postorder(struct Node *node) {
    if (node != NULL) {
        postorder(node->left);
        postorder(node->right);
        printf("%d ", node->data);
    }
}

// Level order traversal
void levelorder(struct Node *node) {
    if (node == NULL) return;

    struct Node *queue[100];
    int front = 0, rear = 0;

    queue[rear++] = node;

    while (front < rear) {
        struct Node *temp = queue[front++];

        printf("%d ", temp->data);

        if (temp->left != NULL) {
            queue[rear++] = temp->left;
        }

        if (temp->right != NULL) {
            queue[rear++] = temp->right;
        }
    }
}

// Free tree memory
void freeTree(struct Node *node) {
    if (node != NULL) {
        freeTree(node->left);
        freeTree(node->right);
        free(node);
    }
}
int searchExists(struct Node *node, int value);
int main() {
    int choice, value;

    while (1) {
        printf("\n--- BINARY SEARCH TREE ---\n");
        printf("1. Insert\n");
        printf("2. Search\n");
        printf("3. Delete\n");
        printf("4. Inorder Traversal\n");
        printf("5. Preorder Traversal\n");
        printf("6. Postorder Traversal\n");
        printf("7. Level Order Traversal\n");
        printf("8. Reset\n");
        printf("9. Exit\n");

        printf("Enter your choice: ");
        if (scanf("%d", &choice) != 1) {
            printf("Invalid input.\n");
            freeTree(root);
            return 1;
        }

        switch (choice) {
            case 1:
                printf("Enter value: ");
                scanf("%d", &value);
                root = insert(root, value);
                break;

            case 2:
                printf("Enter value to search: ");
                scanf("%d", &value);
                search(root, value);
                break;

            case 3:
                printf("Enter value to delete: ");
                scanf("%d", &value);

                if (searchExists(root, value)) {
                    root = deleteNode(root, value);
                    printf("Node deleted successfully.\n");
                } else {
                    printf("Element not found.\n");
                }
                break;

            case 4:
                printf("Inorder: ");
                inorder(root);
                printf("\n");
                break;

            case 5:
                printf("Preorder: ");
                preorder(root);
                printf("\n");
                break;

            case 6:
                printf("Postorder: ");
                postorder(root);
                printf("\n");
                break;

            case 7:
                printf("Level Order: ");
                levelorder(root);
                printf("\n");
                break;

            case 8:
                freeTree(root);
                root = NULL;
                printf("Tree reset successfully.\n");
                break;

            case 9:
                freeTree(root);
                return 0;

            default:
                printf("Invalid choice.\n");
        }
    }
}

// Check whether a value exists
int searchExists(struct Node *node, int value) {
    while (node != NULL) {
        if (node->data == value) return 1;

        if (value < node->data)
            node = node->left;
        else
            node = node->right;
    }

    return 0;
}