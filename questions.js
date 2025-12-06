const questionsData = [
    {
        question: "What is the time complexity of the following recursive function?<br><pre><code>void fun(int n) {\n  if (n <= 1) return;\n  fun(n - 1);\n  fun(n - 1);\n}</code></pre>",
        options: ["O(n)", "O(n^2)", "O(2^n)", "O(log n)"],
        answer: "O(2^n)"
    },
    {
        question: "Identify the missing logic to detect a cycle in a Linked List (Floyd's Cycle-Finding Algorithm):<br><pre><code>Node *slow = head, *fast = head;\nwhile (fast && fast->next) {\n  slow = slow->next;\n  fast = fast->next->next;\n  if (_______) return true;\n}\nreturn false;</code></pre>",
        options: ["slow == fast->next", "slow == fast", "slow != fast", "fast == head"],
        answer: "slow == fast"
    },
    {
        question: "Which Data Structure is most efficient for implementing a Priority Queue?",
        options: ["Array", "Linked List", "Binary Search Tree", "Heap"],
        answer: "Heap"
    },
    {
        question: "What refers to the problem where a process is indefinitely waiting for a resource held by another process which is waiting for a resource held by the first?",
        options: ["Starvation", "Deadlock", "Livelock", "Race Condition"],
        answer: "Deadlock"
    },
    {
        question: "Fill in the missing condition for Binary Search:<br><pre><code>while (left <= right) {\n  int mid = left + (right - left) / 2;\n  if (arr[mid] == target) return mid;\n  if (arr[mid] < target)\n    ______ = mid + 1;\n  else\n    right = mid - 1;\n}</code></pre>",
        options: ["left", "right", "mid", "target"],
        answer: "left"
    },
    {
        question: "In the OSI Model, which layer is responsible for end-to-end communication and reliability (TCP/UDP)?",
        options: ["Network Layer", "Transport Layer", "Session Layer", "Data Link Layer"],
        answer: "Transport Layer"
    },
    {
        question: "What is the output of the following C code snippet?<br><pre><code>int x = 5;\nprintf(\"%d\", x++ + ++x);</code></pre><br>(Behavior is undefined in standard C, but typically in GCC:)",
        options: ["10", "12", "11", "Undefined Behavior"],
        answer: "Undefined Behavior"
    },
    {
        question: "Which of the following SQL commands is part of DDL (Data Definition Language)?",
        options: ["SELECT", "INSERT", "UPDATE", "CREATE"],
        answer: "CREATE"
    },
    {
        question: "Complete the code to check if a number is a power of 2:<br><pre><code>bool isPowerOfTwo(int n) {\n  return n > 0 && _______;\n}</code></pre>",
        options: ["(n & (n - 1)) == 0", "(n | (n - 1)) == 0", "(n ^ (n - 1)) == 0", "n % 2 == 0"],
        answer: "(n & (n - 1)) == 0"
    },
    {
        question: "What is the primary difference between a Thread and a Process?",
        options: ["Threads have their own heap memory", "Threads share the same memory space", "Processes share stack memory", "Threads cannot be scheduled independently"],
        answer: "Threads share the same memory space"
    },
    {
        question: "Which sorting algorithm has the best Time Complexity in the worst case?",
        options: ["Quick Sort", "Merge Sort", "Bubble Sort", "Insertion Sort"],
        answer: "Merge Sort"
    },
    {
        question: "Identify the missing keyword in the Singleton Pattern (Java):<br><pre><code>public class Singleton {\n  private static Singleton instance;\n  _______ Singleton() {} \n  public static Singleton getInstance() { ... }\n}</code></pre>",
        options: ["public", "static", "private", "protected"],
        answer: "private"
    },
    {
        question: "Which of the following is NOT an ACID property in DBMS?",
        options: ["Atomicity", "Consistency", "Isolation", "Dualism"],
        answer: "Dualism"
    },
    {
        question: "What is the purpose of the 'volatile' keyword in Java/C++?",
        options: ["To make a variable immutable", "To prevent compiler optimization on the variable", "To make a variable private", "To allow multi-threaded access without locking"],
        answer: "To prevent compiler optimization on the variable"
    },
    {
        question: "Correct the DFS traversal snippet:<br><pre><code>void dfs(int u) {\n  visited[u] = true;\n  for (int v : adj[u]) {\n    if (_______) dfs(v);\n  }\n}</code></pre>",
        options: ["!visited[v]", "visited[v]", "u != v", "v != 0"],
        answer: "!visited[v]"
    },
    {
        question: "What does the CAP theorem stand for in Distributed Systems?",
        options: ["Consistency, Availability, Partition Tolerance", "Consistency, Accuracy, Performance", "Concurrency, Availability, Partition Tolerance", "Consistency, Atomicity, Persistence"],
        answer: "Consistency, Availability, Partition Tolerance"
    },
    {
        question: "Which data structure is used to implement recursion?",
        options: ["Queue", "Stack", "Heap", "Hash Map"],
        answer: "Stack"
    },
    {
        question: "What is necessary for a Deadlock to occur? (Coffman Conditions)",
        options: ["Mutual Exclusion", "Hold and Wait", "No Preemption & Circular Wait", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "Predict the output (JavaScript):<br><pre><code>console.log(1 + '1');\nconsole.log(1 - '1');</code></pre>",
        options: ["2, 0", "'11', 0", "'11', '0'", "Error, Error"],
        answer: "'11', 0"
    },
    {
        question: "Which scheduling algorithm results in the minimum average waiting time?",
        options: ["FCFS", "Round Robin", "SJF (Shortest Job First)", "Priority Scheduling"],
        answer: "SJF (Shortest Job First)"
    },
    {
        question: "Complete the QuickSort partition logic:<br><pre><code>for (int j = low; j < high; j++) {\n  if (arr[j] < pivot) {\n    i++;\n    _______;\n  }\n}</code></pre>",
        options: ["swap(arr[i], arr[j])", "arr[i] = arr[j]", "swap(arr[j], arr[pivot])", "i = j"],
        answer: "swap(arr[i], arr[j])"
    },
    {
        question: "What is Virtual Memory?",
        options: ["Memory on the GPU", "An illusion of large main memory", "Static RAM", "Read Only Memory"],
        answer: "An illusion of large main memory"
    },
    {
        question: "Which protocol is stateless?",
        options: ["FTP", "SMTP", "HTTP", "Telnet"],
        answer: "HTTP"
    },
    {
        question: "Complete the Singleton `getInstance` check (Double-Checked Locking):<br><pre><code>if (instance == null) {\n  synchronized(Singleton.class) {\n    if (_______) {\n      instance = new Singleton();\n    }\n  }\n}</code></pre>",
        options: ["instance != null", "instance == null", "true", "this.instance == null"],
        answer: "instance == null"
    },
    {
        question: "What is the height of a balanced Binary Search Tree with N nodes?",
        options: ["O(N)", "O(N^2)", "O(log N)", "O(1)"],
        answer: "O(log N)"
    },
    {
        question: "Which design pattern is used to wrap an interface around an existing class?",
        options: ["Observer", "Factory", "Adapter", "Singleton"],
        answer: "Adapter"
    },
    {
        question: "Identify the missing value in this Karnaugh Map cell for A'B' (assuming minterms at 0, 1, 3):",
        options: ["0", "1", "X", "Don't Care"],
        answer: "1"
    },
    {
        question: "In IP addressing, what is the default subnet mask for Class C?",
        options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
        answer: "255.255.255.0"
    },
    {
        question: "What is the worst-case space complexity of QuickSort?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
        answer: "O(n)"
    },
    {
        question: "Complete the code to find the middle of a Linked List:<br><pre><code>while (fast != null && fast.next != null) {\n  slow = slow.next;\n  _______;\n}</code></pre>",
        options: ["fast = fast.next", "fast = fast.next.next", "fast = slow.next", "slow = fast"],
        answer: "fast = fast.next.next"
    }
];

// End of questions array
