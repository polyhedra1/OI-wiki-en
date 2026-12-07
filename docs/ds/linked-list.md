This page will briefly introduce linked lists.

## Introduction

A linked list is a data structure used to store data, connecting elements into a chain using pointers. Its main characteristic is that inserting and deleting data is very convenient, but searching for and reading data performs poorly.

## Difference from Arrays

Both linked lists and arrays can be used to store data. Unlike linked lists, arrays store all elements sequentially. Different storage structures have their respective advantages:

Because of its chain-like structure, a linked list can easily delete and insert data, taking $O(1)$ operations. However, because of this, the efficiency of searching and reading data is not as high as that of an array, and random access operations take $O(n)$ time.

Arrays can easily find and read data, with random access taking $O(1)$ operations. However, deletion and insertion operations take $O(n)$ time.

## Building a Linked List

???+ tip "Tip"
    When building a linked list, using pointers can be quite abstract and difficult to understand through text descriptions and code alone. It is recommended to use diagrams to aid understanding.

### Singly Linked List

A singly linked list contains a data field and a pointer field, where the data field is used to store data, and the pointer field is used to connect the current node to the next node.

![](images/list.svg)

???+ note "Implementation"
    === "C++"
        ```cpp
        struct Node {
          int value;
          Node *next;
        };
        ```
    
    === "Python"
        ```python
        class Node:
            def __init__(self, value=None, next=None):
                self.value = value
                self.next = next
        ```

### Doubly Linked List

A doubly linked list also has data fields and pointer fields. The difference is that the pointer fields are divided into left and right (or previous and next), which are used to connect the previous node, current node, and next node.

![](images/double-list.svg)

???+ note "Implementation"
    === "C++"
        ```cpp
        struct Node {
          int value;
          Node *left;
          Node *right;
        };
        ```
    
    === "Python"
        ```python
        class Node:
            def __init__(self, value=None, left=None, right=None):
                self.value = value
                self.left = left
                self.right = right
        ```

## Inserting (Writing) Data into a Linked List

### Singly Linked List

The general workflow is as follows:

1. Initialize the data `node` to be inserted;
2. Point the `next` pointer of `node` to the next node of `p`;
3. Point the `next` pointer of `p` to `node`.

The specific process can be referred to in the following diagrams:

1. ![](./images/list-insert-1.svg)
2. ![](./images/list-insert-2.svg)
3. ![](./images/list-insert-3.svg)

Code implementation:

???+ note "Implementation"
    === "C++"
        ```cpp
        void insertNode(int i, Node *p) {
          Node *node = new Node;
          node->value = i;
          node->next = p->next;
          p->next = node;
        }
        ```
    
    === "Python"
        ```python
        def insertNode(i, p):
            node = Node()
            node.value = i
            node.next = p.next
            p.next = node
        ```

### Singly Circular Linked List

By connecting the head and tail of a linked list, it becomes a circular linked list. Since the head and tail are connected, you need to check whether the original linked list is empty when inserting data: if it is empty, it points to itself; if it is not empty, data is inserted normally.

The general workflow is as follows:

1. Initialize the data `node` to be inserted;
2. Check whether the given linked list node `p` is empty;
3. If it is empty, point both the `next` pointer of `node` and `p` to itself;
4. Otherwise, point the `next` pointer of `node` to the next node of `p`;
5. Point the `next` pointer of `p` to `node`.

The specific process can be referred to in the following diagrams:

1. ![](./images/list-insert-cyclic-1.svg)
2. ![](./images/list-insert-cyclic-2.svg)
3. ![](./images/list-insert-cyclic-3.svg)

Code implementation:

???+ note "Implementation"
    === "C++"
        ```cpp
        void insertNode(int i, Node *p) {
          Node *node = new Node;
          node->value = i;
          node->next = NULL;
          if (p == NULL) {
            p = node;
            node->next = node;
          } else {
            node->next = p->next;
            p->next = node;
          }
        }
        ```
    
    === "Python"
        ```python
        def insertNode(i, p):
            node = Node()
            node.value = i
            node.next = None
            if p == None:
                p = node
                node.next = node
            else:
                node.next = p.next
                p.next = node
        ```

