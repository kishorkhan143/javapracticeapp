// Part 2: Q11 to Q20 (Looping)
module.exports = {
  11: {
    cleanDesc: `Adam gives i^2 coins to charity on day i, from day 1 to day n. Return the total number of coins donated by Adam after n days.\n\n### Input Format\nA single integer n.\n\n### Output Format\nPrint the total sum of squares from 1 to n.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Calculate total coins\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long total = 0;\n        for (int i = 1; i <= n; i++) {\n            total += (long) i * i;\n        }\n        System.out.println(total);\n    }\n}`,
    cleanSamples: [
      { input: "2", output: "5" },
      { input: "5", output: "55" }
    ],
    extraTestCases: [
      { input: "1", output: "1" },
      { input: "3", output: "14" },
      { input: "10", output: "385" }
    ],
    explanation: "Iterate from day 1 to day n, adding i * i to a running total variable and outputting the result."
  },

  12: {
    cleanDesc: `An electric car's speed is derived from its battery percentage N as the sum of all divisors of N (including 1 and N).\n\n### Input Format\nA single integer N.\n\n### Output Format\nPrint the sum of all divisors of N.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Find sum of divisors\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int sum = 0;\n        for (int i = 1; i <= n; i++) {\n            if (n % i == 0) {\n                sum += i;\n            }\n        }\n        System.out.println(sum);\n    }\n}`,
    cleanSamples: [
      { input: "12", output: "28" },
      { input: "6", output: "12" }
    ],
    extraTestCases: [
      { input: "1", output: "1" },
      { input: "7", output: "8" },
      { input: "10", output: "18" }
    ],
    explanation: "Loop through numbers from 1 to N. Whenever N is evenly divisible by i (n % i == 0), add i to the sum."
  },

  13: {
    cleanDesc: `Find the next nearest leap year for a given year. If the given year is already a leap year, print the given year itself.\n\n### Input Format\nA single integer representing the year.\n\n### Output Format\nPrint the next leap year (or the current year if it is a leap year).`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int year = sc.nextInt();\n        // Find next leap year\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int year = sc.nextInt();\n        while (true) {\n            if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {\n                System.out.println(year);\n                break;\n            }\n            year++;\n        }\n    }\n}`,
    cleanSamples: [
      { input: "2021", output: "2024" },
      { input: "2008", output: "2008" }
    ],
    extraTestCases: [
      { input: "2024", output: "2024" },
      { input: "1896", output: "1896" },
      { input: "1897", output: "1904" }
    ],
    explanation: "Check if the current year satisfies the leap year condition ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)). If not, increment year in a while loop until a leap year is found."
  },

  14: {
    cleanDesc: `In a retail store, a product is considered 'Premium Product' if its product ID is a Prime Number; otherwise it is a 'Regular Product'.\n\n### Input Format\nA single integer representing product ID.\n\n### Output Format\nPrint "Premium Product" if prime, else "Regular Product".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Check if prime\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        boolean isPrime = n > 1;\n        for (int i = 2; i * i <= n; i++) {\n            if (n % i == 0) {\n                isPrime = false;\n                break;\n            }\n        }\n        if (isPrime) {\n            System.out.println("Premium Product");\n        } else {\n            System.out.println("Regular Product");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "17", output: "Premium Product" },
      { input: "20", output: "Regular Product" }
    ],
    extraTestCases: [
      { input: "2", output: "Premium Product" },
      { input: "1", output: "Regular Product" },
      { input: "97", output: "Premium Product" }
    ],
    explanation: "Numbers less than or equal to 1 are not prime. For n > 1, check divisors up to sqrt(n). If no divisor exists, it is a Premium Product."
  },

  15: {
    cleanDesc: `In a coding marathon with N participants, each solved a number of problems. Find the sum of marks obtained by the top K participants.\n\n### Input Format\nLine 1: N (total participants)\nLine 2: K (number of top scorers)\nLine 3: N space-separated integers representing scores\n\n### Output Format\nPrint the sum of the highest K scores.`,
    starterCode: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int k = sc.nextInt();\n        // Read scores and sum top k\n    }\n}`,
    solutionCode: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int k = sc.nextInt();\n        int[] scores = new int[n];\n        for (int i = 0; i < n; i++) {\n            scores[i] = sc.nextInt();\n        }\n        Arrays.sort(scores);\n        long sum = 0;\n        for (int i = n - 1; i >= n - k && i >= 0; i--) {\n            sum += scores[i];\n        }\n        System.out.println(sum);\n    }\n}`,
    cleanSamples: [
      { input: "4\n2\n4 1 2 5", output: "9" },
      { input: "4\n3\n4 3 6 1", output: "13" }
    ],
    extraTestCases: [
      { input: "3\n1\n10 50 30", output: "50" },
      { input: "5\n5\n1 2 3 4 5", output: "15" },
      { input: "2\n1\n100 200", output: "200" }
    ],
    explanation: "Read the N scores into an array, sort in ascending order, then sum the last K elements which represent the top scores."
  },

  16: {
    cleanDesc: `A renewable energy company wants to break a given amount of energy N into at least two positive integer parts such that their product is maximized.\n\n### Input Format\nA single integer N (>= 2).\n\n### Output Format\nPrint the maximum product achievable.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Maximize product\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        if (n == 2) {\n            System.out.println(1);\n            return;\n        }\n        if (n == 3) {\n            System.out.println(2);\n            return;\n        }\n        long product = 1;\n        while (n > 4) {\n            product *= 3;\n            n -= 3;\n        }\n        product *= n;\n        System.out.println(product);\n    }\n}`,
    cleanSamples: [
      { input: "4", output: "4" },
      { input: "6", output: "9" }
    ],
    extraTestCases: [
      { input: "2", output: "1" },
      { input: "5", output: "6" },
      { input: "8", output: "18" }
    ],
    explanation: "To maximize the product, break N into as many factors of 3 as possible, leaving factors of 2 or 4 when N <= 4."
  },

  17: {
    cleanDesc: `Given a number N and a 1-based digit position pos (counting from the left), print the digit at that position. If pos exceeds the number of digits, print -1.\n\n### Input Format\nLine 1: An integer or string representing number N\nLine 2: Position pos (1-indexed)\n\n### Output Format\nPrint the digit at the specified position, or -1 if out of bounds.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        int pos = sc.nextInt();\n        // Print digit at pos\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        int pos = sc.nextInt();\n        if (pos >= 1 && pos <= s.length()) {\n            System.out.println(s.charAt(pos - 1));\n        } else {\n            System.out.println("-1");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "956781\n3", output: "6" },
      { input: "12345\n6", output: "-1" }
    ],
    extraTestCases: [
      { input: "100\n1", output: "1" },
      { input: "54321\n5", output: "1" },
      { input: "888\n4", output: "-1" }
    ],
    explanation: "Read the number as a string. Check if 1 <= pos <= s.length(). If valid, print s.charAt(pos - 1); otherwise print -1."
  },

  18: {
    cleanDesc: `Count how many integers between two serial numbers n1 and n2 (both inclusive) have all unique (non-repeating) digits.\n\n### Input Format\nLine 1: Integer n1\nLine 2: Integer n2\n\n### Output Format\nPrint the count of numbers with all unique digits.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n1 = sc.nextInt();\n        int n2 = sc.nextInt();\n        // Count unique digit numbers\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n1 = sc.nextInt();\n        int n2 = sc.nextInt();\n        int count = 0;\n        for (int i = n1; i <= n2; i++) {\n            if (hasUniqueDigits(i)) {\n                count++;\n            }\n        }\n        System.out.println(count);\n    }\n\n    private static boolean hasUniqueDigits(int num) {\n        boolean[] visited = new boolean[10];\n        num = Math.abs(num);\n        if (num == 0) return true;\n        while (num > 0) {\n            int rem = num % 10;\n            if (visited[rem]) return false;\n            visited[rem] = true;\n            num /= 10;\n        }\n        return true;\n    }\n}`,
    cleanSamples: [
      { input: "10\n50", output: "37" },
      { input: "123\n130", output: "8" }
    ],
    extraTestCases: [
      { input: "1\n10", output: "10" },
      { input: "11\n11", output: "0" },
      { input: "20\n25", output: "5" }
    ],
    explanation: "Iterate from n1 to n2. For each number, extract digits and use a boolean array to check for repeated digits. Increment counter if all digits are unique."
  },

  19: {
    cleanDesc: `A warehouse item ID is a Strong Number if the sum of the factorials of its digits equals the number itself. If so, print "Rare Item"; otherwise print "Common Item".\n\n### Input Format\nA single integer N.\n\n### Output Format\nPrint "Rare Item" if N is a strong number; otherwise print "Common Item".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Check if strong number\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int temp = n;\n        int sum = 0;\n        while (temp > 0) {\n            int digit = temp % 10;\n            sum += fact(digit);\n            temp /= 10;\n        }\n        if (sum == n && n > 0) {\n            System.out.println("Rare Item");\n        } else {\n            System.out.println("Common Item");\n        }\n    }\n\n    private static int fact(int d) {\n        int f = 1;\n        for (int i = 2; i <= d; i++) f *= i;\n        return f;\n    }\n}`,
    cleanSamples: [
      { input: "145", output: "Rare Item" },
      { input: "123", output: "Common Item" }
    ],
    extraTestCases: [
      { input: "1", output: "Rare Item" },
      { input: "2", output: "Rare Item" },
      { input: "40585", output: "Rare Item" }
    ],
    explanation: "Compute the factorial of each digit of N and sum them up. If the total equals N, it is a Strong Number ('Rare Item')."
  },

  20: {
    cleanDesc: `A plant's growth stages follow the Fibonacci sequence. Given an integer N, generate and display the Fibonacci series from index 0 up to index N (a total of N + 1 numbers, starting with 0 and 1).\n\n### Input Format\nA single integer N.\n\n### Output Format\nPrint space-separated Fibonacci numbers from F(0) to F(N).`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Generate Fibonacci series\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long a = 0, b = 1;\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i <= n; i++) {\n            if (i == 0) {\n                sb.append(a);\n            } else if (i == 1) {\n                sb.append(" ").append(b);\n            } else {\n                long c = a + b;\n                sb.append(" ").append(c);\n                a = b;\n                b = c;\n            }\n        }\n        System.out.println(sb.toString());\n    }\n}`,
    cleanSamples: [
      { input: "6", output: "0 1 1 2 3 5 8" },
      { input: "9", output: "0 1 1 2 3 5 8 13 21 34" }
    ],
    extraTestCases: [
      { input: "0", output: "0" },
      { input: "1", output: "0 1" },
      { input: "3", output: "0 1 1 2" }
    ],
    explanation: "Generate the Fibonacci sequence starting with F(0) = 0 and F(1) = 1. Iteratively calculate subsequent terms up to F(N) and print space-separated."
  }
};
