// Part 1: Q1 to Q36 (Decision Making, Looping, Arrays 1D, Arrays 2D)
module.exports = {
  1: {
    cleanDesc: `You are organizing an outdoor event and need to decide whether it's safe for participants to go outside based on the current temperature. Temperatures below zero degrees Celsius are considered too cold and unsafe, while temperatures above zero are suitable for outdoor activities. Write a program to check if the given temperature is positive or negative.\n\n### Input Format\nA single integer input representing the current temperature in degrees Celsius.\n\n### Constraints\nThe temperature can be any integer (positive, negative, or zero).\n\n### Output Format\nIf the temperature is positive (> 0), print "Safe for outdoor activities."\nIf the temperature is negative or zero (<= 0), print "Too cold for outdoor activities."`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int temperature = sc.nextInt();\n        // Write logic here\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int temperature = sc.nextInt();\n        if (temperature > 0) {\n            System.out.print("Safe for outdoor activities");\n        } else {\n            System.out.print("Too cold for outdoor activities");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "15", output: "Safe for outdoor activities" },
      { input: "-5", output: "Too cold for outdoor activities" }
    ],
    extraTestCases: [
      { input: "0", output: "Too cold for outdoor activities" },
      { input: "35", output: "Safe for outdoor activities" },
      { input: "-20", output: "Too cold for outdoor activities" }
    ],
    explanation: "Read the integer temperature using Scanner. Check if it is strictly greater than 0: if so, print 'Safe for outdoor activities'; otherwise, print 'Too cold for outdoor activities'."
  },

  2: {
    cleanDesc: `In a city, special events are scheduled every leap year to celebrate community milestones. Event organizers need a program that can help them identify if a given year is a leap year so they can plan accordingly.\n\n### Input Format\nA single integer representing the year.\n\n### Constraints\n1 <= year <= 9999\n\n### Output Format\nPrint "Schedule Event" if the year is a leap year; otherwise, print "No Event This Year".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int year = sc.nextInt();\n        // Check leap year\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int year = sc.nextInt();\n        if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {\n            System.out.println("Schedule Event");\n        } else {\n            System.out.println("No Event This Year");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "2024", output: "Schedule Event" },
      { input: "2023", output: "No Event This Year" }
    ],
    extraTestCases: [
      { input: "2000", output: "Schedule Event" },
      { input: "1900", output: "No Event This Year" },
      { input: "2028", output: "Schedule Event" }
    ],
    explanation: "A year is a leap year if it is divisible by 4 and not divisible by 100, or if it is divisible by 400. Based on this condition, print 'Schedule Event' or 'No Event This Year'."
  },

  3: {
    cleanDesc: `In Narnia, Jeni is helping young children learn the English alphabet. Write a program that checks whether an entered character is a Vowel, a Consonant, or not an alphabet character.\n\n### Input Format\nA single character.\n\n### Output Format\nPrint "Vowel", "Consonant", or "Not an alphabet".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char ch = sc.next().charAt(0);\n        // Check character type\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char ch = sc.next().charAt(0);\n        if (Character.isLetter(ch)) {\n            char lower = Character.toLowerCase(ch);\n            if (lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u') {\n                System.out.println("Vowel");\n            } else {\n                System.out.println("Consonant");\n            }\n        } else {\n            System.out.println("Not an alphabet");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "e", output: "Vowel" },
      { input: "Z", output: "Consonant" }
    ],
    extraTestCases: [
      { input: "a", output: "Vowel" },
      { input: "9", output: "Not an alphabet" },
      { input: "b", output: "Consonant" }
    ],
    explanation: "First verify whether the character is a letter using Character.isLetter. If so, convert to lowercase and check against a, e, i, o, u to classify as Vowel or Consonant."
  },

  4: {
    cleanDesc: `Two players A and B are playing Rock, Paper, Scissors. Player A chooses a move represented by a string value M (rock, paper, or scissors). Write a program to determine the winning move for Player B to beat Player A.\n\n### Input Format\nA string representing player A's move (rock, paper, or scissors).\n\n### Output Format\nPrint the winning move for Player B (Rock beats Scissors, Paper beats Rock, Scissors beats Paper).`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String move = sc.next().toLowerCase();\n        // Determine winning counter-move\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String move = sc.next().toLowerCase();\n        if (move.equals("rock")) {\n            System.out.println("Paper");\n        } else if (move.equals("paper")) {\n            System.out.println("Scissors");\n        } else if (move.equals("scissors")) {\n            System.out.println("Rock");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "rock", output: "Paper" }
    ],
    extraTestCases: [
      { input: "paper", output: "Scissors" },
      { input: "scissors", output: "Rock" },
      { input: "ROCK", output: "Paper" }
    ],
    explanation: "Check Player A's move in lowercase. To beat rock, play Paper; to beat paper, play Scissors; to beat scissors, play Rock."
  },

  5: {
    cleanDesc: `Joey Tribbiani spots a sandwich offer: free sandwiches for life to anyone who can identify a 'Trendy Number'. A trendy number is defined as a 3-digit number whose middle digit is divisible by 3.\n\n### Input Format\nA single integer N.\n\n### Constraints\n100 <= N <= 999\n\n### Output Format\nPrint "Trendy Number" if the number has 3 digits and its middle digit is divisible by 3. Otherwise, print "Not a Trendy Number".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Check if trendy number\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        if (n >= 100 && n <= 999) {\n            int middle = (n / 10) % 10;\n            if (middle % 3 == 0) {\n                System.out.println("Trendy Number");\n            } else {\n                System.out.println("Not a Trendy Number");\n            }\n        } else {\n            System.out.println("Not a Trendy Number");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "791", output: "Trendy Number" },
      { input: "275", output: "Not a Trendy Number" }
    ],
    extraTestCases: [
      { input: "369", output: "Trendy Number" },
      { input: "123", output: "Not a Trendy Number" },
      { input: "45", output: "Not a Trendy Number" }
    ],
    explanation: "Verify that the integer has exactly 3 digits (100 to 999). Extract the middle digit via (n / 10) % 10 and verify if it is divisible by 3."
  },

  6: {
    cleanDesc: `A travel agency charges R1 rupees per hour for the first N hours of travel, and R2 rupees per hour for any additional time after the first N hours. Given the travel time X in minutes, compute the total rental cost (rounding up partial hours).\n\n### Input Format\nLine 1: R1 (rate for first N hours)\nLine 2: N (threshold hours)\nLine 3: R2 (rate for extra hours)\nLine 4: X (total travel time in minutes)\n\n### Output Format\nPrint the total cost in rupees.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int R1 = sc.nextInt();\n        int N = sc.nextInt();\n        int R2 = sc.nextInt();\n        int X = sc.nextInt();\n        // Calculate total cost\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int R1 = sc.nextInt();\n        int N = sc.nextInt();\n        int R2 = sc.nextInt();\n        int X = sc.nextInt();\n        int totalHours = (int) Math.ceil((double) X / 60);\n        int totalCost;\n        if (totalHours <= N) {\n            totalCost = totalHours * R1;\n        } else {\n            totalCost = (N * R1) + ((totalHours - N) * R2);\n        }\n        System.out.println(totalCost);\n    }\n}`,
    cleanSamples: [
      { input: "20\n4\n40\n300", output: "120" },
      { input: "30\n5\n35\n500", output: "290" }
    ],
    extraTestCases: [
      { input: "25\n3\n50\n120", output: "50" },
      { input: "10\n2\n20\n180", output: "40" },
      { input: "15\n1\n30\n60", output: "15" }
    ],
    explanation: "Convert minutes X into hours by ceiling (X / 60.0). If hours <= N, cost is totalHours * R1. Otherwise, cost is N * R1 + (totalHours - N) * R2."
  },

  7: {
    cleanDesc: `A city planning committee considers three skyscraper designs with heights h1, h2, and h3. Find and print the height of the tallest skyscraper.\n\n### Input Format\nThree space-separated integers representing heights.\n\n### Output Format\nPrint the maximum height.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int h1 = sc.nextInt();\n        int h2 = sc.nextInt();\n        int h3 = sc.nextInt();\n        // Print maximum\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int h1 = sc.nextInt();\n        int h2 = sc.nextInt();\n        int h3 = sc.nextInt();\n        int max = Math.max(h1, Math.max(h2, h3));\n        System.out.println(max);\n    }\n}`,
    cleanSamples: [
      { input: "250 300 275", output: "300" },
      { input: "450 450 400", output: "450" }
    ],
    extraTestCases: [
      { input: "100 200 500", output: "500" },
      { input: "800 300 100", output: "800" },
      { input: "150 150 150", output: "150" }
    ],
    explanation: "Use Math.max to compare the three skyscraper heights and output the greatest value."
  },

  8: {
    cleanDesc: `Given the scores of three candidates in an academic competition, select and print the second best score (the median of the three).\n\n### Input Format\nThree space-separated integers representing scores.\n\n### Output Format\nPrint the second highest score.`,
    starterCode: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        int c = sc.nextInt();\n        // Find second best score\n    }\n}`,
    solutionCode: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int[] scores = new int[3];\n        scores[0] = sc.nextInt();\n        scores[1] = sc.nextInt();\n        scores[2] = sc.nextInt();\n        Arrays.sort(scores);\n        System.out.println(scores[1]);\n    }\n}`,
    cleanSamples: [
      { input: "85 92 78", output: "85" },
      { input: "67 67 89", output: "67" }
    ],
    extraTestCases: [
      { input: "10 20 30", output: "20" },
      { input: "99 100 95", output: "99" },
      { input: "50 50 50", output: "50" }
    ],
    explanation: "Store the three scores into an array and sort it in ascending order. The element at index 1 is the second highest score."
  },

  9: {
    cleanDesc: `Jammy and Lily invest Rs. X in a shop and earn Rs. Y at the end of the day. Calculate the profit or loss percentage. If investment or earnings is negative, output "Invalid Input". If earnings equal investment, print "No Profit, No Loss".\n\n### Input Format\nLine 1: Investment X\nLine 2: Earnings Y\n\n### Output Format\nPrint "Profit - P%", "Loss - L%", "No Profit, No Loss", or "Invalid Input".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int investment = sc.nextInt();\n        int earnings = sc.nextInt();\n        // Calculate profit or loss percentage\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int investment = sc.nextInt();\n        int earnings = sc.nextInt();\n        if (investment < 0 || earnings < 0) {\n            System.out.println("Invalid Input");\n        } else if (earnings > investment) {\n            int profit = earnings - investment;\n            int percentage = (profit * 100) / investment;\n            System.out.println("Profit - " + percentage + "%");\n        } else if (investment > earnings) {\n            int loss = investment - earnings;\n            int percentage = (loss * 100) / investment;\n            System.out.println("Loss - " + percentage + "%");\n        } else {\n            System.out.println("No Profit, No Loss");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "1200\n1500", output: "Profit - 25%" },
      { input: "1500\n1200", output: "Loss - 20%" },
      { input: "-1500\n-1200", output: "Invalid Input" },
      { input: "1000\n1000", output: "No Profit, No Loss" }
    ],
    extraTestCases: [
      { input: "500\n1000", output: "Profit - 100%" },
      { input: "1000\n500", output: "Loss - 50%" }
    ],
    explanation: "Check for negative values first. If earnings exceed investment, calculate (profit * 100) / investment and output 'Profit - P%'. If investment is higher, output 'Loss - L%'. Otherwise, output 'No Profit, No Loss'."
  },

  10: {
    cleanDesc: `A movie theater offers different ticket prices based on customer age and show timing:\n- Matinee Show (13.30): Special discounted rate of $2.00 for everyone.\n- Other Shows: Adults (age > 13) pay $5.00, children (age <= 13) pay $2.00.\n\n### Input Format\nLine 1: Customer's age (integer)\nLine 2: Show time (double, e.g. 13.30)\n\n### Output Format\nPrint ticket price formatted as "$2.00" or "$5.00".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int age = sc.nextInt();\n        double time = sc.nextDouble();\n        // Determine price\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int age = sc.nextInt();\n        double time = sc.nextDouble();\n        if (time == 13.30) {\n            System.out.println("$2.00");\n        } else if (age > 13) {\n            System.out.println("$5.00");\n        } else {\n            System.out.println("$2.00");\n        }\n    }\n}`,
    cleanSamples: [
      { input: "10\n13.30", output: "$2.00" },
      { input: "19\n13.30", output: "$2.00" }
    ],
    extraTestCases: [
      { input: "25\n18.00", output: "$5.00" },
      { input: "8\n10.15", output: "$2.00" },
      { input: "13\n22.00", output: "$2.00" }
    ],
    explanation: "Check the show time first: if it is 13.30 (matinee), price is $2.00. Otherwise, if age > 13, price is $5.00; for age 13 or younger, price is $2.00."
  }
};
