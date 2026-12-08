author: Alex-McAvoy, lingkerio, LvCGame

## Weighted Path Length of a Tree

Given a binary tree with $n$ weighted leaf nodes, the sum of the products of the path length from the root to each leaf node and the weight of that leaf node is called the **Weighted Path Length (WPL)** of the tree.

Let $w_i$ be the weight of the $i$-th leaf node of the binary tree, and $l_i$ be the path length from the root to the $i$-th leaf node. The formula for WPL is as follows:

$$
WPL=\sum_{i=1}^nw_il_i
$$

![](./images/huffman-tree-1.svg)

As shown in the figure above, the calculation process and result for its WPL are:

$$
WPL=2*2+3*2+4*2+7*2=4+6+8+14=32
$$

## Structure

For a given set of leaf nodes with fixed weights, different binary trees can be constructed. The binary tree with the **minimum WPL** is called a **Huffman Tree**.

In a Huffman tree, leaf nodes with smaller weights are farther from the root, while leaf nodes with larger weights are closer to the root. Furthermore, only the leaf nodes have a degree of 0, while all other nodes have a degree of 2.

## Huffman Algorithm

The Huffman algorithm is used to construct a Huffman tree. The steps are as follows:

1.  **Initialization**: Construct $n$ binary trees, each consisting of only a single root node, from the given $n$ weights to obtain a set of binary trees $F$.
2.  **Selection and Merging**: Select the two binary trees with the **smallest** root node weights from the set $F$ and use them as left and right subtrees to construct a new binary tree. The weight of the root node of this new binary tree is the sum of the weights of its left and right subtree root nodes.
3.  **Deletion and Addition**: Remove the two binary trees used as left and right subtrees from $F$, and add the newly created binary tree to $F$.
4.  Repeat steps 2 and 3 until only one binary tree remains in the set. This binary tree is the Huffman tree.

![](./images/huffman-tree-2.svg)

### Proof of Correctness

???+ note "Lemma"
    The two leaf nodes with the smallest weights in an optimal prefix coding tree (Huffman tree) are always the deepest leaf nodes, and adjusting these two nodes to be sibling nodes will at least not destroy the optimality of the coding tree.
    
    ??? note "Proof"
        We use proof by contradiction. Suppose that in an optimal prefix coding tree, there exist two leaf nodes with the smallest weights that are not the deepest leaf nodes. Let these two nodes be $a$ and $b$, and assume their depth is less than some deepest leaf node $c$. We can swap $a$ and $c$, or $b$ and $c$. Since the Huffman algorithm ensures that the tree merges the smallest weight leaf nodes at each level, the WPL of the tree will decrease after the swap. This contradiction shows that the assumption is false; therefore, the two leaf nodes with the smallest weights must be the deepest.
        
        Next, suppose these two smallest-weight leaf nodes are $a$ and $b$, and they have the same depth. If they are not sibling nodes in an optimal prefix coding tree, assume there exist other nodes $c$ and $d$ that are siblings of $a$ and $b$ respectively (e.g., $a$ and $c$ are siblings, $b$ and $d$ are siblings). We can merge $a$ and $b$ into a subtree.
        
        -   If the sum of the weights of $a$ and $b$ is less than the weight of $c$ or $d$, we can merge the newly formed subtree with the node of larger weight (e.g., $c$ or $d$) to form a new subtree, which would decrease the WPL.
        -   If the sum of the weights of $a$ and $b$ is not less than the weights of $c$ and $d$, we can simply adjust $a$ and $b$ to be siblings, and $c$ and $d$ as another pair of siblings; the WPL will not increase.
        
        Therefore, after such adjustments, optimality is not destroyed, which proves the lemma.

???+ note "Theorem"
    The prefix coding tree obtained by the Huffman algorithm is an optimal prefix coding tree.
    
    ??? note "Proof"
        We use mathematical induction to prove this theorem.
        
        -   **Base Case**: When the number of characters $n = 2$, it is obvious that merging the two characters directly into a tree results in an optimal coding tree.
        -   **Inductive Hypothesis**: Assume that for $n = k$ ($k \geq 2$) characters, the Huffman algorithm produces an optimal prefix coding tree.
        -   **Inductive Step**: For $n = k + 1$ characters, we select the two characters with the smallest weights and merge them into a subtree, with the root of the subtree acting as a virtual character (virtual node). According to the lemma, this operation does not destroy the optimality of the prefix coding tree. At this point, the virtual character and the remaining $k-1$ characters form a set of $k$ characters. According to the inductive hypothesis, the Huffman algorithm produces an optimal prefix coding tree for $k$ characters.
        
        Therefore, by mathematical induction, the Huffman algorithm produces an optimal prefix coding tree for any number of characters $n$.

## Huffman Coding

In programming, we usually assign a unique code to each character to represent a set of characters, which is called **encoding**.

In binary encoding, if all codes have the same length, representing $n$ different characters requires $\left \lceil \log_2 n \right \rceil$ bits, which is called **fixed-length encoding**.

