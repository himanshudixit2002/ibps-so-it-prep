import type { QTuple } from "@/lib/types";

const cx = "complexity-analysis";
const arr = "arrays-and-strings";
const ll = "linked-lists";
const sq = "stacks-and-queues";
const tree = "trees-and-binary-search-trees";
const graph = "graphs";
const sort = "sorting-and-searching";
const hash = "hashing";
const design = "algorithm-design-techniques";

export const dsaQuestions: QTuple[] = [
  ["Which traversal of a binary search tree visits the keys in ascending order?", ["Preorder", "Inorder", "Postorder", "Level order"], 1, "Inorder visits left subtree, root, right subtree. In a BST that is exactly sorted order.", "e", tree, true],
  ["The preorder traversal of a BST is 50, 30, 20, 40, 70, 60, 80. What is its postorder traversal?", ["20, 40, 30, 60, 80, 70, 50", "20, 30, 40, 50, 60, 70, 80", "50, 70, 80, 60, 30, 40, 20", "40, 20, 30, 80, 60, 70, 50"], 0, "Build the tree: 50 root, left 30 (children 20, 40), right 70 (children 60, 80). Postorder: 20, 40, 30, 60, 80, 70, 50.", "m", tree, true],
  ["What is the worst-case time to search in an unbalanced BST with n nodes?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 2, "If keys are inserted in sorted order the BST becomes a chain, so search is O(n). Balanced trees like AVL keep it O(log n).", "e", tree],
  ["The maximum number of nodes in a binary tree with k levels (root at level 1) is:", ["2^k", "2^k - 1", "2k", "k^2"], 1, "Level i holds at most 2^(i-1) nodes, and summing over k levels gives 2^k - 1.", "m", tree],
  ["In an AVL tree, the balance factor of every node must be:", ["0 only", "-1, 0 or +1", "Between -2 and +2", "Positive"], 1, "AVL trees allow height difference of at most one between subtrees; rotations restore balance after inserts and deletes.", "m", tree],
  ["In a max-heap, the largest element is at:", ["A leaf", "The root", "The last index", "Any position"], 1, "Every parent is at least as large as its children, so the maximum sits at the root.", "e", tree],
  ["What is the postfix form of A + B * C?", ["AB+C*", "ABC*+", "A+BC*", "ABC+*"], 1, "Multiplication binds tighter: B * C becomes BC*, then add A: ABC*+.", "e", sq],
  ["Evaluate the postfix expression 6 2 3 + - 3 8 2 / + *", ["7", "1", "49", "14"], 0, "2 + 3 = 5; 6 - 5 = 1; 8 / 2 = 4; 3 + 4 = 7; 1 * 7 = 7.", "m", sq],
  ["Which data structure is used for function calls and recursion?", ["Queue", "Stack", "Heap", "Graph"], 1, "Each call pushes an activation record onto the call stack; returning pops it.", "e", sq],
  ["BFS of a graph uses which data structure?", ["Stack", "Queue", "Priority queue", "Hash table"], 1, "BFS explores level by level using a FIFO queue. DFS uses a stack, explicitly or through recursion.", "e", graph],
  ["Dijkstra's algorithm fails to give correct shortest paths when the graph has:", ["Cycles", "Negative edge weights", "More than 100 vertices", "Undirected edges"], 1, "Dijkstra assumes a settled vertex never improves; negative edges break that. Bellman-Ford handles negative weights.", "m", graph],
  ["A minimum spanning tree of a connected graph with V vertices has how many edges?", ["V", "V - 1", "V + 1", "2V"], 1, "Any spanning tree on V vertices has exactly V - 1 edges.", "e", graph],
  ["Kruskal's algorithm is an example of which technique?", ["Dynamic programming", "Greedy", "Backtracking", "Divide and conquer"], 1, "Kruskal greedily picks the cheapest edge that does not form a cycle.", "e", design],
  ["Topological sorting is possible only for:", ["Undirected graphs", "Directed acyclic graphs", "Complete graphs", "Weighted graphs"], 1, "A topological order exists if and only if the directed graph has no cycle.", "m", graph],
  ["What is the worst-case time complexity of quicksort?", ["O(n log n)", "O(n)", "O(n^2)", "O(log n)"], 2, "With bad pivots (for example sorted input and first-element pivot) partitions are lopsided, giving O(n^2). Average case is O(n log n).", "e", sort],
  ["Which sorting algorithm guarantees O(n log n) in the worst case and is stable?", ["Quicksort", "Heap sort", "Merge sort", "Selection sort"], 2, "Merge sort is stable and always O(n log n), at the cost of O(n) extra space. Heap sort is O(n log n) but not stable.", "m", sort],
  ["Binary search requires the input to be:", ["Unsorted", "Sorted", "Linked", "Hashed"], 1, "Binary search halves a sorted range each step, giving O(log n).", "e", sort],
  ["What is the maximum number of comparisons binary search needs on 1,000 sorted elements?", ["10", "100", "500", "1000"], 0, "ceil(log2(1001)) = 10 comparisons in the worst case.", "m", sort],
  ["Which sorting algorithm performs best on an almost sorted array?", ["Insertion sort", "Selection sort", "Heap sort", "Quicksort with first pivot"], 0, "Insertion sort runs in O(n) when only a few elements are out of place.", "m", sort],
  ["The time complexity of the recurrence T(n) = 2T(n/2) + n is:", ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], 1, "Master theorem case 2: a = 2, b = 2, f(n) = n = n^(log_b a), so T(n) = O(n log n). This is merge sort.", "m", cx],
  ["Which complexity grows the fastest?", ["O(n^3)", "O(2^n)", "O(n log n)", "O(n!)"], 3, "n! eventually outgrows 2^n, which outgrows any polynomial.", "e", cx],
  ["Inserting at the head of a singly linked list takes:", ["O(1)", "O(log n)", "O(n)", "O(n^2)"], 0, "You only create a node and update the head pointer.", "e", ll],
  ["Floyd's tortoise and hare technique detects:", ["The middle node only", "A cycle in a linked list", "Duplicate keys", "The length of an array"], 1, "A slow and a fast pointer meet if and only if the list has a cycle.", "m", ll],
  ["For a 2D array A[10][20] stored in row-major order with base address 1000 and 4-byte elements, what is the address of A[2][5] (0-indexed)?", ["1180", "1100", "1200", "1140"], 0, "Offset = (2 x 20 + 5) x 4 = 45 x 4 = 180, so the address is 1000 + 180 = 1180.", "h", arr],
  ["In open addressing, linear probing mainly suffers from:", ["Secondary clustering", "Primary clustering", "Overflow chains", "Rehash loops"], 1, "Linear probing builds long runs of occupied slots (primary clustering). Quadratic probing reduces it but has secondary clustering.", "m", hash],
  ["The average time for search in a well-designed hash table is:", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 0, "With a good hash function and a bounded load factor, lookups take constant expected time.", "e", hash],
  ["Which problem is typically solved with dynamic programming?", ["Binary search", "0/1 knapsack", "Finding the max in an array", "BFS"], 1, "0/1 knapsack has overlapping subproblems and optimal substructure, the two marks of DP.", "e", design],
  ["Huffman coding is used for:", ["Sorting", "Lossless data compression", "Encryption", "Graph traversal"], 1, "Huffman builds optimal prefix codes greedily, giving shorter codes to frequent symbols.", "e", design],
  ["A circular queue implemented in an array of size n can hold at most how many elements if one slot is kept empty to tell full from empty?", ["n", "n - 1", "n + 1", "n / 2"], 1, "Keeping one slot empty means front == rear signals empty and (rear + 1) % n == front signals full.", "h", sq],
];
