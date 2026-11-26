// Part 5: Q37 to Q46 (Strings)
module.exports = {
  37: {
    cleanDesc: `Given a string S of length N and a character C, count and output the number of occurrences of character C in S.\n\n### Input Format\nLine 1: String S\nLine 2: Integer N (length of S)\nLine 3: Character C\n\n### Output Format\nPrint the total count of occurrences of C.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        int n = sc.nextInt();\n        char c = sc.next().charAt(0);\n        // Count occurrences of c in s\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        int n = sc.nextInt();\n        char c = sc.next().charAt(0);\n        int count = 0;\n        for (int i = 0; i < s.length(); i++) {\n            if (s.charAt(i) == c) count++;\n        }\n        System.out.println(count);\n    }\n}`,
    cleanSamples: [
      { input: "helloworld\n10\nl", output: "3" },
      { input: "mercermettl\n11\nt", output: "2" }
    ],
    extraTestCases: [
      { input: "java\n4\na", output: "2" },
      { input: "code\n4\nz", output: "0" },
      { input: "banana\n6\nn", output: "2" }
    ],
    explanation: "Iterate through each character of the string S and count how many times it matches target character C."
  },

  38: {
    cleanDesc: `Lewis likes lowercase letters more than uppercase letters. Given a string S of length N, extract all lowercase letters in their original order, followed by a space and their total count.\n\n### Input Format\nLine 1: String S\nLine 2: Integer N\n\n### Output Format\nPrint the concatenated lowercase letters followed by a space and the count.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.next();\n        int n = scanner.nextInt();\n        // Extract lowercase letters and count\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNext()) return;\n        String s = scanner.next();\n        int n = scanner.nextInt();\n        StringBuilder sb = new StringBuilder();\n        int count = 0;\n        for (int i = 0; i < s.length(); i++) {\n            char ch = s.charAt(i);\n            if (Character.isLowerCase(ch)) {\n                sb.append(ch);\n                count++;\n            }\n        }\n        System.out.println(sb.toString() + " " + count);\n    }\n}`,
    cleanSamples: [
      { input: "HelloWorld\n10", output: "elloorld 8" },
      { input: "JavaProgramming\n15", output: "avarogramming 13" }
    ],
    extraTestCases: [
      { input: "ABC\n3", output: " 0" },
      { input: "abc\n3", output: "abc 3" },
      { input: "AiStudio\n8", output: "itudio 6" }
    ],
    explanation: "Filter characters using Character.isLowerCase. Append valid lowercase characters to a StringBuilder and print along with the count."
  },

  39: {
    cleanDesc: `Given a string and a single character x, remove all occurrences of x from the string and print the result.\n\n### Input Format\nLine 1: The input string (may contain spaces)\nLine 2: The character x to remove\n\n### Output Format\nPrint the modified string with all occurrences of character x removed.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String str = sc.nextLine();\n        char x = sc.nextLine().charAt(0);\n        // Remove character x from str\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextLine()) return;\n        String str = sc.nextLine();\n        if (!sc.hasNextLine()) return;\n        String targetLine = sc.nextLine();\n        if (targetLine.isEmpty()) return;\n        char target = targetLine.charAt(0);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < str.length(); i++) {\n            if (str.charAt(i) != target) {\n                sb.append(str.charAt(i));\n            }\n        }\n        System.out.println(sb.toString());\n    }\n}`,
    cleanSamples: [
      { input: "welcome to mettl\nl", output: "wecome to mett" },
      { input: "Lord out of Rings\no", output: "Lrd ut f Rings" }
    ],
    extraTestCases: [
      { input: "banana\na", output: "bnn" },
      { input: "hello world\nz", output: "hello world" },
      { input: "aaaa\na", output: "" }
    ],
    explanation: "Read the full string using nextLine, then read target character. Construct a new string excluding the target character."
  },

  40: {
    cleanDesc: `Given a sentence consisting of words separated by spaces, find the length of the longest word in the sentence.\n\n### Input Format\nA single line containing a sentence with words separated by single spaces.\n\n### Output Format\nPrint the integer length of the longest word.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String sentence = sc.nextLine();\n        // Find length of longest word\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextLine()) return;\n        String line = sc.nextLine();\n        String[] words = line.split("\\\\s+");\n        int maxLen = 0;\n        for (String w : words) {\n            if (w.length() > maxLen) maxLen = w.length();\n        }\n        System.out.println(maxLen);\n    }\n}`,
    cleanSamples: [
      { input: "Knowledge is the greatest gift", output: "9" },
      { input: "Length of the longest word", output: "7" }
    ],
    extraTestCases: [
      { input: "I love Java", output: "4" },
      { input: "Supercalifragilisticexpialidocious", output: "34" },
      { input: "a bb ccc", output: "3" }
    ],
    explanation: "Split the sentence into an array of words using whitespace as delimiter. Loop through all words and find the maximum length."
  },

  41: {
    cleanDesc: `Seats are labeled from A to Z (or a to z) for 26 positions (1 for A, 2 for B, ... 26 for Z). Given a string of seat letters, count how many seats are in the correct alphabetical position corresponding to their 1-based index.\n\n### Input Format\nA string representing seat labels.\n\n### Output Format\nPrint the count of seats matching their alphabetical position.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.next();\n        // Count matching seat positions\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNext()) return;\n        String s = scanner.next();\n        int count = 0;\n        for (int i = 0; i < s.length(); i++) {\n            char ch = s.charAt(i);\n            int expectedPos = i + 1;\n            int actualPos = -1;\n            if (ch >= 'a' && ch <= 'z') {\n                actualPos = ch - 'a' + 1;\n            } else if (ch >= 'A' && ch <= 'Z') {\n                actualPos = ch - 'A' + 1;\n            }\n            if (actualPos == expectedPos) {\n                count++;\n            }\n        }\n        System.out.println(count);\n    }\n}`,
    cleanSamples: [
      { input: "abcxyzgh", output: "5" },
      { input: "abcxyz", output: "3" }
    ],
    extraTestCases: [
      { input: "abcdefghijklmnopqrstuvwxyz", output: "26" },
      { input: "zyxwvutsrqponmlkjihgfedcba", output: "0" },
      { input: "azc", output: "2" }
    ],
    explanation: "For each character at 0-based index i, the expected 1-based position is i + 1. If Character.toLowerCase(ch) - 'a' + 1 equals expectedPos, increment count."
  },

  42: {
    cleanDesc: `Determine the highest frequency of any single letter in a given lowercase word.\n\n### Input Format\nA single word string.\n\n### Output Format\nPrint the maximum frequency of any character in the word.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.next();\n        // Find max character frequency\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNext()) return;\n        String s = scanner.next();\n        int[] freq = new int[26];\n        int maxFreq = 0;\n        for (int i = 0; i < s.length(); i++) {\n            char ch = s.charAt(i);\n            if (ch >= 'a' && ch <= 'z') {\n                freq[ch - 'a']++;\n                if (freq[ch - 'a'] > maxFreq) {\n                    maxFreq = freq[ch - 'a'];\n                }\n            }\n        }\n        System.out.println(maxFreq);\n    }\n}`,
    cleanSamples: [
      { input: "trumpet", output: "2" },
      { input: "reiterate", output: "3" }
    ],
    extraTestCases: [
      { input: "apple", output: "2" },
      { input: "mississippi", output: "4" },
      { input: "abcdef", output: "1" }
    ],
    explanation: "Maintain a frequency array for the 26 letters. Update counts while iterating through the word and track the maximum frequency found."
  },

  43: {
    cleanDesc: `Compress a server log string by removing consecutive duplicate characters, and then output the compressed string in reverse order.\n\n### Input Format\nA single string.\n\n### Output Format\nPrint the deduplicated string in reverse order.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.next();\n        // Compress and reverse\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNext()) return;\n        String s = scanner.next();\n        StringBuilder compressed = new StringBuilder();\n        if (s.length() > 0) {\n            compressed.append(s.charAt(0));\n            for (int i = 1; i < s.length(); i++) {\n                if (s.charAt(i) != s.charAt(i - 1)) {\n                    compressed.append(s.charAt(i));\n                }\n            }\n        }\n        compressed.reverse();\n        System.out.println(compressed.toString());\n    }\n}`,
    cleanSamples: [
      { input: "aaabbccddeffggg", output: "gfedcba" },
      { input: "xxxyyyzzzppqqqrrrss", output: "srqpzyx" }
    ],
    extraTestCases: [
      { input: "abc", output: "cba" },
      { input: "aaaa", output: "a" },
      { input: "aabbcc", output: "cba" }
    ],
    explanation: "Iterate through the string, appending only characters that differ from their preceding neighbor. Then reverse the resulting StringBuilder."
  },

  44: {
    cleanDesc: `In a teleprompter speech tool, reverse the order of words in a sentence while preserving each word's character order.\n\n### Input Format\nA single line containing words separated by spaces.\n\n### Output Format\nPrint the words in reverse order separated by spaces.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n        // Reverse word order\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextLine()) return;\n        String line = sc.nextLine();\n        String[] words = line.trim().split("\\\\s+");\n        StringBuilder sb = new StringBuilder();\n        for (int i = words.length - 1; i >= 0; i--) {\n            sb.append(words[i]);\n            if (i > 0) sb.append(" ");\n        }\n        System.out.println(sb.toString());\n    }\n}`,
    cleanSamples: [
      { input: "Hello world", output: "world Hello" },
      { input: "Coding is awesome", output: "awesome is Coding" }
    ],
    extraTestCases: [
      { input: "Java", output: "Java" },
      { input: "One two three four", output: "four three two One" },
      { input: "Practice makes perfect", output: "perfect makes Practice" }
    ],
    explanation: "Split the sentence into words using regex whitespace delimiter, then iterate from the last word to the first word and join them with spaces."
  },

  45: {
    cleanDesc: `Evaluate sentence readability by computing its difficulty quotient based on words:\n- A word is 'hard' if: consonants > vowels OR it contains 3 or more consecutive consonants.\n- Otherwise, it is 'easy'.\n- Formula: Difficulty quotient = (5 * hard) - (2 * easy).\n\n### Input Format\nA single string containing words separated by spaces.\n\n### Output Format\nPrint the difficulty quotient integer.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n        // Compute difficulty quotient\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static boolean isVowel(char ch) {\n        ch = Character.toLowerCase(ch);\n        return ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u';\n    }\n\n    public static boolean isHardWord(String word) {\n        int vowels = 0;\n        int consonants = 0;\n        int consecutiveConsonants = 0;\n        int maxConsecutive = 0;\n        for (int i = 0; i < word.length(); i++) {\n            char ch = word.charAt(i);\n            if (Character.isLetter(ch)) {\n                if (isVowel(ch)) {\n                    vowels++;\n                    consecutiveConsonants = 0;\n                } else {\n                    consonants++;\n                    consecutiveConsonants++;\n                    if (consecutiveConsonants > maxConsecutive) {\n                        maxConsecutive = consecutiveConsonants;\n                    }\n                }\n            }\n        }\n        return (consonants > vowels || maxConsecutive >= 3);\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNextLine()) return;\n        String line = scanner.nextLine().trim();\n        if (line.isEmpty()) {\n            System.out.println(0);\n            return;\n        }\n        String[] words = line.split("\\\\s+");\n        int hard = 0;\n        int easy = 0;\n        for (String w : words) {\n            if (isHardWord(w)) hard++;\n            else easy++;\n        }\n        int quotient = (5 * hard) - (2 * easy);\n        System.out.println(quotient);\n    }\n}`,
    cleanSamples: [
      { input: "qlewldoaa life ace by fantasy", output: "11" },
      { input: "openai is awesome", output: "-6" }
    ],
    extraTestCases: [
      { input: "a e i o u", output: "-10" },
      { input: "rhythm", output: "5" },
      { input: "hello world", output: "10" }
    ],
    explanation: "For each word, count vowels and consonants and track consecutive consonants. If consonants > vowels or consecutive consonants >= 3, classify as hard; else easy. Return 5*hard - 2*easy."
  },

  46: {
    cleanDesc: `Count the total number of alphanumeric characters (letters and digits) in a given document string. If the string is empty, output -1.\n\n### Input Format\nA single line representing the document content.\n\n### Output Format\nPrint the total count of alphanumeric characters, or -1 if empty.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        // Count alphanumeric characters\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNextLine()) {\n            System.out.println(-1);\n            return;\n        }\n        String str = scanner.nextLine();\n        if (str == null || str.isEmpty()) {\n            System.out.println(-1);\n            return;\n        }\n        int count = 0;\n        for (int i = 0; i < str.length(); i++) {\n            char ch = str.charAt(i);\n            if (Character.isLetterOrDigit(ch)) {\n                count++;\n            }\n        }\n        System.out.println(count);\n    }\n}`,
    cleanSamples: [
      { input: "Ram scored 91.62% in class 12 Board Exams.", output: "32" },
      { input: "Happy New Year 2016!!", output: "16" }
    ],
    extraTestCases: [
      { input: "Hello, World! 123", output: "13" },
      { input: "!!!???", output: "0" },
      { input: "Java 2026", output: "8" }
    ],
    explanation: "Scan through each character and check Character.isLetterOrDigit. Increment count for every match and print the total."
  }
};