If the **frequency of use** for each character is equal, fixed-length encoding is undoubtedly the most space-efficient method. However, if characters appear with different frequencies, we can assign shorter codes to high-frequency characters and longer codes to low-frequency characters to construct a **variable-length encoding**, thereby achieving better space efficiency.

When designing variable-length encoding, we must ensure unique decodability. If no code in a set is a prefix of any other code, the set is called a **prefix code**, which guarantees unique decodability.

A Huffman tree can be used to construct the **shortest prefix code**, known as **Huffman Coding**. The construction steps are as follows:

1.  Let the character set to be encoded be $d_1, d_2, \dots, d_n$, with frequencies $w_1, w_2, \dots, w_n$.
2.  Construct a Huffman tree using $d_1, d_2, \dots, d_n$ as leaf nodes and $w_1, w_2, \dots, w_n$ as their weights.
3.  Define the left branch of the Huffman tree as $0$ and the right branch as $1$. The sequence of $0$s and $1$s along the path from the root to each leaf node is the code for the character corresponding to that leaf node.

![](./images/huffman-tree-3.svg)

## Example Code

??? note "Construction of a Huffman Tree"
    ```cpp
    struct HNode {
      int weight;
      HNode *lchild, *rchild;
    };
    
    using Htree = HNode *;
    
    Htree createHuffmanTree(int arr[], int n) {
      Htree forest[N];
      Htree root = NULL;
      for (int i = 0; i < n; i++) {  // Store all nodes in a forest
        Htree temp;
        temp = (Htree)malloc(sizeof(HNode));
        temp->weight = arr[i];
        temp->lchild = temp->rchild = NULL;
        forest[i] = temp;
      }
    
      for (int i = 1; i < n; i++) {  // Build Huffman tree in n-1 iterations
        int minn = -1, minnSub;  // minn is the index of the minimum root, minnSub is the index of the second minimum root
        for (int j = 0; j < n; j++) {
          if (forest[j] != NULL && minn == -1) {
            minn = j;
            continue;
          }
          if (forest[j] != NULL) {
            minnSub = j;
            break;
          }
        }
    
        for (int j = minnSub; j < n; j++) {  // Assign values based on minn and minnSub
          if (forest[j] != NULL) {
            if (forest[j]->weight < forest[minn]->weight) {
              minnSub = minn;
              minn = j;
            } else if (forest[j]->weight < forest[minnSub]->weight) {
              minnSub = j;
            }
          }
        }
    
        // Build a new tree
        root = (Htree)malloc(sizeof(HNode));
        root->weight = forest[minn]->weight + forest[minnSub]->weight;
        root->lchild = forest[minn];
        root->rchild = forest[minnSub];
    
        forest[minn] = root;     // Point the pointer of the new tree to the minn position
        forest[minnSub] = NULL;  // Set minnSub position to null
      }
      return root;
    }
    ```

??? note "Calculating the WPL of a Constructed Huffman Tree"
    ```cpp
    struct HNode {
      int weight;
      HNode *lchild, *rchild;
    };
    
    using Htree = HNode *;
    
    int getWPL(Htree root, int len) {  // Recursive implementation to calculate WPL for a built Huffman tree
      if (root == NULL)
        return 0;
      else {
        if (root->lchild == NULL && root->rchild == NULL)  // Leaf node
          return root->weight * len;
        else {
          int left = getWPL(root->lchild, len + 1);
          int right = getWPL(root->rchild, len + 1);
          return left + right;
        }
      }
    }
    ```

??? note "Calculating WPL Directly for an Unbuilt Huffman Tree"
    ```cpp
    int getWPL(int arr[], int n) {  // Calculate WPL directly for an unbuilt Huffman tree
      priority_queue<int, vector<int>, greater<int>> huffman;  // Min-heap
      for (int i = 0; i < n; i++) huffman.push(arr[i]);
    
      int res = 0;
      for (int i = 0; i < n - 1; i++) {
        int x = huffman.top();
        huffman.pop();
        int y = huffman.top();
        huffman.pop();
        int temp = x + y;
        res += temp;
        huffman.push(temp);
      }
      return res;
    }
    ```

??? note "Calculating Huffman Coding for a Given Sequence"
    ```cpp
    struct HNode {
      int weight;
      HNode *lchild, *rchild;
    };
    
    using Htree = HNode *;
    
    void huffmanCoding(Htree root, int len, int arr[]) {  // Calculate Huffman coding
      if (root != NULL) {
        if (root->lchild == NULL && root->rchild == NULL) {
          printf("Code for character with node weight %d: ", root->weight);
          for (int i = 0; i < len; i++) printf("%d", arr[i]);
          printf("\n");
        } else {
          arr[len] = 0;
          huffmanCoding(root->lchild, len + 1, arr);
          arr[len] = 1;
          huffmanCoding(root->rchild, len + 1, arr);
        }
      }
    }
    ```
