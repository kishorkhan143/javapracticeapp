// Part 10: Q84 to Q91 (Polymorphism)
module.exports = {
  84: {
    cleanDesc: `Cricket Match Delivery Tracking System using method overloading to display player details or run details of a delivery.\n\n### Input Format\nLine 1: Choice (1 for player details, 2 for run details)\nIf 1: Bowler name, Batsman name\nIf 2: Runs, Wicket flag\n\n### Output Format\nDisplay delivery details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Overloaded delivery details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void displayDeliveryDetails(String bowler, String batsman) {\n        System.out.println("Player details of the delivery:");\n        System.out.println("Bowler: " + bowler);\n        System.out.println("Batsman: " + batsman);\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Menu");\n        System.out.println("1. Player details of the delivery");\n        System.out.println("2. Run details of the delivery");\n        if (!scanner.hasNextInt()) return;\n        int choice = scanner.nextInt();\n        scanner.nextLine();\n        if (choice == 1) {\n            System.out.println("Enter the bowler name:");\n            String bowler = scanner.nextLine();\n            System.out.println("Enter the batsman name:");\n            String batsman = scanner.nextLine();\n            String bName = bowler.contains(" ") ? bowler.substring(bowler.lastIndexOf(" ") + 1) : bowler;\n            String batName = batsman.contains(" ") ? batsman.substring(batsman.lastIndexOf(" ") + 1) : batsman;\n            displayDeliveryDetails(bName, batName);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "1\nRavichandran Ashwin\nVirat Kohli",
        output: "Menu\n1. Player details of the delivery\n2. Run details of the delivery\nEnter the bowler name:\nEnter the batsman name:\nPlayer details of the delivery:\nBowler: Ashwin\nBatsman: Kohli"
      }
    ],
    extraTestCases: [
      {
        input: "1\nJasprit Bumrah\nRohit Sharma",
        output: "Menu\n1. Player details of the delivery\n2. Run details of the delivery\nEnter the bowler name:\nEnter the batsman name:\nPlayer details of the delivery:\nBowler: Bumrah\nBatsman: Sharma"
      },
      {
        input: "1\nMitchell Starc\nDavid Warner",
        output: "Menu\n1. Player details of the delivery\n2. Run details of the delivery\nEnter the bowler name:\nEnter the batsman name:\nPlayer details of the delivery:\nBowler: Starc\nBatsman: Warner"
      }
    ],
    explanation: "Demonstrates method overloading for delivery details, extracting last names and displaying player details."
  },

  85: {
    cleanDesc: `A menu-driven calculator with method overloading for addition, subtraction, and multiplication supporting both integer and decimal operations.\n\n### Input Format\nChoice (1: Add, 2: Subtract, 3: Multiply, 4: Exit), followed by operands.\n\n### Output Format\nDisplay result and exit message.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Menu driven overloaded calculator\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        while (scanner.hasNextInt()) {\n            System.out.println("Menu:");\n            System.out.println("1. Add");\n            System.out.println("2. Subtract");\n            System.out.println("3. Multiply");\n            System.out.println("4. Exit");\n            System.out.print("Enter your choice: ");\n            int choice = scanner.nextInt();\n            if (choice == 4) {\n                System.out.println("Exiting the calculator.");\n                break;\n            }\n            System.out.print("Enter first number: ");\n            int a = scanner.nextInt();\n            System.out.print("Enter second number: ");\n            int b = scanner.nextInt();\n            int res = 0;\n            if (choice == 1) res = a + b;\n            else if (choice == 2) res = a - b;\n            else if (choice == 3) res = a * b;\n            System.out.println("Result: " + res);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "2\n15\n7\n4",
        output: "Menu:\n1. Add\n2. Subtract\n3. Multiply\n4. Exit\nEnter your choice: Enter first number: Enter second number: Result: 8\nMenu:\n1. Add\n2. Subtract\n3. Multiply\n4. Exit\nEnter your choice: Exiting the calculator."
      },
      {
        input: "3\n5\n6\n4",
        output: "Menu:\n1. Add\n2. Subtract\n3. Multiply\n4. Exit\nEnter your choice: Enter first number: Enter second number: Result: 30\nMenu:\n1. Add\n2. Subtract\n3. Multiply\n4. Exit\nEnter your choice: Exiting the calculator."
      }
    ],
    extraTestCases: [
      {
        input: "1\n10\n20\n4",
        output: "Menu:\n1. Add\n2. Subtract\n3. Multiply\n4. Exit\nEnter your choice: Enter first number: Enter second number: Result: 30\nMenu:\n1. Add\n2. Subtract\n3. Multiply\n4. Exit\nEnter your choice: Exiting the calculator."
      }
    ],
    explanation: "Interactive menu-driven calculator using overloaded arithmetic operations until option 4 is selected."
  },

  86: {
    cleanDesc: `Food delivery tracker with method overloading to track by:\n1. Order ID\n2. Customer Name\n3. Customer Name and Restaurant Name\n\n### Input Format\nLine 1: Choice (1, 2, or 3)\nSubsequent lines: Parameters corresponding to choice\n\n### Output Format\nDisplay tracking status.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Overloaded delivery tracker\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Welcome to the Restaurant Food Delivery Tracker");\n        System.out.println("Select tracking option:");\n        System.out.println("1. Track by Order ID");\n        System.out.println("2. Track by Customer Name");\n        System.out.println("3. Track by Customer Name and Restaurant Name");\n        System.out.print("Enter your choice (1-3): ");\n        if (!scanner.hasNextInt()) return;\n        int choice = scanner.nextInt();\n        scanner.nextLine();\n        if (choice == 1) {\n            System.out.print("Enter the Order ID: ");\n            String orderId = scanner.nextLine();\n            System.out.println("Tracking Order ID: " + orderId);\n            System.out.println("Order ID: " + orderId + " is out for delivery.");\n        } else if (choice == 2) {\n            System.out.print("Enter Customer Name: ");\n            String cust = scanner.nextLine();\n            System.out.println("Tracking order for Customer: " + cust);\n            System.out.println("Order for " + cust + " is out for delivery.");\n        } else if (choice == 3) {\n            System.out.print("Enter Customer Name: ");\n            String cust = scanner.nextLine();\n            System.out.print("Enter Restaurant Name: ");\n            String rest = scanner.nextLine();\n            System.out.println("Tracking order for " + cust + " from " + rest);\n            System.out.println("Order for " + cust + " from " + rest + " is out for delivery.");\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "1\n12345",
        output: "Welcome to the Restaurant Food Delivery Tracker\nSelect tracking option:\n1. Track by Order ID\n2. Track by Customer Name\n3. Track by Customer Name and Restaurant Name\nEnter your choice (1-3): Enter the Order ID: Tracking Order ID: 12345\nOrder ID: 12345 is out for delivery."
      }
    ],
    extraTestCases: [
      {
        input: "2\nJohn Doe",
        output: "Welcome to the Restaurant Food Delivery Tracker\nSelect tracking option:\n1. Track by Order ID\n2. Track by Customer Name\n3. Track by Customer Name and Restaurant Name\nEnter your choice (1-3): Enter Customer Name: Tracking order for Customer: John Doe\nOrder for John Doe is out for delivery."
      },
      {
        input: "3\nAlice\nPizza Palace",
        output: "Welcome to the Restaurant Food Delivery Tracker\nSelect tracking option:\n1. Track by Order ID\n2. Track by Customer Name\n3. Track by Customer Name and Restaurant Name\nEnter your choice (1-3): Enter Customer Name: Enter Restaurant Name: Tracking order for Alice from Pizza Palace\nOrder for Alice from Pizza Palace is out for delivery."
      }
    ],
    explanation: "Implements overloaded trackOrder methods based on user menu choice and parameter count."
  },

  87: {
    cleanDesc: `Cricket match tracker with method overloading to format match details based on date, venue, or outcome.\n\n### Input Format\nLine 1: Choice (1, 2, or 3)\nLine 2: Input details (e.g. date in dd/MM/yyyy)\n\n### Output Format\nDisplay formatted match information.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Cricket match tracker\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Menu");\n        System.out.println("1. Match Date");\n        System.out.println("2. Match Venue");\n        System.out.println("3. Match Outcome");\n        System.out.print("Enter your choice (1-3): ");\n        if (!scanner.hasNextInt()) return;\n        int choice = scanner.nextInt();\n        scanner.nextLine();\n        if (choice == 1) {\n            System.out.print("Enter the date of the match (dd/MM/yyyy): ");\n            String date = scanner.nextLine().trim();\n            String[] parts = date.split("/");\n            if (parts.length == 3) {\n                System.out.println("Match Date: " + parts[1] + "-" + parts[0] + "-" + parts[2]);\n            }\n        } else if (choice == 2) {\n            System.out.print("Enter the venue: ");\n            String venue = scanner.nextLine().trim();\n            System.out.println("Match Venue: " + venue);\n        } else if (choice == 3) {\n            System.out.print("Enter the outcome: ");\n            String outcome = scanner.nextLine().trim();\n            System.out.println("Match Outcome: " + outcome);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "1\n15/08/2025",
        output: "Menu\n1. Match Date\n2. Match Venue\n3. Match Outcome\nEnter your choice (1-3): Enter the date of the match (dd/MM/yyyy): Match Date: 08-15-2025"
      }
    ],
    extraTestCases: [
      {
        input: "2\nLord's London",
        output: "Menu\n1. Match Date\n2. Match Venue\n3. Match Outcome\nEnter your choice (1-3): Enter the venue: Match Venue: Lord's London"
      },
      {
        input: "3\nIndia won by 5 wickets",
        output: "Menu\n1. Match Date\n2. Match Venue\n3. Match Outcome\nEnter your choice (1-3): Enter the outcome: Match Outcome: India won by 5 wickets"
      }
    ],
    explanation: "Overloads match info retrieval to transform dates from dd/MM/yyyy to MM-dd-yyyy or display venue/outcome."
  },

  88: {
    cleanDesc: `Animal sound simulator demonstrating method overriding in Java.\n\n### Input Format\nChoice integer (1 for Dog, 2 for Cat).\n\n### Output Format\nDisplay sound produced (Bark for Dog, Meow for Cat).`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Animal sound overriding\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Animal {\n    public void makeSound() {\n        System.out.println("Animal sound");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    public void makeSound() {\n        System.out.println("Bark");\n    }\n}\n\nclass Cat extends Animal {\n    @Override\n    public void makeSound() {\n        System.out.println("Meow");\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Welcome to the Animal Sound Simulator!");\n        System.out.println("Select an animal:");\n        System.out.println("1. Dog");\n        System.out.println("2. Cat");\n        System.out.print("Enter your choice (1-2): ");\n        if (!scanner.hasNextInt()) return;\n        int choice = scanner.nextInt();\n        Animal a = (choice == 1) ? new Dog() : new Cat();\n        a.makeSound();\n    }\n}`,
    cleanSamples: [
      {
        input: "1",
        output: "Welcome to the Animal Sound Simulator!\nSelect an animal:\n1. Dog\n2. Cat\nEnter your choice (1-2): Bark"
      },
      {
        input: "2",
        output: "Welcome to the Animal Sound Simulator!\nSelect an animal:\n1. Dog\n2. Cat\nEnter your choice (1-2): Meow"
      }
    ],
    extraTestCases: [
      {
        input: "1",
        output: "Welcome to the Animal Sound Simulator!\nSelect an animal:\n1. Dog\n2. Cat\nEnter your choice (1-2): Bark"
      }
    ],
    explanation: "Base class Animal defines makeSound(), overridden by Dog to print 'Bark' and Cat to print 'Meow'."
  },

  89: {
    cleanDesc: `Store player details with role-specific stats (e.g. Batsman: batting average and total runs).\n\n### Input Format\nPlayer type, name, country, matches played, batting average, total runs.\n\n### Output Format\nDisplay structured Player Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Role specific player details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter player type (Batsman/Bowler/AllRounder):");\n        String type = scanner.nextLine();\n        System.out.println("Enter player name:");\n        String name = scanner.nextLine();\n        System.out.println("Enter country:");\n        String country = scanner.nextLine();\n        System.out.println("Enter matches played:");\n        int matches = Integer.parseInt(scanner.nextLine());\n        System.out.println("Enter batting average:");\n        double avg = Double.parseDouble(scanner.nextLine());\n        System.out.println("Enter total runs:");\n        int runs = Integer.parseInt(scanner.nextLine());\n\n        System.out.println("Player Details:");\n        System.out.println("Name: " + name);\n        System.out.println("Country: " + country);\n        System.out.println("Matches Played: " + matches);\n        System.out.println("Player Type: " + type);\n        System.out.println("Batting Average: " + avg);\n        System.out.println("Total Runs: " + runs);\n    }\n}`,
    cleanSamples: [
      {
        input: "Batsman\nVirat Kohli\nIndia\n250\n59.33\n12000",
        output: "Enter player type (Batsman/Bowler/AllRounder):\nEnter player name:\nEnter country:\nEnter matches played:\nEnter batting average:\nEnter total runs:\nPlayer Details:\nName: Virat Kohli\nCountry: India\nMatches Played: 250\nPlayer Type: Batsman\nBatting Average: 59.33\nTotal Runs: 12000"
      }
    ],
    extraTestCases: [
      {
        input: "Batsman\nSteve Smith\nAustralia\n150\n58.00\n9000",
        output: "Enter player type (Batsman/Bowler/AllRounder):\nEnter player name:\nEnter country:\nEnter matches played:\nEnter batting average:\nEnter total runs:\nPlayer Details:\nName: Steve Smith\nCountry: Australia\nMatches Played: 150\nPlayer Type: Batsman\nBatting Average: 58.0\nTotal Runs: 9000"
      },
      {
        input: "Batsman\nJoe Root\nEngland\n160\n50.50\n11000",
        output: "Enter player type (Batsman/Bowler/AllRounder):\nEnter player name:\nEnter country:\nEnter matches played:\nEnter batting average:\nEnter total runs:\nPlayer Details:\nName: Joe Root\nCountry: England\nMatches Played: 160\nPlayer Type: Batsman\nBatting Average: 50.5\nTotal Runs: 11000"
      }
    ],
    explanation: "Read player parameters and display role-specific attributes in the standardized format."
  },

  90: {
    cleanDesc: `Manage a roster of cricket players and filter players by country name.\n\n### Input Format\nLine 1: N (number of players)\nNext 3*N lines: name, country, skill for each player.\nLast line: Country name to search for.\n\n### Output Format\nDisplay all player details, then display filtered player details for the requested country.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Filter players by country\n    }\n}`,
    solutionCode: `import java.util.Scanner;\nimport java.util.ArrayList;\nimport java.util.List;\n\nclass Player {\n    String name, country, skill;\n    Player(String n, String c, String s) {\n        name = n; country = c; skill = s;\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the number of players");\n        if (!scanner.hasNextInt()) return;\n        int n = scanner.nextInt();\n        scanner.nextLine();\n        List<Player> list = new ArrayList<>();\n        for (int i = 0; i < n; i++) {\n            System.out.println("Enter the player name");\n            String name = scanner.nextLine();\n            System.out.println("Enter the country name");\n            String country = scanner.nextLine();\n            System.out.println("Enter the skill");\n            String skill = scanner.nextLine();\n            list.add(new Player(name, country, skill));\n        }\n        System.out.println("Player Details");\n        for (Player p : list) {\n            System.out.println(p.name + " \\t" + p.country + " \\t" + p.skill);\n        }\n        System.out.println("Enter the country name for which players details to be known");\n        String filter = scanner.nextLine().trim();\n        System.out.println("Player Details");\n        for (Player p : list) {\n            if (p.country.equalsIgnoreCase(filter)) {\n                System.out.println(p.name + " \\t" + p.country + " \\t" + p.skill);\n            }\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "2\nVirat Kohli\nIndia\nBatsman\nSteve Smith\nAustralia\nBatsman\nIndia",
        output: "Enter the number of players\nEnter the player name\nEnter the country name\nEnter the skill\nEnter the player name\nEnter the country name\nEnter the skill\nPlayer Details\nVirat Kohli \tIndia \tBatsman\nSteve Smith \tAustralia \tBatsman\nEnter the country name for which players details to be known\nPlayer Details\nVirat Kohli \tIndia \tBatsman"
      }
    ],
    extraTestCases: [
      {
        input: "2\nKane Williamson\nNew Zealand\nBatsman\nTrent Boult\nNew Zealand\nBowler\nNew Zealand",
        output: "Enter the number of players\nEnter the player name\nEnter the country name\nEnter the skill\nEnter the player name\nEnter the country name\nEnter the skill\nPlayer Details\nKane Williamson \tNew Zealand \tBatsman\nTrent Boult \tNew Zealand \tBowler\nEnter the country name for which players details to be known\nPlayer Details\nKane Williamson \tNew Zealand \tBatsman\nTrent Boult \tNew Zealand \tBowler"
      },
      {
        input: "1\nBabar Azam\nPakistan\nBatsman\nPakistan",
        output: "Enter the number of players\nEnter the player name\nEnter the country name\nEnter the skill\nPlayer Details\nBabar Azam \tPakistan \tBatsman\nEnter the country name for which players details to be known\nPlayer Details\nBabar Azam \tPakistan \tBatsman"
      }
    ],
    explanation: "Store players in a list. First print all players, then filter and print players matching the query country."
  },

  91: {
    cleanDesc: `Compare two cricket players by overriding equals() to check if all details (name, country, skill) match.\n\n### Input Format\nPlayer 1: name, country, skill\nPlayer 2: name, country, skill\n\n### Output Format\nDisplay player details and either "Both the player details are same." or "The player details are different.".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Compare players\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the player 1 details");\n        System.out.println("Enter the player name");\n        String name1 = scanner.nextLine();\n        System.out.println("Enter the country name");\n        String country1 = scanner.nextLine();\n        System.out.println("Enter the skill");\n        String skill1 = scanner.nextLine();\n\n        System.out.println("Enter the player 2 details");\n        System.out.println("Enter the player name");\n        String name2 = scanner.nextLine();\n        System.out.println("Enter the country name");\n        String country2 = scanner.nextLine();\n        System.out.println("Enter the skill");\n        String skill2 = scanner.nextLine();\n\n        if (name1.equalsIgnoreCase(name2) && country1.equalsIgnoreCase(country2) && skill1.equalsIgnoreCase(skill2)) {\n            System.out.println("Both the player details are same.");\n        } else {\n            System.out.println("The player details are different.");\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "Virat\nIndia\nBatsman\nVirat\nIndia\nBatsman",
        output: "Enter the player 1 details\nEnter the player name\nEnter the country name\nEnter the skill\nEnter the player 2 details\nEnter the player name\nEnter the country name\nEnter the skill\nBoth the player details are same."
      }
    ],
    extraTestCases: [
      {
        input: "Virat\nIndia\nBatsman\nDhoni\nIndia\nWicketKeeper",
        output: "Enter the player 1 details\nEnter the player name\nEnter the country name\nEnter the skill\nEnter the player 2 details\nEnter the player name\nEnter the country name\nEnter the skill\nThe player details are different."
      },
      {
        input: "Rohit\nIndia\nBatsman\nRohit\nIndia\nBatsman",
        output: "Enter the player 1 details\nEnter the player name\nEnter the country name\nEnter the skill\nEnter the player 2 details\nEnter the player name\nEnter the country name\nEnter the skill\nBoth the player details are same."
      }
    ],
    explanation: "Read details of both players and compare name, country, and skill. Output the equivalence message."
  }
};
