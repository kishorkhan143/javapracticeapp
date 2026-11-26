// Part 8: Q67 to Q76 (Encapsulation)
module.exports = {
  67: {
    cleanDesc: `Manage bank accounts with encapsulation: account number, holder name, balance, account type, deposit, and withdrawal methods.\n\n### Input Format\nLine 1: Account number\nLine 2: Account holder name\nLine 3: Initial balance\nLine 4: Account type\nLine 5: Deposit amount\nLine 6: Withdrawal amount\n\n### Output Format\nDisplay initial details, update balance on deposit, update balance on withdrawal, and display final details.`,
    starterCode: `import java.util.Scanner;\n\nclass BankAccount {\n    // Fields, constructor, deposit, withdraw, getters\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read inputs and invoke operations\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass BankAccount {\n    private String accountNumber;\n    private String accountHolderName;\n    private double balance;\n    private String accountType;\n\n    public BankAccount(String accountNumber, String accountHolderName, double balance, String accountType) {\n        this.accountNumber = accountNumber;\n        this.accountHolderName = accountHolderName;\n        this.balance = balance;\n        this.accountType = accountType;\n    }\n\n    public void deposit(double amount) {\n        if (amount > 0) {\n            balance += amount;\n            System.out.println("Deposit Successful. Updated Balance: $" + String.format("%.1f", this.balance));\n        }\n    }\n\n    public void withdraw(double amount) {\n        if (amount > 0 && amount <= balance) {\n            balance -= amount;\n            System.out.println("Withdrawal Successful. Updated Balance: $" + String.format("%.1f", this.balance));\n        }\n    }\n\n    public void displayDetails() {\n        System.out.println("Account Details:");\n        System.out.println("Account Number: " + accountNumber);\n        System.out.println("Account Holder Name: " + accountHolderName);\n        System.out.println("Account Type: " + accountType);\n        System.out.println("Balance: $" + String.format("%.1f", this.balance));\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the account number:");\n        String accNum = scanner.nextLine();\n        System.out.println("Enter the account holder's name:");\n        String name = scanner.nextLine();\n        System.out.println("Enter the initial balance:");\n        double balance = Double.parseDouble(scanner.nextLine());\n        System.out.println("Enter the account type:");\n        String type = scanner.nextLine();\n\n        BankAccount acc = new BankAccount(accNum, name, balance, type);\n        acc.displayDetails();\n\n        System.out.println("Enter deposit amount:");\n        double dep = Double.parseDouble(scanner.nextLine());\n        acc.deposit(dep);\n\n        System.out.println("Enter withdrawal amount:");\n        double withdrawalAmount = Double.parseDouble(scanner.nextLine());\n        acc.withdraw(withdrawalAmount);\n\n        acc.displayDetails();\n    }\n}`,
    cleanSamples: [
      {
        input: "1234567890\nJohn Doe\n500.0\nSavings\n200.0\n150.0",
        output: "Enter the account number:\nEnter the account holder's name:\nEnter the initial balance:\nEnter the account type:\nAccount Details:\nAccount Number: 1234567890\nAccount Holder Name: John Doe\nAccount Type: Savings\nBalance: $500.0\nEnter deposit amount:\nDeposit Successful. Updated Balance: $700.0\nEnter withdrawal amount:\nWithdrawal Successful. Updated Balance: $550.0\nAccount Details:\nAccount Number: 1234567890\nAccount Holder Name: John Doe\nAccount Type: Savings\nBalance: $550.0"
      }
    ],
    extraTestCases: [
      {
        input: "9876543210\nAlice Smith\n1000.0\nCurrent\n500.0\n200.0",
        output: "Enter the account number:\nEnter the account holder's name:\nEnter the initial balance:\nEnter the account type:\nAccount Details:\nAccount Number: 9876543210\nAccount Holder Name: Alice Smith\nAccount Type: Current\nBalance: $1000.0\nEnter deposit amount:\nDeposit Successful. Updated Balance: $1500.0\nEnter withdrawal amount:\nWithdrawal Successful. Updated Balance: $1300.0\nAccount Details:\nAccount Number: 9876543210\nAccount Holder Name: Alice Smith\nAccount Type: Current\nBalance: $1300.0"
      },
      {
        input: "1122334455\nBob Jones\n250.0\nSavings\n50.0\n100.0",
        output: "Enter the account number:\nEnter the account holder's name:\nEnter the initial balance:\nEnter the account type:\nAccount Details:\nAccount Number: 1122334455\nAccount Holder Name: Bob Jones\nAccount Type: Savings\nBalance: $250.0\nEnter deposit amount:\nDeposit Successful. Updated Balance: $300.0\nEnter withdrawal amount:\nWithdrawal Successful. Updated Balance: $200.0\nAccount Details:\nAccount Number: 1122334455\nAccount Holder Name: Bob Jones\nAccount Type: Savings\nBalance: $200.0"
      }
    ],
    explanation: "Implement BankAccount class with private fields, a constructor, and deposit/withdraw methods that adjust the balance and display update messages."
  },

  68: {
    cleanDesc: `Manage cricket player profiles with encapsulation, allowing addition of runs and matches.\n\n### Input Format\n7 lines: Name, age, role, matches played, runs scored, runs to add, matches to add.\n\n### Output Format\nDisplay initial details, confirmation of added runs and matches, and updated details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Cricket player profile tracker\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the player's name:");\n        String name = scanner.nextLine();\n        System.out.println("Enter the player's age:");\n        int age = Integer.parseInt(scanner.nextLine());\n        System.out.println("Enter the player's role:");\n        String role = scanner.nextLine();\n        System.out.println("Enter matches played:");\n        int matches = Integer.parseInt(scanner.nextLine());\n        System.out.println("Enter runs scored:");\n        int runs = Integer.parseInt(scanner.nextLine());\n\n        System.out.println("Player Details:");\n        System.out.println("Name: " + name);\n        System.out.println("Age: " + age);\n        System.out.println("Role: " + role);\n        System.out.println("Matches Played: " + matches);\n        System.out.println("Runs Scored: " + runs);\n\n        System.out.println("Enter runs to add:");\n        int addRuns = Integer.parseInt(scanner.nextLine());\n        runs += addRuns;\n        System.out.println("Runs added successfully. Updated Runs Scored: " + runs);\n\n        System.out.println("Enter matches to add:");\n        int addMatches = Integer.parseInt(scanner.nextLine());\n        matches += addMatches;\n        System.out.println("Matches added successfully. Updated Matches Played: " + matches);\n\n        System.out.println("Player Details:");\n        System.out.println("Name: " + name);\n        System.out.println("Age: " + age);\n        System.out.println("Role: " + role);\n        System.out.println("Matches Played: " + matches);\n        System.out.println("Runs Scored: " + runs);\n    }\n}`,
    cleanSamples: [
      {
        input: "Rohit Sharma\n36\nBatsman\n250\n9500\n200\n2",
        output: "Enter the player's name:\nEnter the player's age:\nEnter the player's role:\nEnter matches played:\nEnter runs scored:\nPlayer Details:\nName: Rohit Sharma\nAge: 36\nRole: Batsman\nMatches Played: 250\nRuns Scored: 9500\nEnter runs to add:\nRuns added successfully. Updated Runs Scored: 9700\nEnter matches to add:\nMatches added successfully. Updated Matches Played: 252\nPlayer Details:\nName: Rohit Sharma\nAge: 36\nRole: Batsman\nMatches Played: 252\nRuns Scored: 9700"
      }
    ],
    extraTestCases: [
      {
        input: "Virat Kohli\n35\nBatsman\n280\n13000\n500\n5",
        output: "Enter the player's name:\nEnter the player's age:\nEnter the player's role:\nEnter matches played:\nEnter runs scored:\nPlayer Details:\nName: Virat Kohli\nAge: 35\nRole: Batsman\nMatches Played: 280\nRuns Scored: 13000\nEnter runs to add:\nRuns added successfully. Updated Runs Scored: 13500\nEnter matches to add:\nMatches added successfully. Updated Matches Played: 285\nPlayer Details:\nName: Virat Kohli\nAge: 35\nRole: Batsman\nMatches Played: 285\nRuns Scored: 13500"
      },
      {
        input: "Jasprit Bumrah\n30\nBowler\n80\n300\n20\n1",
        output: "Enter the player's name:\nEnter the player's age:\nEnter the player's role:\nEnter matches played:\nEnter runs scored:\nPlayer Details:\nName: Jasprit Bumrah\nAge: 30\nRole: Bowler\nMatches Played: 80\nRuns Scored: 300\nEnter runs to add:\nRuns added successfully. Updated Runs Scored: 320\nEnter matches to add:\nMatches added successfully. Updated Matches Played: 81\nPlayer Details:\nName: Jasprit Bumrah\nAge: 30\nRole: Bowler\nMatches Played: 81\nRuns Scored: 320"
      }
    ],
    explanation: "Read player profile parameters, display initial stats, add runs and matches using methods/setters, and display updated stats."
  },

  69: {
    cleanDesc: `Store and display cricket player details (Name, Total Runs, Matches Played) using an encapsulated class.\n\n### Input Format\nLine 1: Player Name\nLine 2: Total Runs\nLine 3: Matches Played\n\n### Output Format\nDisplay Cricket Player Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read and display player details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter Player Name:");\n        String name = scanner.nextLine();\n        System.out.println("Enter Total Runs:");\n        long runs = Long.parseLong(scanner.nextLine());\n        System.out.println("Enter Matches Played:");\n        int matches = Integer.parseInt(scanner.nextLine());\n\n        System.out.println("Cricket Player Details:");\n        System.out.println("Name: " + name);\n        System.out.println("Total Runs: " + runs);\n        System.out.println("Matches Played: " + matches);\n    }\n}`,
    cleanSamples: [
      {
        input: "Virat Kohli\n12000\n250",
        output: "Enter Player Name:\nEnter Total Runs:\nEnter Matches Played:\nCricket Player Details:\nName: Virat Kohli\nTotal Runs: 12000\nMatches Played: 250"
      }
    ],
    extraTestCases: [
      {
        input: "Sachin Tendulkar\n18426\n463",
        output: "Enter Player Name:\nEnter Total Runs:\nEnter Matches Played:\nCricket Player Details:\nName: Sachin Tendulkar\nTotal Runs: 18426\nMatches Played: 463"
      },
      {
        input: "MS Dhoni\n10773\n350",
        output: "Enter Player Name:\nEnter Total Runs:\nEnter Matches Played:\nCricket Player Details:\nName: MS Dhoni\nTotal Runs: 10773\nMatches Played: 350"
      }
    ],
    explanation: "Prompt for player attributes, construct player object and print summary details."
  },

  70: {
    cleanDesc: `Store multiple tournament venues using encapsulation. Read N venues in comma-separated format ("VenueName,City").\n\n### Input Format\nLine 1: N (number of venues)\nNext N lines: comma-separated venue and city\n\n### Output Format\nDisplay Venue Details with Name and City for each venue.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Manage multiple venues\n    }\n}`,
    solutionCode: `import java.util.ArrayList;\nimport java.util.List;\nimport java.util.Scanner;\n\nclass Venue {\n    private String name;\n    private String city;\n    public Venue() {}\n    public Venue(String name, String city) {\n        this.name = name;\n        this.city = city;\n    }\n    public String getName() { return name; }\n    public void setName(String name) { this.name = name; }\n    public String getCity() { return city; }\n    public void setCity(String city) { this.city = city; }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the number of venues");\n        if (!scanner.hasNextInt()) return;\n        int n = scanner.nextInt();\n        scanner.nextLine();\n        List<Venue> list = new ArrayList<>();\n        for (int i = 0; i < n; i++) {\n            System.out.println("Enter the details of venue " + (i + 1));\n            String line = scanner.nextLine();\n            String[] parts = line.split(",");\n            if (parts.length >= 2) {\n                list.add(new Venue(parts[0].trim(), parts[1].trim()));\n            }\n        }\n        System.out.println("Venue Details");\n        for (Venue v : list) {\n            System.out.println("Venue Name : " + v.getName());\n            System.out.println("City Name : " + v.getCity());\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "2\nStadium A,New York\nHall B,Los Angeles",
        output: "Enter the number of venues\nEnter the details of venue 1\nEnter the details of venue 2\nVenue Details\nVenue Name : Stadium A\nCity Name : New York\nVenue Name : Hall B\nCity Name : Los Angeles"
      },
      {
        input: "1\nConvention Center,Chicago",
        output: "Enter the number of venues\nEnter the details of venue 1\nVenue Details\nVenue Name : Convention Center\nCity Name : Chicago"
      }
    ],
    extraTestCases: [
      {
        input: "2\nLord's,London\nMCG,Melbourne",
        output: "Enter the number of venues\nEnter the details of venue 1\nEnter the details of venue 2\nVenue Details\nVenue Name : Lord's\nCity Name : London\nVenue Name : MCG\nCity Name : Melbourne"
      }
    ],
    explanation: "Read venue count, loop reading comma-separated name and city, store each in Venue objects, and print formatted details."
  },

  71: {
    cleanDesc: `Store player profile information and print tab-separated details: Name \\t Country \\t Skill.\n\n### Input Format\nLine 1: Player name\nLine 2: Country\nLine 3: Skill\n\n### Output Format\nDisplay player details under "Player Details" separated by tabs.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read and format player profile\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the player name");\n        String name = scanner.nextLine();\n        System.out.println("Enter the country");\n        String country = scanner.nextLine();\n        System.out.println("Enter the skill");\n        String skill = scanner.nextLine();\n\n        System.out.println("Player Details");\n        System.out.println(name + " \\t" + country + " \\t" + skill);\n    }\n}`,
    cleanSamples: [
      {
        input: "Virat Kohli\nIndia\nBatsman",
        output: "Enter the player name\nEnter the country\nEnter the skill\nPlayer Details\nVirat Kohli \tIndia \tBatsman"
      }
    ],
    extraTestCases: [
      {
        input: "Steve Smith\nAustralia\nBatsman",
        output: "Enter the player name\nEnter the country\nEnter the skill\nPlayer Details\nSteve Smith \tAustralia \tBatsman"
      },
      {
        input: "Ben Stokes\nEngland\nAll Rounder",
        output: "Enter the player name\nEnter the country\nEnter the skill\nPlayer Details\nBen Stokes \tEngland \tAll Rounder"
      }
    ],
    explanation: "Read name, country, and skill and print them joined with tabs under the 'Player Details' heading."
  },

  72: {
    cleanDesc: `Manage cricket tournament venues with an encapsulated Venue class, displaying venue details as "VenueName,City".\n\n### Input Format\nLine 1: Venue name\nLine 2: City name\n\n### Output Format\nDisplay Venue Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Venue management\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the venue name");\n        String name = scanner.nextLine();\n        System.out.println("Enter the city name");\n        String city = scanner.nextLine();\n\n        System.out.println("Venue Details");\n        System.out.println(name + "," + city);\n    }\n}`,
    cleanSamples: [
      {
        input: "Eden Gardens\nKolkata",
        output: "Enter the venue name\nEnter the city name\nVenue Details\nEden Gardens,Kolkata"
      }
    ],
    extraTestCases: [
      {
        input: "Wankhede Stadium\nMumbai",
        output: "Enter the venue name\nEnter the city name\nVenue Details\nWankhede Stadium,Mumbai"
      },
      {
        input: "Oval\nLondon",
        output: "Enter the venue name\nEnter the city name\nVenue Details\nOval,London"
      }
    ],
    explanation: "Read venue name and city, outputting 'Venue Details' and 'VenueName,City'."
  },

  73: {
    cleanDesc: `Track cricket delivery details (over, ball, batsman, bowler, nonStriker) for multiple deliveries.\n\n### Input Format\nLine 1: N (number of deliveries)\nFor each delivery: over, ball, batsman, bowler, nonStriker.\n\n### Output Format\nDisplay delivery details for each delivery.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Track match deliveries\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the number of deliveries");\n        if (!scanner.hasNextInt()) return;\n        int n = scanner.nextInt();\n        scanner.nextLine();\n        String[][] dels = new String[n][5];\n        for (int i = 0; i < n; i++) {\n            System.out.println("Enter the over");\n            dels[i][0] = scanner.nextLine();\n            System.out.println("Enter the ball");\n            dels[i][1] = scanner.nextLine();\n            System.out.println("Enter the batsman");\n            dels[i][2] = scanner.nextLine();\n            System.out.println("Enter the bowler");\n            dels[i][3] = scanner.nextLine();\n            System.out.println("Enter the nonStriker");\n            dels[i][4] = scanner.nextLine();\n        }\n        System.out.println("Delivery Details");\n        for (int i = 0; i < n; i++) {\n            System.out.println("Delivery -- " + (i + 1));\n            System.out.println("Over : " + dels[i][0]);\n            System.out.println("Ball : " + dels[i][1]);\n            System.out.println("Batsman : " + dels[i][2]);\n            System.out.println("Bowler : " + dels[i][3]);\n            System.out.println("NonStriker : " + dels[i][4]);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "2\n1\n1\nRohit\nStarc\nRahul\n1\n2\nRohit\nStarc\nRahul",
        output: "Enter the number of deliveries\nEnter the over\nEnter the ball\nEnter the batsman\nEnter the bowler\nEnter the nonStriker\nEnter the over\nEnter the ball\nEnter the batsman\nEnter the bowler\nEnter the nonStriker\nDelivery Details\nDelivery -- 1\nOver : 1\nBall : 1\nBatsman : Rohit\nBowler : Starc\nNonStriker : Rahul\nDelivery -- 2\nOver : 1\nBall : 2\nBatsman : Rohit\nBowler : Starc\nNonStriker : Rahul"
      }
    ],
    extraTestCases: [
      {
        input: "1\n2\n3\nKohli\nCummins\nGill",
        output: "Enter the number of deliveries\nEnter the over\nEnter the ball\nEnter the batsman\nEnter the bowler\nEnter the nonStriker\nDelivery Details\nDelivery -- 1\nOver : 2\nBall : 3\nBatsman : Kohli\nBowler : Cummins\nNonStriker : Gill"
      },
      {
        input: "1\n5\n6\nDhoni\nBoult\nJadeja",
        output: "Enter the number of deliveries\nEnter the over\nEnter the ball\nEnter the batsman\nEnter the bowler\nEnter the nonStriker\nDelivery Details\nDelivery -- 1\nOver : 5\nBall : 6\nBatsman : Dhoni\nBowler : Boult\nNonStriker : Jadeja"
      }
    ],
    explanation: "Read N deliveries with their 5 parameters and output 'Delivery Details' followed by 'Delivery -- i' blocks."
  },

  74: {
    cleanDesc: `Manage multiple cricket player details formatted with column spacing: %-15s %-15s %-15s.\n\n### Input Format\nLine 1: N (number of players)\nNext 3*N lines: player name, country, skill.\n\n### Output Format\nDisplay formatted player rows.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read and format players\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the number of players");\n        if (!scanner.hasNextInt()) return;\n        int n = scanner.nextInt();\n        scanner.nextLine();\n        String[][] players = new String[n][3];\n        for (int i = 0; i < n; i++) {\n            System.out.println("Enter the player name");\n            players[i][0] = scanner.nextLine();\n            System.out.println("Enter the country name");\n            players[i][1] = scanner.nextLine();\n            System.out.println("Enter the skill");\n            players[i][2] = scanner.nextLine();\n        }\n        System.out.println("Player Details");\n        for (int i = 0; i < n; i++) {\n            System.out.printf("%-15s %-15s %-15s%n", players[i][0], players[i][1], players[i][2]);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "2\nSteve Smith\nAustralia\nBatsman\nKagiso Rabada\nSouth Africa\nBowler",
        output: "Enter the number of players\nEnter the player name\nEnter the country name\nEnter the skill\nEnter the player name\nEnter the country name\nEnter the skill\nPlayer Details\nSteve Smith     Australia       Batsman        \nKagiso Rabada   South Africa    Bowler         "
      }
    ],
    extraTestCases: [
      {
        input: "1\nVirat Kohli\nIndia\nBatsman",
        output: "Enter the number of players\nEnter the player name\nEnter the country name\nEnter the skill\nPlayer Details\nVirat Kohli     India           Batsman        "
      },
      {
        input: "1\nBen Stokes\nEngland\nAll Rounder",
        output: "Enter the number of players\nEnter the player name\nEnter the country name\nEnter the skill\nPlayer Details\nBen Stokes      England         All Rounder    "
      }
    ],
    explanation: "Read player details and use System.out.printf(\"%-15s %-15s %-15s%n\", name, country, skill) for column formatting."
  },

  75: {
    cleanDesc: `Manage tournament innings details for FirstInnings and SecondInnings.\n\n### Input Format\nLine 1: First innings batting team\nLine 2: First innings runs\nLine 3: Second innings batting team\nLine 4: Second innings runs\n\n### Output Format\nDisplay tab-separated innings details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read innings details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the values for FirstInnings");\n        System.out.println("Enter the BattingTeam");\n        String team1 = scanner.nextLine();\n        System.out.println("Enter the runs scored");\n        long runs1 = Long.parseLong(scanner.nextLine());\n\n        System.out.println("Enter the values for SecondInnings");\n        System.out.println("Enter the BattingTeam");\n        String team2 = scanner.nextLine();\n        System.out.println("Enter the runs scored");\n        long runs2 = Long.parseLong(scanner.nextLine());\n\n        System.out.println("Innings Details");\n        System.out.println(team1 + " \\t" + runs1);\n        System.out.println(team2 + " \\t" + runs2);\n    }\n}`,
    cleanSamples: [
      {
        input: "Australia\n334\nIndia\n335",
        output: "Enter the values for FirstInnings\nEnter the BattingTeam\nEnter the runs scored\nEnter the values for SecondInnings\nEnter the BattingTeam\nEnter the runs scored\nInnings Details\nAustralia \t334\nIndia \t335"
      }
    ],
    extraTestCases: [
      {
        input: "CSK\n200\nGT\n195",
        output: "Enter the values for FirstInnings\nEnter the BattingTeam\nEnter the runs scored\nEnter the values for SecondInnings\nEnter the BattingTeam\nEnter the runs scored\nInnings Details\nCSK \t200\nGT \t195"
      },
      {
        input: "MI\n180\nRCB\n178",
        output: "Enter the values for FirstInnings\nEnter the BattingTeam\nEnter the runs scored\nEnter the values for SecondInnings\nEnter the BattingTeam\nEnter the runs scored\nInnings Details\nMI \t180\nRCB \t178"
      }
    ],
    explanation: "Read details for FirstInnings and SecondInnings, then print them separated by tabs under 'Innings Details'."
  },

  76: {
    cleanDesc: `Manage library book inventory with fields: title, author, ISBN, publication year, and genre.\n\n### Input Format\n5 lines: title, author, ISBN, year, genre.\n\n### Output Format\nDisplay structured Book Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read and display book details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the book title:");\n        String title = scanner.nextLine();\n        System.out.println("Enter the author's name:");\n        String author = scanner.nextLine();\n        System.out.println("Enter the ISBN number:");\n        String isbn = scanner.nextLine();\n        System.out.println("Enter the publication year:");\n        String year = scanner.nextLine();\n        System.out.println("Enter the genre:");\n        String genre = scanner.nextLine();\n\n        System.out.println("Book Details:");\n        System.out.println("Title: " + title);\n        System.out.println("Author: " + author);\n        System.out.println("ISBN: " + isbn);\n        System.out.println("Publication Year: " + year);\n        System.out.println("Genre: " + genre);\n    }\n}`,
    cleanSamples: [
      {
        input: "Pride and Prejudice\nJane Austen\n9780141199078\n1813\nFiction",
        output: "Enter the book title:\nEnter the author's name:\nEnter the ISBN number:\nEnter the publication year:\nEnter the genre:\nBook Details:\nTitle: Pride and Prejudice\nAuthor: Jane Austen\nISBN: 9780141199078\nPublication Year: 1813\nGenre: Fiction"
      }
    ],
    extraTestCases: [
      {
        input: "1984\nGeorge Orwell\n9780451524935\n1949\nDystopian",
        output: "Enter the book title:\nEnter the author's name:\nEnter the ISBN number:\nEnter the publication year:\nEnter the genre:\nBook Details:\nTitle: 1984\nAuthor: George Orwell\nISBN: 9780451524935\nPublication Year: 1949\nGenre: Dystopian"
      },
      {
        input: "The Great Gatsby\nF. Scott Fitzgerald\n9780743273565\n1925\nTragedy",
        output: "Enter the book title:\nEnter the author's name:\nEnter the ISBN number:\nEnter the publication year:\nEnter the genre:\nBook Details:\nTitle: The Great Gatsby\nAuthor: F. Scott Fitzgerald\nISBN: 9780743273565\nPublication Year: 1925\nGenre: Tragedy"
      }
    ],
    explanation: "Read the 5 book metadata fields and output them with labels in structured format."
  }
};
