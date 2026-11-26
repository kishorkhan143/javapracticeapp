// Part 13: Q107 to Q114 (Exception Handling)
module.exports = {
  107: {
    cleanDesc: `ShopEasy safe invoice calculator: calculates price per item (total price / quantity). If quantity is zero, catch/handle error and re-prompt for a valid quantity.\n\n### Input Format\nTotal price (double)\nQuantity (int, may be 0)\nSubsequent valid quantity if 0 was entered\n\n### Output Format\nDisplay price per item formatted to 2 decimal places.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Safe invoice calculator with exception handling\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the total price of the items:");\n        if (!scanner.hasNextDouble()) return;\n        double totalPrice = scanner.nextDouble();\n        int items = 0;\n        while (true) {\n            System.out.println("Enter the number of items:");\n            items = scanner.nextInt();\n            if (items == 0) {\n                System.out.println("Error: Number of items cannot be zero. Please enter a valid quantity.");\n            } else {\n                break;\n            }\n        }\n        double pricePerItem = totalPrice / items;\n        System.out.printf("Price per item: %.2f%n", pricePerItem);\n    }\n}`,
    cleanSamples: [
      {
        input: "100\n0\n4",
        output: "Enter the total price of the items:\nEnter the number of items:\nError: Number of items cannot be zero. Please enter a valid quantity.\nEnter the number of items:\nPrice per item: 25.00"
      },
      {
        input: "250.50\n5",
        output: "Enter the total price of the items:\nEnter the number of items:\nPrice per item: 50.10"
      }
    ],
    extraTestCases: [
      {
        input: "50\n2",
        output: "Enter the total price of the items:\nEnter the number of items:\nPrice per item: 25.00"
      },
      {
        input: "300\n0\n0\n3",
        output: "Enter the total price of the items:\nEnter the number of items:\nError: Number of items cannot be zero. Please enter a valid quantity.\nEnter the number of items:\nError: Number of items cannot be zero. Please enter a valid quantity.\nEnter the number of items:\nPrice per item: 100.00"
      }
    ],
    explanation: "Catches/validates zero items to prevent division by zero and prompts again until a valid quantity is provided."
  },

  108: {
    cleanDesc: `Manage customer product feedback for N products. Display feedback for each product index.\n\n### Input Format\nLine 1: N (number of products)\nNext N lines: Feedback text for each product\n\n### Output Format\nDisplay recorded feedback for each product.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Customer feedback manager\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the number of products:");\n        if (!scanner.hasNextInt()) return;\n        int n = scanner.nextInt();\n        scanner.nextLine();\n        String[] feedbacks = new String[n];\n        for (int i = 0; i < n; i++) {\n            System.out.println("Enter feedback for product " + (i + 1) + ":");\n            feedbacks[i] = scanner.nextLine();\n        }\n        for (int i = 0; i < n; i++) {\n            System.out.println("Feedback for product " + (i + 1) + ": " + feedbacks[i]);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "4\nExcellent quality!\n(blank)\nFast delivery\n(blank)",
        output: "Enter the number of products:\nEnter feedback for product 1:\nEnter feedback for product 2:\nEnter feedback for product 3:\nEnter feedback for product 4:\nFeedback for product 1: Excellent quality!\nFeedback for product 2: (blank)\nFeedback for product 3: Fast delivery\nFeedback for product 4: (blank)"
      },
      {
        input: "2\n(blank)\nNot satisfied",
        output: "Enter the number of products:\nEnter feedback for product 1:\nEnter feedback for product 2:\nFeedback for product 1: (blank)\nFeedback for product 2: Not satisfied"
      }
    ],
    extraTestCases: [
      {
        input: "1\nGreat service!",
        output: "Enter the number of products:\nEnter feedback for product 1:\nFeedback for product 1: Great service!"
      }
    ],
    explanation: "Safely reads and processes customer feedback strings, handling blank entries."
  },

  109: {
    cleanDesc: `Budget planner for monthly expenses. Takes monthly income and expenses, handles invalid numeric entries with NumberFormatException, and displays remaining balance.\n\n### Input Format\nMonthly income, monthly expenses.\n\n### Output Format\nDisplay Remaining balance: Rs.X.XX.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Monthly budget planner\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter your estimated monthly income:");\n        if (!scanner.hasNextLine()) return;\n        String incStr = scanner.nextLine();\n        double income = Double.parseDouble(incStr);\n        double expenses = 0;\n        while (true) {\n            System.out.println("Enter your expected monthly expenses:");\n            String expStr = scanner.nextLine();\n            try {\n                expenses = Double.parseDouble(expStr);\n                break;\n            } catch (NumberFormatException e) {\n                System.out.println("Error: Please enter a valid numeric value.");\n            }\n        }\n        double rem = income - expenses;\n        System.out.printf("Remaining balance: Rs.%.2f%n", rem);\n    }\n}`,
    cleanSamples: [
      {
        input: "6000\n3000",
        output: "Enter your estimated monthly income:\nEnter your expected monthly expenses:\nRemaining balance: Rs.3000.00"
      },
      {
        input: "4500\nthree thousand\n2000",
        output: "Enter your estimated monthly income:\nEnter your expected monthly expenses:\nError: Please enter a valid numeric value.\nEnter your expected monthly expenses:\nRemaining balance: Rs.2500.00"
      }
    ],
    extraTestCases: [
      {
        input: "10000\n4500",
        output: "Enter your estimated monthly income:\nEnter your expected monthly expenses:\nRemaining balance: Rs.5500.00"
      }
    ],
    explanation: "Uses try-catch block for NumberFormatException to catch non-numeric user inputs."
  },

  110: {
    cleanDesc: `Student Grades Lookup System: Lookup grade by subject index from an array. Handles ArrayIndexOutOfBoundsException and re-prompts for a valid index.\n\n### Input Format\nNumber of subjects N, N grades, subject index to query.\n\n### Output Format\nDisplay Grade for subject index or error message.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Student grades lookup\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the number of subjects:");\n        if (!scanner.hasNextInt()) return;\n        int n = scanner.nextInt();\n        System.out.println("Enter grades for each subject:");\n        int[] grades = new int[n];\n        for (int i = 0; i < n; i++) {\n            grades[i] = scanner.nextInt();\n        }\n        while (true) {\n            System.out.println("Enter the subject index to check grade:");\n            int idx = scanner.nextInt();\n            try {\n                if (idx < 0 || idx >= n) {\n                    throw new ArrayIndexOutOfBoundsException();\n                }\n                System.out.println("Grade for subject " + idx + ": " + grades[idx]);\n                break;\n            } catch (ArrayIndexOutOfBoundsException e) {\n                System.out.println("Error: Invalid subject index. Please enter a number between 0 and " + (n - 1) + ".");\n            }\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "4\n75 84 92 68\n1",
        output: "Enter the number of subjects:\nEnter grades for each subject:\nEnter the subject index to check grade:\nGrade for subject 1: 84"
      },
      {
        input: "6\n80 95 70 88 76 91\n6\n5",
        output: "Enter the number of subjects:\nEnter grades for each subject:\nEnter the subject index to check grade:\nError: Invalid subject index. Please enter a number between 0 and 5.\nEnter the subject index to check grade:\nGrade for subject 5: 91"
      }
    ],
    extraTestCases: [
      {
        input: "3\n90 85 95\n0",
        output: "Enter the number of subjects:\nEnter grades for each subject:\nEnter the subject index to check grade:\nGrade for subject 0: 90"
      }
    ],
    explanation: "Handles ArrayIndexOutOfBoundsException when index < 0 or index >= n, re-prompting the user."
  },

  111: {
    cleanDesc: `Enforce minimum balance requirement of Rs.1000 in bank accounts. If withdrawal leaves balance below 1000, throw custom InsufficientBalanceException.\n\n### Input Format\nLine 1: Account balance\nLine 2: Withdrawal amount\n\n### Output Format\nDisplay transaction success or exception error message.`,
    starterCode: `import java.util.Scanner;\n\nclass InsufficientBalanceException extends Exception {\n    public InsufficientBalanceException(String message) {\n        super(message);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Bank withdrawal validation\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass InsufficientBalanceException extends Exception {\n    public InsufficientBalanceException(String message) {\n        super(message);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.println("Enter your account balance:");\n        if (!sc.hasNextDouble()) return;\n        double balance = sc.nextDouble();\n        System.out.println("Enter amount to withdraw:");\n        double withdraw = sc.nextDouble();\n        try {\n            if (balance - withdraw < 1000) {\n                throw new InsufficientBalanceException("Error: Withdrawal denied. Minimum balance of Rs.1000 must be maintained.");\n            }\n            double remainingBalance = balance - withdraw;\n            System.out.printf("Transaction successful. Remaining balance: Rs.%.2f%n", remainingBalance);\n        } catch (InsufficientBalanceException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "2500\n1600",
        output: "Enter your account balance:\nEnter amount to withdraw:\nError: Withdrawal denied. Minimum balance of Rs.1000 must be maintained."
      },
      {
        input: "4500\n3000",
        output: "Enter your account balance:\nEnter amount to withdraw:\nTransaction successful. Remaining balance: Rs.1500.00"
      }
    ],
    extraTestCases: [
      {
        input: "1000\n100",
        output: "Enter your account balance:\nEnter amount to withdraw:\nError: Withdrawal denied. Minimum balance of Rs.1000 must be maintained."
      },
      {
        input: "5000\n1000",
        output: "Enter your account balance:\nEnter amount to withdraw:\nTransaction successful. Remaining balance: Rs.4000.00"
      }
    ],
    explanation: "Throws custom InsufficientBalanceException when remaining balance drops below the required Rs.1000 minimum."
  },

  112: {
    cleanDesc: `Quiz scoring system: Score must be between 0 and 100. If invalid, throw InvalidScoreException and re-prompt. Closes resources in finally block.\n\n### Input Format\nQuiz score integer(s).\n\n### Output Format\nDisplay recorded score confirmation and "Resources have been closed.".`,
    starterCode: `import java.util.Scanner;\n\nclass InvalidScoreException extends Exception {\n    public InvalidScoreException(String message) {\n        super(message);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Quiz score validation\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass InvalidScoreException extends Exception {\n    public InvalidScoreException(String message) {\n        super(message);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        try {\n            while (sc.hasNextLine()) {\n                System.out.println("Enter your quiz score:");\n                int score = Integer.parseInt(sc.nextLine().trim());\n                try {\n                    if (score < 0 || score > 100) {\n                        throw new InvalidScoreException("Error: Score must be between 0 and 100. Please enter a valid score.");\n                    }\n                    System.out.println("Your score of " + score + " has been recorded.");\n                    break;\n                } catch (InvalidScoreException e) {\n                    System.out.println(e.getMessage());\n                }\n            }\n        } finally {\n            System.out.println("Resources have been closed.");\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "105\n85",
        output: "Enter your quiz score:\nError: Score must be between 0 and 100. Please enter a valid score.\nEnter your quiz score:\nYour score of 85 has been recorded.\nResources have been closed."
      },
      {
        input: "50",
        output: "Enter your quiz score:\nYour score of 50 has been recorded.\nResources have been closed."
      }
    ],
    extraTestCases: [
      {
        input: "-5\n100",
        output: "Enter your quiz score:\nError: Score must be between 0 and 100. Please enter a valid score.\nEnter your quiz score:\nYour score of 100 has been recorded.\nResources have been closed."
      }
    ],
    explanation: "Validates score range 0..100 with a custom exception and ensures cleanup in the finally block."
  },

  113: {
    cleanDesc: `String Splitter with Exception Handling: Splits string by '/' and prints parts. If string length <= 2, throws NullPointerException. Always executes finally block.\n\n### Input Format\nA single string.\n\n### Output Format\nDisplay split tokens with index and finally block message.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // String splitter with try-catch-finally\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    static void splitString(String str) {\n        String[] parts = str.split("/");\n        for (int i = 0; i < parts.length; i++) {\n            System.out.println("Splitted string at index " + i + " is: " + parts[i]);\n        }\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("Enter a string: ");\n        if (!sc.hasNextLine()) return;\n        String str = sc.nextLine();\n        try {\n            if (str.length() <= 2) {\n                throw new NullPointerException("String length is too short to split.");\n            }\n            splitString(str);\n        } catch (NullPointerException e) {\n            System.out.println("Exception: java.lang.NullPointerException: " + e.getMessage());\n        } finally {\n            System.out.println("Inside finally block");\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "Java/Programming/Language",
        output: "Enter a string: Splitted string at index 0 is: Java\nSplitted string at index 1 is: Programming\nSplitted string at index 2 is: Language\nInside finally block"
      },
      {
        input: "Hi",
        output: "Enter a string: Exception: java.lang.NullPointerException: String length is too short to split.\nInside finally block"
      }
    ],
    extraTestCases: [
      {
        input: "Apple/Banana",
        output: "Enter a string: Splitted string at index 0 is: Apple\nSplitted string at index 1 is: Banana\nInside finally block"
      }
    ],
    explanation: "Demonstrates try-catch-finally control flow when splitting strings on delimiter '/'."
  },

  114: {
    cleanDesc: `Age verification using custom AgeNotValidException: Must be at least 18 years old. Finally block prints "End of Age Verification Process.".\n\n### Input Format\nAn integer representing age.\n\n### Output Format\nDisplay verification status or exception message.`,
    starterCode: `import java.util.Scanner;\n\nclass AgeNotValidException extends Exception {\n    public AgeNotValidException(String message) {\n        super(message);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Age verification with custom exception\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass AgeNotValidException extends Exception {\n    public AgeNotValidException(String message) {\n        super(message);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.println("Enter your age:");\n        if (!sc.hasNextInt()) return;\n        int age = sc.nextInt();\n        try {\n            if (age < 18) {\n                throw new AgeNotValidException("Exception: Age is not valid. You must be at least 18 years old.");\n            }\n            System.out.println("Age verification successful. Welcome!");\n        } catch (AgeNotValidException e) {\n            System.out.println(e.getMessage());\n        } finally {\n            System.out.println("End of Age Verification Process.");\n            sc.close();\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "17",
        output: "Enter your age:\nException: Age is not valid. You must be at least 18 years old.\nEnd of Age Verification Process."
      },
      {
        input: "18",
        output: "Enter your age:\nAge verification successful. Welcome!\nEnd of Age Verification Process."
      }
    ],
    extraTestCases: [
      {
        input: "25",
        output: "Enter your age:\nAge verification successful. Welcome!\nEnd of Age Verification Process."
      },
      {
        input: "10",
        output: "Enter your age:\nException: Age is not valid. You must be at least 18 years old.\nEnd of Age Verification Process."
      }
    ],
    explanation: "Throws custom AgeNotValidException when age < 18, catching it to report error and executing the finally block."
  }
};
