// Part 3: Q21 to Q26 (Arrays 1D)
module.exports = {
  21: {
    cleanDesc: `You are given an array of size N containing distinct integers from 1 to N, with exactly one number missing. Find and print the missing number.\n\n### Input Format\nLine 1: An integer N\nLine 2: N-1 space-separated integers\n\n### Output Format\nPrint the missing number.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Find missing number from 1 to n\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long expectedSum = (long) n * (n + 1) / 2;\n        long actualSum = 0;\n        for (int i = 0; i < n - 1; i++) {\n            actualSum += sc.nextInt();\n        }\n        System.out.println(expectedSum - actualSum);\n    }\n}`,
    cleanSamples: [
      { input: "5\n3 1 2 5", output: "4" },
      { input: "4\n2 3 4", output: "1" }
    ],
    extraTestCases: [
      { input: "3\n1 3", output: "2" },
      { input: "2\n1", output: "2" },
      { input: "6\n1 2 3 4 5", output: "6" }
    ],
    explanation: "The sum of all numbers from 1 to N is N*(N+1)/2. Subtracting the sum of the given N-1 elements yields the missing number."
  },

  22: {
    cleanDesc: `Alice has magical shoes that allow her to climb 3 stairs at once. She can reach a roof if the number of stairs in the house is a multiple of 3. Count how many of the N houses she can reach the roof of.\n\n### Input Format\nLine 1: N (number of houses)\nLine 2: N space-separated integers representing stair counts\n\n### Output Format\nPrint the count of houses Alice can reach the roof of.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Count multiples of 3\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int count = 0;\n        for (int i = 0; i < n; i++) {\n            int stairs = sc.nextInt();\n            if (stairs % 3 == 0) {\n                count++;\n            }\n        }\n        System.out.println(count);\n    }\n}`,
    cleanSamples: [
      { input: "4\n12 21 3 4", output: "3" },
      { input: "5\n1 1 1 1 1", output: "0" }
    ],
    extraTestCases: [
      { input: "3\n3 6 9", output: "3" },
      { input: "1\n99", output: "1" },
      { input: "4\n2 4 5 7", output: "0" }
    ],
    explanation: "Iterate through each house's stair count and increment a counter whenever the stairs are divisible by 3 (stairs % 3 == 0)."
  },

  23: {
    cleanDesc: `Weather monitoring sensor logs need to be recovered by reversing the sequence of temperature readings.\n\n### Input Format\nLine 1: N (number of readings)\nLine 2: N space-separated integers\n\n### Output Format\nPrint the array elements in reverse order separated by spaces.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Reverse and print array\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) {\n            arr[i] = sc.nextInt();\n        }\n        StringBuilder sb = new StringBuilder();\n        for (int i = n - 1; i >= 0; i--) {\n            sb.append(arr[i]);\n            if (i > 0) sb.append(" ");\n        }\n        System.out.println(sb.toString());\n    }\n}`,
    cleanSamples: [
      { input: "5\n23 25 21 19 18", output: "18 19 21 25 23" },
      { input: "3\n30 28 27", output: "27 28 30" }
    ],
    extraTestCases: [
      { input: "1\n42", output: "42" },
      { input: "4\n1 2 3 4", output: "4 3 2 1" },
      { input: "2\n10 20", output: "20 10" }
    ],
    explanation: "Store the elements in an array of size N, then iterate backwards from index N-1 to 0 and print each element separated by spaces."
  },

  24: {
    cleanDesc: `Given an array of size n and an integer d, rotate (left shift) the array by d positions.\n\n### Input Format\nLine 1: Integer n\nLine 2: n space-separated integers\nLine 3: Integer d (shift amount)\n\n### Output Format\nPrint the rotated array elements separated by spaces.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Rotate array left by d positions\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) {\n            arr[i] = sc.nextInt();\n        }\n        int d = sc.nextInt() % n;\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < n; i++) {\n            sb.append(arr[(i + d) % n]);\n            if (i < n - 1) sb.append(" ");\n        }\n        System.out.println(sb.toString());\n    }\n}`,
    cleanSamples: [
      { input: "7\n1 2 3 4 5 6 7\n2", output: "3 4 5 6 7 1 2" },
      { input: "9\n1 7 8 5 4 6 0 2 3\n3", output: "5 4 6 0 2 3 1 7 8" }
    ],
    extraTestCases: [
      { input: "4\n10 20 30 40\n1", output: "20 30 40 10" },
      { input: "5\n1 2 3 4 5\n0", output: "1 2 3 4 5" },
      { input: "3\n5 6 7\n5", output: "7 5 6" }
    ],
    explanation: "Left rotation by d positions shifts each index i to (i + d) % n. Print the elements according to the shifted indices."
  },

  25: {
    cleanDesc: `Given an array of product IDs where 0 represents unsold items, move all 0s to the end of the array while maintaining the relative order of non-zero elements.\n\n### Input Format\nLine 1: N (array size)\nLine 2: N space-separated integers\n\n### Output Format\nPrint the modified array with all 0s shifted to the end.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Move zeros to end\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] arr = new int[n];\n        int[] result = new int[n];\n        int idx = 0;\n        for (int i = 0; i < n; i++) {\n            arr[i] = sc.nextInt();\n            if (arr[i] != 0) {\n                result[idx++] = arr[i];\n            }\n        }\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < n; i++) {\n            sb.append(result[i]);\n            if (i < n - 1) sb.append(" ");\n        }\n        System.out.println(sb.toString());\n    }\n}`,
    cleanSamples: [
      { input: "7\n5 2 0 8 0 2 1", output: "5 2 8 2 1 0 0" },
      { input: "7\n1 0 3 0 5 0 6", output: "1 3 5 6 0 0 0" }
    ],
    extraTestCases: [
      { input: "4\n0 0 0 1", output: "1 0 0 0" },
      { input: "3\n1 2 3", output: "1 2 3" },
      { input: "5\n0 1 0 2 0", output: "1 2 0 0 0" }
    ],
    explanation: "Place all non-zero elements into the result array sequentially starting from index 0. The remaining slots will naturally remain 0."
  },

  26: {
    cleanDesc: `In an inventory of product IDs, negative numbers indicate faulty products. Ignore negative IDs and return the product ID at the middle of the positive list. If there are two middle indices, return the element at the larger index (middle = count / 2). If no positive IDs exist, return -1.\n\n### Input Format\nLine 1: Integer n\nLine 2: n space-separated integers\n\n### Output Format\nPrint the median positive product ID, or -1 if none exist.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Find median of positive IDs\n    }\n}`,
    solutionCode: `import java.util.Scanner;\nimport java.util.ArrayList;\nimport java.util.List;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        List<Integer> positives = new ArrayList<>();\n        for (int i = 0; i < n; i++) {\n            int val = sc.nextInt();\n            if (val > 0) {\n                positives.add(val);\n            }\n        }\n        if (positives.isEmpty()) {\n            System.out.println("-1");\n        } else {\n            int mid = positives.size() / 2;\n            System.out.println(positives.get(mid));\n        }\n    }\n}`,
    cleanSamples: [
      { input: "6\n11 23 -3 3 -5 -32", output: "23" },
      { input: "5\n-10 -20 -30 -40 -50", output: "-1" }
    ],
    extraTestCases: [
      { input: "4\n1 2 3 4", output: "3" },
      { input: "3\n-5 10 -2", output: "10" },
      { input: "1\n7", output: "7" }
    ],
    explanation: "Filter out non-positive integers into a list. If empty, print -1. Otherwise, print the element at index list.size() / 2."
  }
};
