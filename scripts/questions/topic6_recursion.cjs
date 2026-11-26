// Part 6: Q47 to Q54 (Recursion)
module.exports = {
  47: {
    cleanDesc: `Calculate the factorial of a given non-negative integer n using recursion.\n\n### Input Format\nA single integer n (0 <= n <= 20).\n\n### Output Format\nPrint the factorial value of n.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static long factorial(int n) {\n        // Recursive implementation\n        return 1;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(factorial(n));\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static long factorial(int n) {\n        if (n <= 1) return 1;\n        return n * factorial(n - 1);\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(factorial(n));\n    }\n}`,
    cleanSamples: [
      { input: "5", output: "120" },
      { input: "0", output: "1" }
    ],
    extraTestCases: [
      { input: "1", output: "1" },
      { input: "6", output: "720" },
      { input: "10", output: "3628800" }
    ],
    explanation: "Base case: if n <= 1, return 1. Recursive case: return n * factorial(n - 1)."
  },

  48: {
    cleanDesc: `Calculate the total revenue generated from the first n orders, where order i costs i units (sum of first n integers: 1 + 2 + ... + n) using recursion.\n\n### Input Format\nA single integer n.\n\n### Output Format\nPrint the total sum from 1 to n.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int sumOrders(int n) {\n        // Recursive sum\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(sumOrders(n));\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int sumOrders(int n) {\n        if (n <= 0) return 0;\n        return n + sumOrders(n - 1);\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(sumOrders(n));\n    }\n}`,
    cleanSamples: [
      { input: "5", output: "15" },
      { input: "3", output: "6" }
    ],
    extraTestCases: [
      { input: "1", output: "1" },
      { input: "10", output: "55" },
      { input: "0", output: "0" }
    ],
    explanation: "Base case: if n <= 0, return 0. Recursive case: return n + sumOrders(n - 1)."
  },

  49: {
    cleanDesc: `Compute the n-th Fibonacci number using recursion, where F(1) = 1, F(2) = 1, F(3) = 2, and F(n) = F(n-1) + F(n-2).\n\n### Input Format\nA single integer n.\n\n### Output Format\nPrint the n-th Fibonacci number.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int fib(int n) {\n        // Recursive fibonacci\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(fib(n));\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int fib(int n) {\n        if (n <= 0) return 0;\n        if (n == 1 || n == 2) return 1;\n        return fib(n - 1) + fib(n - 2);\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(fib(n));\n    }\n}`,
    cleanSamples: [
      { input: "5", output: "5" },
      { input: "10", output: "55" }
    ],
    extraTestCases: [
      { input: "1", output: "1" },
      { input: "2", output: "1" },
      { input: "7", output: "13" }
    ],
    explanation: "Base cases: F(1)=1, F(2)=1. Recursive step: fib(n-1) + fib(n-2)."
  },

  50: {
    cleanDesc: `Find the Greatest Common Divisor (GCD) of two non-negative integers a and b using the recursive Euclidean algorithm.\n\n### Input Format\nTwo space-separated integers a and b.\n\n### Output Format\nPrint the GCD of a and b.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int gcd(int a, int b) {\n        // Recursive GCD\n        return 1;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        System.out.println(gcd(a, b));\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int gcd(int a, int b) {\n        if (b == 0) return a;\n        return gcd(b, a % b);\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        System.out.println(gcd(a, b));\n    }\n}`,
    cleanSamples: [
      { input: "48 18", output: "6" },
      { input: "56 98", output: "14" }
    ],
    extraTestCases: [
      { input: "10 5", output: "5" },
      { input: "17 19", output: "1" },
      { input: "100 25", output: "25" }
    ],
    explanation: "Euclidean algorithm: gcd(a, b) = gcd(b, a % b). When b becomes 0, return a."
  },

  51: {
    cleanDesc: `Find the maximum element in an array of N integers using recursion.\n\n### Input Format\nLine 1: N (number of elements)\nLine 2: N space-separated integers\n\n### Output Format\nPrint the maximum element.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int findMax(int[] arr, int n) {\n        // Recursive max\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Read and find max\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int findMax(int[] arr, int n) {\n        if (n == 1) return arr[0];\n        return Math.max(arr[n - 1], findMax(arr, n - 1));\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) {\n            arr[i] = sc.nextInt();\n        }\n        System.out.println(findMax(arr, n));\n    }\n}`,
    cleanSamples: [
      { input: "5\n23 12 45 67 34", output: "67" },
      { input: "4\n2 8 1 5", output: "8" }
    ],
    extraTestCases: [
      { input: "1\n99", output: "99" },
      { input: "3\n-5 -2 -10", output: "-2" },
      { input: "5\n10 20 30 40 50", output: "50" }
    ],
    explanation: "Base case: if n == 1, return arr[0]. Otherwise, return Math.max(arr[n - 1], findMax(arr, n - 1))."
  },

  52: {
    cleanDesc: `Count the number of active (set, 1) bits in the binary representation of a positive integer N using recursion.\n\n### Input Format\nA single integer N.\n\n### Output Format\nPrint the number of set bits.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int countBits(int n) {\n        // Recursive bit count\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(countBits(n));\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int countBits(int n) {\n        if (n == 0) return 0;\n        return (n & 1) + countBits(n >> 1);\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(countBits(n));\n    }\n}`,
    cleanSamples: [
      { input: "13", output: "3" },
      { input: "8", output: "1" }
    ],
    extraTestCases: [
      { input: "0", output: "0" },
      { input: "7", output: "3" },
      { input: "15", output: "4" }
    ],
    explanation: "Check the lowest bit with (n & 1). Add it to the recursive call on the right-shifted value countBits(n >> 1) until n reaches 0."
  },

  53: {
    cleanDesc: `Calculate the length of a given string using recursion without using the built-in .length() method.\n\n### Input Format\nA single string.\n\n### Output Format\nPrint the length of the string.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int getLength(String s) {\n        // Recursive length calculation\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        System.out.println(getLength(s));\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int getLength(String s) {\n        if (s.equals("")) return 0;\n        return 1 + getLength(s.substring(1));\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNext()) return;\n        String s = sc.next();\n        System.out.println(getLength(s));\n    }\n}`,
    cleanSamples: [
      { input: "hello", output: "5" },
      { input: "recursion", output: "9" }
    ],
    extraTestCases: [
      { input: "a", output: "1" },
      { input: "java", output: "4" },
      { input: "development", output: "11" }
    ],
    explanation: "Base case: if string is empty, length is 0. Otherwise return 1 + getLength(s.substring(1))."
  },

  54: {
    cleanDesc: `Validate an entered account number by counting the number of digits in the integer N using recursion.\n\n### Input Format\nA single positive integer N.\n\n### Output Format\nPrint the count of digits in N.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int countDigits(int n) {\n        // Recursive digit count\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(countDigits(n));\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static int countDigits(int n) {\n        if (n < 10) {\n            return 1;\n        }\n        return 1 + countDigits(n / 10);\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(countDigits(n));\n    }\n}`,
    cleanSamples: [
      { input: "12345", output: "5" },
      { input: "9", output: "1" }
    ],
    extraTestCases: [
      { input: "100", output: "3" },
      { input: "100000", output: "6" },
      { input: "42", output: "2" }
    ],
    explanation: "Base case: if n < 10, it has 1 digit. Otherwise return 1 + countDigits(n / 10)."
  }
};
