// Part 4: Q27 to Q36 (Arrays 2D)
module.exports = {
  27: {
    cleanDesc: `Teachers maintain attendance records for classes using two matrices. Merge the records by adding corresponding elements of the two matrices of size R x C.\n\n### Input Format\nLine 1: Two integers R and C\nNext R lines: C space-separated integers (Matrix 1)\nNext R lines: C space-separated integers (Matrix 2)\n\n### Output Format\nPrint the merged matrix of size R x C.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int r = sc.nextInt();\n        int c = sc.nextInt();\n        // Merge matrices by addition\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int r = sc.nextInt();\n        int c = sc.nextInt();\n        int[][] m1 = new int[r][c];\n        for (int i = 0; i < r; i++) {\n            for (int j = 0; j < c; j++) {\n                m1[i][j] = sc.nextInt();\n            }\n        }\n        for (int i = 0; i < r; i++) {\n            StringBuilder sb = new StringBuilder();\n            for (int j = 0; j < c; j++) {\n                int sum = m1[i][j] + sc.nextInt();\n                sb.append(sum);\n                if (j < c - 1) sb.append(" ");\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}`,
    cleanSamples: [
      { input: "2 3\n1 2 3\n4 5 6\n7 8 9\n1 1 1", output: "8 10 12\n5 6 7" },
      { input: "3 2\n1 2\n3 4\n5 6\n7 8\n9 10\n11 12", output: "8 10\n12 14\n16 18" }
    ],
    extraTestCases: [
      { input: "1 1\n5\n10", output: "15" },
      { input: "2 2\n1 0\n0 1\n0 1\n1 0", output: "1 1\n1 1" },
      { input: "2 1\n3\n4\n2\n5", output: "5\n9" }
    ],
    explanation: "Read dimensions R and C. Store the first matrix, then as elements of the second matrix are read, add them to the corresponding elements and print row by row."
  },

  28: {
    cleanDesc: `Check whether a given square matrix of size N x N is an Upper Triangular Matrix (all elements strictly below the main diagonal, where i > j, are 0).\n\n### Input Format\nLine 1: Integer N\nNext N lines: N space-separated integers\n\n### Output Format\nPrint "Upper triangular matrix" if valid; otherwise print "Not an Upper triangular matrix".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Check upper triangular\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        boolean isUpper = true;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                int val = sc.nextInt();\n                if (i > j && val != 0) {\n                    isUpper = false;\n                }\n            }\n        }\n        if (isUpper) {\n            System.out.println("Upper triangular matrix");\n        } else {\n            System.out.println("Not an Upper triangular matrix");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "3\n1 2 3\n0 1 2\n0 0 1", output: "Upper triangular matrix" },
      { input: "3\n0 0 0\n0 8 0\n4 9 7", output: "Not an Upper triangular matrix" }
    ],
    extraTestCases: [
      { input: "2\n5 9\n0 3", output: "Upper triangular matrix" },
      { input: "2\n1 2\n3 4", output: "Not an Upper triangular matrix" },
      { input: "1\n5", output: "Upper triangular matrix" }
    ],
    explanation: "For every element at row i and column j, if i > j (below the diagonal) and the value is not 0, set isUpper to false."
  },

  29: {
    cleanDesc: `A warehouse robot scans items in an R x C grid in a snake-like pattern: traversing even rows from left to right, and odd rows from right to left.\n\n### Input Format\nLine 1: Two integers R and C\nNext R lines: C space-separated integers\n\n### Output Format\nPrint all elements visited in snake pattern order, separated by a single space.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int r = sc.nextInt();\n        int c = sc.nextInt();\n        // Snake traversal\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int r = sc.nextInt();\n        int c = sc.nextInt();\n        int[][] m = new int[r][c];\n        for (int i = 0; i < r; i++) {\n            for (int j = 0; j < c; j++) {\n                m[i][j] = sc.nextInt();\n            }\n        }\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < r; i++) {\n            if (i % 2 == 0) {\n                for (int j = 0; j < c; j++) {\n                    if (sb.length() > 0) sb.append(" ");\n                    sb.append(m[i][j]);\n                }\n            } else {\n                for (int j = c - 1; j >= 0; j--) {\n                    if (sb.length() > 0) sb.append(" ");\n                    sb.append(m[i][j]);\n                }\n            }\n        }\n        System.out.println(sb.toString());\n    }\n}`,
    cleanSamples: [
      { input: "3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12", output: "1 2 3 4 8 7 6 5 9 10 11 12" },
      { input: "2 3\n1 2 3\n4 5 6", output: "1 2 3 6 5 4" }
    ],
    extraTestCases: [
      { input: "1 3\n10 20 30", output: "10 20 30" },
      { input: "3 1\n1\n2\n3", output: "1 2 3" },
      { input: "2 2\n7 8\n9 10", output: "7 8 10 9" }
    ],
    explanation: "Store the matrix. For each row i: if i is even, loop j from 0 to C-1; if i is odd, loop j from C-1 down to 0."
  },

  30: {
    cleanDesc: `A quality control team monitors defect levels across multiple batches in an R x C grid. Find and print the maximum defect level in each row.\n\n### Input Format\nLine 1: Two integers R and C\nNext R lines: C space-separated integers\n\n### Output Format\nPrint R lines, where each line contains the maximum value of that row.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int r = sc.nextInt();\n        int c = sc.nextInt();\n        // Find row maximums\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int r = sc.nextInt();\n        int c = sc.nextInt();\n        for (int i = 0; i < r; i++) {\n            int max = Integer.MIN_VALUE;\n            for (int j = 0; j < c; j++) {\n                int val = sc.nextInt();\n                if (val > max) max = val;\n            }\n            System.out.println(max);\n        }\n    }\n}`,
    cleanSamples: [
      { input: "3 4\n5 3 8 6\n2 9 4 7\n1 6 3 8", output: "8\n9\n8" },
      { input: "2 3\n1 2 3\n4 5 6", output: "3\n6" }
    ],
    extraTestCases: [
      { input: "1 4\n10 20 5 15", output: "20" },
      { input: "3 1\n4\n2\n9", output: "4\n2\n9" },
      { input: "2 2\n-5 -2\n-10 -20", output: "-2\n-10" }
    ],
    explanation: "For each of the R rows, track the maximum value among its C elements and print it on a new line."
  },

  31: {
    cleanDesc: `Count the number of rows in an R x C matrix that are sorted in strictly ascending or descending order.\n\n### Input Format\nLine 1: Two integers R and C\nNext R lines: C space-separated integers\n\n### Output Format\nPrint the total count of sorted rows.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int r = sc.nextInt();\n        int c = sc.nextInt();\n        // Count sorted rows\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int r = sc.nextInt();\n        int c = sc.nextInt();\n        int count = 0;\n        for (int i = 0; i < r; i++) {\n            int[] row = new int[c];\n            for (int j = 0; j < c; j++) {\n                row[j] = sc.nextInt();\n            }\n            if (c <= 1) {\n                count++;\n                continue;\n            }\n            boolean asc = true;\n            boolean desc = true;\n            for (int j = 0; j < c - 1; j++) {\n                if (row[j] >= row[j + 1]) asc = false;\n                if (row[j] <= row[j + 1]) desc = false;\n            }\n            if (asc || desc) {\n                count++;\n            }\n        }\n        System.out.println(count);\n    }\n}`,
    cleanSamples: [
      { input: "4 5\n10 20 30 40 50\n15 10 5 0 -5\n5 5 6 7 8\n9 11 10 13 14", output: "2" },
      { input: "3 4\n1 2 3 4\n5 4 3 2\n7 8 8 9", output: "2" }
    ],
    extraTestCases: [
      { input: "2 3\n1 2 3\n3 2 1", output: "2" },
      { input: "2 3\n1 3 2\n5 2 7", output: "0" },
      { input: "1 2\n10 20", output: "1" }
    ],
    explanation: "For each row, inspect adjacent elements. If every adjacent pair is non-decreasing or every pair is non-increasing, count that row as sorted."
  },

  32: {
    cleanDesc: `In an N x N power distribution grid, compute the sum of the primary diagonal (top-left to bottom-right) and secondary diagonal (top-right to bottom-left).\n\n### Input Format\nLine 1: Integer N\nNext N lines: N space-separated integers\n\n### Output Format\nPrint two space-separated integers: the sum of the primary diagonal and the sum of the secondary diagonal.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Compute diagonal sums\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long diag1 = 0;\n        long diag2 = 0;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                int val = sc.nextInt();\n                if (i == j) diag1 += val;\n                if (i + j == n - 1) diag2 += val;\n            }\n        }\n        System.out.println(diag1 + " " + diag2);\n    }\n}`,
    cleanSamples: [
      { input: "3\n5 2 3\n8 6 4\n1 9 7", output: "18 10" },
      { input: "4\n10 2 3 4\n5 11 6 7\n8 9 12 13\n14 15 16 17", output: "50 33" }
    ],
    extraTestCases: [
      { input: "1\n5", output: "5 5" },
      { input: "2\n1 2\n3 4", output: "5 5" },
      { input: "3\n1 0 0\n0 1 0\n0 0 1", output: "3 1" }
    ],
    explanation: "Elements where i == j form the primary diagonal, and elements where i + j == n - 1 form the secondary diagonal. Accumulate both and print them space-separated."
  },

  33: {
    cleanDesc: `Rotate an N x N 2D matrix representing an image by 90 degrees clockwise in-place.\n\n### Input Format\nLine 1: Integer N\nNext N lines: N space-separated integers\n\n### Output Format\nPrint the rotated N x N matrix.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Rotate matrix 90 degrees clockwise\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[][] m = new int[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                m[i][j] = sc.nextInt();\n            }\n        }\n        // Transpose\n        for (int i = 0; i < n; i++) {\n            for (int j = i; j < n; j++) {\n                int temp = m[i][j];\n                m[i][j] = m[j][i];\n                m[j][i] = temp;\n            }\n        }\n        // Reverse each row\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n / 2; j++) {\n                int temp = m[i][j];\n                m[i][j] = m[i][n - 1 - j];\n                m[i][n - 1 - j] = temp;\n            }\n        }\n        // Print\n        for (int i = 0; i < n; i++) {\n            StringBuilder sb = new StringBuilder();\n            for (int j = 0; j < n; j++) {\n                sb.append(m[i][j]);\n                if (j < n - 1) sb.append(" ");\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}`,
    cleanSamples: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", output: "7 4 1\n8 5 2\n9 6 3" },
      { input: "2\n1 2\n3 4", output: "3 1\n4 2" }
    ],
    extraTestCases: [
      { input: "1\n99", output: "99" },
      { input: "2\n5 6\n7 8", output: "7 5\n8 6" },
      { input: "3\n0 1 0\n0 1 0\n0 1 0", output: "0 0 0\n1 1 1\n0 0 0" }
    ],
    explanation: "A 90-degree clockwise rotation is achieved by first transposing the matrix (swapping m[i][j] with m[j][i]), and then reversing each row."
  },

  34: {
    cleanDesc: `Process a binary image represented by an N x N matrix in two steps:\n1. Flip horizontally: Reverse each row.\n2. Invert: Replace each 0 with 1 and each 1 with 0.\n\n### Input Format\nLine 1: Integer N\nNext N lines: N space-separated integers (0 or 1)\n\n### Output Format\nPrint the modified N x N matrix.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Flip horizontally and invert\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNextInt()) return;\n        int n = scanner.nextInt();\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n / 2; j++) {\n                int temp = matrix[i][j];\n                matrix[i][j] = matrix[i][n - 1 - j];\n                matrix[i][n - 1 - j] = temp;\n            }\n        }\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                matrix[i][j] = matrix[i][j] == 0 ? 1 : 0;\n            }\n        }\n        for (int i = 0; i < n; i++) {\n            StringBuilder sb = new StringBuilder();\n            for (int j = 0; j < n; j++) {\n                sb.append(matrix[i][j]);\n                if (j < n - 1) sb.append(" ");\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}`,
    cleanSamples: [
      { input: "3\n1 1 0\n1 0 1\n0 0 0", output: "1 0 0\n0 1 0\n1 1 1" },
      { input: "2\n1 0\n0 1", output: "1 0\n0 1" }
    ],
    extraTestCases: [
      { input: "1\n1", output: "0" },
      { input: "2\n0 0\n1 1", output: "1 1\n0 0" },
      { input: "3\n0 1 0\n1 1 1\n0 0 0", output: "1 0 1\n0 0 0\n1 1 1" }
    ],
    explanation: "Reverse each row using a two-pointer swap, then flip 0 to 1 and 1 to 0 across the entire matrix."
  },

  35: {
    cleanDesc: `In an N x N warehouse inventory grid, calculate and display the sum of each row, followed by the sum of each column.\n\n### Input Format\nLine 1: Integer N\nNext N lines: N space-separated integers\n\n### Output Format\nPrint:\nRow sums:\n<sum for each row>\nColumn sums:\n<sum for each column>`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Calculate row and column sums\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[][] m = new int[n][n];\n        int[] rowSums = new int[n];\n        int[] colSums = new int[n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                m[i][j] = sc.nextInt();\n                rowSums[i] += m[i][j];\n                colSums[j] += m[i][j];\n            }\n        }\n        System.out.println("Row sums:");\n        for (int i = 0; i < n; i++) {\n            System.out.println(rowSums[i]);\n        }\n        System.out.println("Column sums:");\n        for (int j = 0; j < n; j++) {\n            System.out.println(colSums[j]);\n        }\n    }\n}`,
    cleanSamples: [
      { input: "3\n2 3 4\n5 6 7\n8 9 10", output: "Row sums:\n9\n18\n27\nColumn sums:\n15\n18\n21" },
      { input: "2\n1 2\n3 4", output: "Row sums:\n3\n7\nColumn sums:\n4\n6" }
    ],
    extraTestCases: [
      { input: "1\n5", output: "Row sums:\n5\nColumn sums:\n5" },
      { input: "2\n0 0\n0 0", output: "Row sums:\n0\n0\nColumn sums:\n0\n0" },
      { input: "3\n1 1 1\n2 2 2\n3 3 3", output: "Row sums:\n3\n6\n9\nColumn sums:\n6\n6\n6" }
    ],
    explanation: "Maintain two arrays rowSums and colSums. While reading m[i][j], accumulate into rowSums[i] and colSums[j], then print under the specified headers."
  },

  36: {
    cleanDesc: `Products are organized on vertical shelves arranged in an N x N grid. Find the maximum quantity on each vertical shelf (column).\n\n### Input Format\nLine 1: Integer N\nNext N lines: N space-separated integers\n\n### Output Format\nPrint N lines, each containing the maximum value in that column (from column 0 to column N-1).`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Find max in each column\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[][] m = new int[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                m[i][j] = sc.nextInt();\n            }\n        }\n        for (int j = 0; j < n; j++) {\n            int max = Integer.MIN_VALUE;\n            for (int i = 0; i < n; i++) {\n                if (m[i][j] > max) max = m[i][j];\n            }\n            System.out.println(max);\n        }\n    }\n}`,
    cleanSamples: [
      { input: "3\n5 1 9\n2 8 6\n7 4 3", output: "7\n8\n9" },
      { input: "2\n10 15\n20 5", output: "20\n15" }
    ],
    extraTestCases: [
      { input: "1\n100", output: "100" },
      { input: "2\n1 5\n2 3", output: "2\n5" },
      { input: "3\n10 20 30\n5 25 15\n8 12 35", output: "10\n25\n35" }
    ],
    explanation: "Iterate outer loop by column j from 0 to N-1, and inner loop by row i from 0 to N-1 to find and print the maximum value in column j."
  }
};