### Doubly Circular Linked List

When inserting data into a doubly circular linked list, in addition to checking whether the given linked list is empty, you also need to modify both the left and right pointers simultaneously.

The general workflow is as follows:

1. Initialize the data `node` to be inserted;
2. Check whether the given linked list node `p` is empty;
3. If it is empty, point the `left` and `right` pointers of `node`, as well as `p`, to itself;
4. Otherwise, point the `left` pointer of `node` to `p`;
5. Point the `right` pointer of `node` to the right node of `p`;
6. Point the `left` pointer of the right node of `p` to `node`;
7. Point the `right` pointer of `p` to `node`.

Code implementation:

???+ note "Implementation"
    === "C++"
        ```cpp
        void insertNode(int i, Node *p) {
          Node *node = new Node;
          node->value = i;
          if (p == NULL) {
            p = node;
            node->left = node;
            node->right = node;
          } else {
            node->left = p;
            node->right = p->right;
            p->right->left = node;
            p->right = node;
          }
        }
        ```
    
    === "Python"
        ```python
        def insertNode(i, p):
            node = Node()
            node.value = i
            if p == None:
                p = node
                node.left = node
                node.right = node
            else:
                node.left = p
                node.right = p.right
                p.right.left = node
                p.right = node
        ```

## Deleting Data from a Linked List

### Singly (Circular) Linked List

Let the node to be deleted be `p`. When deleting it from the linked list, you can simply overwrite the value of `p` with the value of its next node `p->next`, and update the successor pointer of `p` at the same time.

The general workflow is as follows:

1. Assign the value of the next node of `p` to `p`, thereby overwriting `p->value`;
2. Create a new temporary pointer `t` to store the address of `p->next`;
3. Point the `next` pointer of `p` to the node after the next node of `p`, thereby bypassing `p->next`;
4. Delete `t`. At this point, although the address of the original node `p` is still in use and the address actually deleted is that of the original node `p->next`, the data of `p` has been overwritten by `p->next`, rendering `p` nominally existing in name only.

The specific process can be referred to in the following diagrams:

1. ![](./images/list-delete-1.svg)
2. ![](./images/list-delete-2.svg)
3. ![](./images/list-delete-3.svg)

Code implementation:

???+ note "Implementation"
    === "C++"
        ```cpp
        void deleteNode(Node *p) {
          p->value = p->next->value;
          Node *t = p->next;
          p->next = p->next->next;
          delete t;
        }
        ```
    
    === "Python"
        ```python
        def deleteNode(p):
            p.value = p.next.value
            p.next = p.next.next
        ```

### Doubly Circular Linked List

The general workflow is as follows:

1. Point the right pointer of the left node of `p` to the right node of `p`;
2. Point the left pointer of the right node of `p` to the left node of `p`;
3. Create a new temporary pointer `t` to store the address of `p`;
4. Assign the address of the right node of `p` to `p` to prevent `p` from becoming a dangling pointer;
5. Delete `t`.

Code implementation:

???+ note "Implementation"
    === "C++"
        ```cpp
        void deleteNode(Node *&p) {
          p->left->right = p->right;
          p->right->left = p->left;
          Node *t = p;
          p = p->right;
          delete t;
        }
        ```
    
    === "Python"
        ```python
        def deleteNode(p):
            p.left.right = p.right
            p.right.left = p.left
            p = p.right
        ```

## Techniques

### XOR Linked List

An XOR Linked List is essentially a **doubly linked list**, but it uses bitwise XOR operations to implement the functionality of a doubly linked list using only the memory size of a single pointer.

We define `lr = left ^ right` in the `Node` structure, which is the **bitwise XOR value** of the addresses of the preceding and succeeding elements. When traversing forward, XORing the address of the previous element with the `lr` of the current node yields the address of the next element; when traversing backward, XORing the address of the next element with the `lr` of the current node yields the address of the previous element. In this way, the same functionality as a doubly linked list can be achieved with half the memory.
