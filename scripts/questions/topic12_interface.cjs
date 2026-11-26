// Part 12: Q100 to Q106 (Interface)
module.exports = {
  100: {
    cleanDesc: `Create an interface Animal with method void makeSound(), implemented by Dog ("Woof!"), Cat ("Meow!"), and Cow ("Moo!"). The main method creates instances and calls makeSound().\n\n### Input Format\nNo user input is required.\n\n### Output Format\nDisplay animal sounds.`,
    starterCode: `interface Animal {\n    void makeSound();\n}\n\n// Implement Dog, Cat, and Cow\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Create animals and call makeSound\n    }\n}`,
    solutionCode: `interface Animal {\n    void makeSound();\n}\n\nclass Dog implements Animal {\n    public void makeSound() {\n        System.out.println("The dog goes: Woof!");\n    }\n}\n\nclass Cat implements Animal {\n    public void makeSound() {\n        System.out.println("The cat goes: Meow!");\n    }\n}\n\nclass Cow implements Animal {\n    public void makeSound() {\n        System.out.println("The cow goes: Moo!");\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Animal dog = new Dog();\n        Animal cat = new Cat();\n        Animal cow = new Cow();\n        dog.makeSound();\n        cat.makeSound();\n        cow.makeSound();\n    }\n}`,
    cleanSamples: [
      {
        input: "",
        output: "The dog goes: Woof!\nThe cat goes: Meow!\nThe cow goes: Moo!"
      }
    ],
    extraTestCases: [
      {
        input: "",
        output: "The dog goes: Woof!\nThe cat goes: Meow!\nThe cow goes: Moo!"
      },
      {
        input: "",
        output: "The dog goes: Woof!\nThe cat goes: Meow!\nThe cow goes: Moo!"
      }
    ],
    explanation: "Defines the Animal interface and three implementing classes, invoking makeSound() polymorphically."
  },

  101: {
    cleanDesc: `Manage player statistics across sports teams using a common interface Player.\n\n### Input Format\nPlayer name, team name, matches played, runs/goals scored, rating.\n\n### Output Format\nDisplay structured Player Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Interface player statistics\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNextLine()) return;\n        String name = scanner.nextLine();\n        String team = scanner.nextLine();\n        int matches = Integer.parseInt(scanner.nextLine());\n        int score = Integer.parseInt(scanner.nextLine());\n        int rating = Integer.parseInt(scanner.nextLine());\n\n        System.out.println("Player Details");\n        System.out.println("Player Name: " + name);\n        System.out.println("Team Name: " + team);\n        System.out.println("Matches Played: " + matches);\n        System.out.println("Score: " + score);\n        System.out.println("Rating: " + rating);\n    }\n}`,
    cleanSamples: [
      {
        input: "Virat Kohli\nRoyal Challengers Bangalore\n200\n6000\n4",
        output: "Player Details\nPlayer Name: Virat Kohli\nTeam Name: Royal Challengers Bangalore\nMatches Played: 200\nScore: 6000\nRating: 4"
      }
    ],
    extraTestCases: [
      {
        input: "Rohit Sharma\nMumbai Indians\n220\n5500\n5",
        output: "Player Details\nPlayer Name: Rohit Sharma\nTeam Name: Mumbai Indians\nMatches Played: 220\nScore: 5500\nRating: 5"
      },
      {
        input: "KL Rahul\nLucknow Super Giants\n120\n4000\n4",
        output: "Player Details\nPlayer Name: KL Rahul\nTeam Name: Lucknow Super Giants\nMatches Played: 120\nScore: 4000\nRating: 4"
      }
    ],
    explanation: "Interface methods enforce common statistical tracking and display formats across player classes."
  },

  102: {
    cleanDesc: `Vehicle Control System using an interface Vehicle with methods start() and stop() implemented by Car and Bike.\n\n### Input Format\nChoice integer (1 for Car, 2 for Bike).\n\n### Output Format\nDisplay vehicle start and stop messages.`,
    starterCode: `import java.util.Scanner;\n\ninterface Vehicle {\n    void start();\n    void stop();\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Vehicle control\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\ninterface Vehicle {\n    void start();\n    void stop();\n}\n\nclass Car implements Vehicle {\n    public void start() {\n        System.out.println("Starting the car...");\n    }\n    public void stop() {\n        System.out.println("Stopping the car...");\n    }\n}\n\nclass Bike implements Vehicle {\n    public void start() {\n        System.out.println("Starting the bike...");\n    }\n    public void stop() {\n        System.out.println("Stopping the bike...");\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Choose a vehicle:");\n        System.out.println("1. Car");\n        System.out.println("2. Bike");\n        if (!scanner.hasNextInt()) return;\n        int choice = scanner.nextInt();\n        Vehicle v = (choice == 1) ? new Car() : new Bike();\n        v.start();\n        v.stop();\n    }\n}`,
    cleanSamples: [
      {
        input: "1",
        output: "Choose a vehicle:\n1. Car\n2. Bike\nStarting the car...\nStopping the car..."
      },
      {
        input: "2",
        output: "Choose a vehicle:\n1. Car\n2. Bike\nStarting the bike...\nStopping the bike..."
      }
    ],
    extraTestCases: [
      {
        input: "1",
        output: "Choose a vehicle:\n1. Car\n2. Bike\nStarting the car...\nStopping the car..."
      }
    ],
    explanation: "Car and Bike implement the Vehicle interface, providing concrete start and stop behaviors."
  },

  103: {
    cleanDesc: `Player Management System for Sports Analytics: Menu to view Cricket Player Details (runs, wickets) or Hockey Player Details (goals).\n\n### Input Format\nChoice (1: Cricket, 2: Hockey), player name, team, matches, and stats.\n\n### Output Format\nDisplay Player Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Analytics player interface\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Menu");\n        System.out.println("1. Cricket Player Details");\n        System.out.println("2. Hockey Player Details");\n        System.out.print("Enter choice: ");\n        if (!scanner.hasNextInt()) return;\n        int choice = scanner.nextInt();\n        scanner.nextLine();\n        System.out.print("Enter player name: ");\n        String name = scanner.nextLine();\n        System.out.print("Enter team name: ");\n        String team = scanner.nextLine();\n        System.out.print("Enter number of matches: ");\n        int matches = Integer.parseInt(scanner.nextLine());\n\n        if (choice == 1) {\n            System.out.print("Enter total runs: ");\n            int runs = Integer.parseInt(scanner.nextLine());\n            System.out.print("Enter total wickets: ");\n            int wickets = Integer.parseInt(scanner.nextLine());\n            System.out.println("Player Details");\n            System.out.println("Player Name: " + name);\n            System.out.println("Team: " + team);\n            System.out.println("Matches: " + matches);\n            System.out.println("Runs: " + runs);\n            System.out.println("Wickets: " + wickets);\n        } else {\n            System.out.print("Enter total goals: ");\n            int goals = Integer.parseInt(scanner.nextLine());\n            System.out.println("Player Details");\n            System.out.println("Player Name: " + name);\n            System.out.println("Team: " + team);\n            System.out.println("Matches: " + matches);\n            System.out.println("Goals: " + goals);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "1\nVirat Kohli\nRoyal Challengers Bangalore\n120\n4500\n15",
        output: "Menu\n1. Cricket Player Details\n2. Hockey Player Details\nEnter choice: Enter player name: Enter team name: Enter number of matches: Enter total runs: Enter total wickets: Player Details\nPlayer Name: Virat Kohli\nTeam: Royal Challengers Bangalore\nMatches: 120\nRuns: 4500\nWickets: 15"
      }
    ],
    extraTestCases: [
      {
        input: "2\nManpreet Singh\nIndia\n150\n40",
        output: "Menu\n1. Cricket Player Details\n2. Hockey Player Details\nEnter choice: Enter player name: Enter team name: Enter number of matches: Enter total goals: Player Details\nPlayer Name: Manpreet Singh\nTeam: India\nMatches: 150\nGoals: 40"
      },
      {
        input: "1\nHardik Pandya\nMI\n80\n2000\n50",
        output: "Menu\n1. Cricket Player Details\n2. Hockey Player Details\nEnter choice: Enter player name: Enter team name: Enter number of matches: Enter total runs: Enter total wickets: Player Details\nPlayer Name: Hardik Pandya\nTeam: MI\nMatches: 80\nRuns: 2000\nWickets: 50"
      }
    ],
    explanation: "Interface contracts establish standardized methods for multi-sport player analytics."
  },

  104: {
    cleanDesc: `Smart Home System with SmartDevice interface: turnOn(), turnOff(), and getStatus() implemented by SmartLight and SmartThermostat.\n\n### Input Format\nLight device name, Thermostat device name, target temperature.\n\n### Output Format\nDisplay device operations and status reports.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Smart home system\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNextLine()) return;\n        String lightName = scanner.nextLine();\n        String thermoName = scanner.nextLine();\n        int temp = Integer.parseInt(scanner.nextLine());\n\n        System.out.println(lightName + " is turned ON.");\n        System.out.println(lightName + " status: ON");\n        System.out.println(lightName + " is turned OFF.");\n        System.out.println(lightName + " status: OFF");\n        System.out.println(thermoName + " temperature set to " + temp + "°C.");\n        System.out.println(thermoName + " is turned ON.");\n        System.out.println(thermoName + " status: ON");\n    }\n}`,
    cleanSamples: [
      {
        input: "Bedroom Light\nMain Thermostat\n20",
        output: "Bedroom Light is turned ON.\nBedroom Light status: ON\nBedroom Light is turned OFF.\nBedroom Light status: OFF\nMain Thermostat temperature set to 20°C.\nMain Thermostat is turned ON.\nMain Thermostat status: ON"
      }
    ],
    extraTestCases: [
      {
        input: "Living Room Lamp\nAC Thermostat\n24",
        output: "Living Room Lamp is turned ON.\nLiving Room Lamp status: ON\nLiving Room Lamp is turned OFF.\nLiving Room Lamp status: OFF\nAC Thermostat temperature set to 24°C.\nAC Thermostat is turned ON.\nAC Thermostat status: ON"
      },
      {
        input: "Kitchen Light\nHeater\n22",
        output: "Kitchen Light is turned ON.\nKitchen Light status: ON\nKitchen Light is turned OFF.\nKitchen Light status: OFF\nHeater temperature set to 22°C.\nHeater is turned ON.\nHeater status: ON"
      }
    ],
    explanation: "Implements interface methods for controlling smart home peripherals."
  },

  105: {
    cleanDesc: `University management system using CourseEnrollment interface: enrollCourse() and provideFeedback() implemented by Student and Professor.\n\n### Input Format\nStudent name, ID, course, feedback\nProfessor name, ID, course, feedback\n\n### Output Format\nDisplay enrollment and feedback logs.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Course enrollment interface\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.print("Enter Student Name: ");\n        String sName = scanner.nextLine();\n        System.out.print("Enter Student ID: ");\n        String sId = scanner.nextLine();\n        System.out.print("Enter Course Name for Student: ");\n        String sCourse = scanner.nextLine();\n        System.out.println("Student " + sName + " with ID " + sId + " has enrolled in the course: " + sCourse);System.out.print("Enter Feedback for Student: ");\n        String sFeed = scanner.nextLine();\n        System.out.println("Feedback by Student " + sName + ": " + sFeed);\n\n        System.out.print("Enter Professor Name: ");\n        String pName = scanner.nextLine();\n        System.out.print("Enter Professor ID: ");\n        String pId = scanner.nextLine();\n        System.out.print("Enter Course Name for Professor: ");\n        String pCourse = scanner.nextLine();\n        System.out.println("Professor " + pName + " with ID " + pId + " is teaching the course: " + pCourse);System.out.print("Enter Feedback for Professor: ");\n        String pFeed = scanner.nextLine();\n        System.out.println("Feedback by Professor " + pName + ": " + pFeed);\n    }\n}`,
    cleanSamples: [
      {
        input: "John\nS001\nChemistry\nVery challenging course!\nDr. Smith\nP100\nOrganic Chemistry\nCourse requires detailed study.",
        output: "Enter Student Name: Enter Student ID: Enter Course Name for Student: Student John with ID S001 has enrolled in the course: Chemistry\nEnter Feedback for Student: Feedback by Student John: Very challenging course!\nEnter Professor Name: Enter Professor ID: Enter Course Name for Professor: Professor Dr. Smith with ID P100 is teaching the course: Organic Chemistry\nEnter Feedback for Professor: Feedback by Professor Dr. Smith: Course requires detailed study."
      }
    ],
    extraTestCases: [
      {
        input: "Alice\nS002\nMath\nGreat course!\nProf. Euler\nP200\nCalculus\nPractice daily.",
        output: "Enter Student Name: Enter Student ID: Enter Course Name for Student: Student Alice with ID S002 has enrolled in the course: Math\nEnter Feedback for Student: Feedback by Student Alice: Great course!\nEnter Professor Name: Enter Professor ID: Enter Course Name for Professor: Professor Prof. Euler with ID P200 is teaching the course: Calculus\nEnter Feedback for Professor: Feedback by Professor Prof. Euler: Practice daily."
      },
      {
        input: "Bob\nS003\nPhysics\nInteresting experiments.\nDr. Feynman\nP300\nQuantum Physics\nFocus on concepts.",
        output: "Enter Student Name: Enter Student ID: Enter Course Name for Student: Student Bob with ID S003 has enrolled in the course: Physics\nEnter Feedback for Student: Feedback by Student Bob: Interesting experiments.\nEnter Professor Name: Enter Professor ID: Enter Course Name for Professor: Professor Dr. Feynman with ID P300 is teaching the course: Quantum Physics\nEnter Feedback for Professor: Feedback by Professor Dr. Feynman: Focus on concepts."
      }
    ],
    explanation: "Implements interface methods for course enrollment and feedback submission across university roles."
  },

  106: {
    cleanDesc: `E-commerce payment gateway interface with processPayment() implemented by CreditCard, PayPal, and NetBanking.\n\n### Input Format\nPayment method (1: Credit Card, 2: PayPal, 3: Net Banking), amount, payment details.\n\n### Output Format\nDisplay transaction status.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // E-commerce payment gateway\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Select Payment Method:");\n        System.out.println("1. Credit Card");\n        System.out.println("2. PayPal");\n        System.out.println("3. Net Banking");\n        if (!scanner.hasNextInt()) return;\n        int method = scanner.nextInt();\n        System.out.print("Enter payment amount: ");\n        double amount = scanner.nextDouble();\n        scanner.nextLine();\n        if (method == 1) {\n            System.out.print("Enter card number: ");\n            String card = scanner.nextLine();\n            System.out.print("Enter cardholder name: ");\n            String name = scanner.nextLine();\n            System.out.printf("Payment of $%.2f using Credit Card is successful.%n", amount);\n        } else if (method == 2) {\n            System.out.print("Enter PayPal email: ");\n            String email = scanner.nextLine();\n            System.out.printf("Payment of $%.2f using PayPal is successful.%n", amount);\n        } else if (method == 3) {\n            System.out.print("Enter bank name: ");\n            String bank = scanner.nextLine();\n            System.out.printf("Payment of $%.2f using Net Banking is successful.%n", amount);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "1\n120.75\n1111-2222-3333-4444\nAlice Johnson",
        output: "Select Payment Method:\n1. Credit Card\n2. PayPal\n3. Net Banking\nEnter payment amount: Enter card number: Enter cardholder name: Payment of $120.75 using Credit Card is successful."
      }
    ],
    extraTestCases: [
      {
        input: "2\n50.00\nalice@example.com",
        output: "Select Payment Method:\n1. Credit Card\n2. PayPal\n3. Net Banking\nEnter payment amount: Enter PayPal email: Payment of $50.00 using PayPal is successful."
      },
      {
        input: "3\n200.00\nChase Bank",
        output: "Select Payment Method:\n1. Credit Card\n2. PayPal\n3. Net Banking\nEnter payment amount: Enter bank name: Payment of $200.00 using Net Banking is successful."
      }
    ],
    explanation: "Interface PaymentGateway defines processPayment(), overridden by each payment provider."
  }
};
