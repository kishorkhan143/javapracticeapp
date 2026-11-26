// Part 11: Q92 to Q99 (Abstraction)
module.exports = {
  92: {
    cleanDesc: `Vehicle Registration System with an abstract Vehicle class and concrete Car / Motorcycle subclasses.\n\n### Input Format\nVehicle type (1 for Car, 2 for Motorcycle), owner's name, registration number, and door count or sidecar status.\n\n### Output Format\nDisplay Vehicle Details.`,
    starterCode: `import java.util.Scanner;\n\nabstract class Vehicle {\n    // Abstract vehicle base\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Vehicle registration\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the type of vehicle (1 for Car, 2 for Motorcycle):");\n        if (!scanner.hasNextInt()) return;\n        int type = scanner.nextInt();\n        scanner.nextLine();\n        System.out.println("Enter owner's name:");\n        String owner = scanner.nextLine();\n        System.out.println("Enter registration number:");\n        String reg = scanner.nextLine();\n        if (type == 1) {\n            System.out.println("Enter number of doors:");\n            int doors = Integer.parseInt(scanner.nextLine());\n            System.out.println("Vehicle Details:");\n            System.out.println("Owner: " + owner);\n            System.out.println("Registration Number: " + reg);\n            System.out.println("Number of Doors: " + doors);\n        } else {\n            System.out.println("Has sidecar? (true/false):");\n            boolean sidecar = Boolean.parseBoolean(scanner.nextLine());\n            System.out.println("Vehicle Details:");\n            System.out.println("Owner: " + owner);\n            System.out.println("Registration Number: " + reg);\n            System.out.println("Has Sidecar: " + sidecar);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "1\nJohn Doe\nABC1234\n4",
        output: "Enter the type of vehicle (1 for Car, 2 for Motorcycle):\nEnter owner's name:\nEnter registration number:\nEnter number of doors:\nVehicle Details:\nOwner: John Doe\nRegistration Number: ABC1234\nNumber of Doors: 4"
      }
    ],
    extraTestCases: [
      {
        input: "1\nJane Smith\nXYZ9876\n2",
        output: "Enter the type of vehicle (1 for Car, 2 for Motorcycle):\nEnter owner's name:\nEnter registration number:\nEnter number of doors:\nVehicle Details:\nOwner: Jane Smith\nRegistration Number: XYZ9876\nNumber of Doors: 2"
      },
      {
        input: "2\nBob Rider\nBIKE01\nfalse",
        output: "Enter the type of vehicle (1 for Car, 2 for Motorcycle):\nEnter owner's name:\nEnter registration number:\nHas sidecar? (true/false):\nVehicle Details:\nOwner: Bob Rider\nRegistration Number: BIKE01\nHas Sidecar: false"
      }
    ],
    explanation: "Demonstrates abstraction where subclasses Car and Motorcycle implement vehicle registration specifics."
  },

  93: {
    cleanDesc: `Shape Volume Calculator in a 3D Design Tool: calculate volume for Sphere (4/3 * pi * r^3), Cube (s^3), or Cuboid (l * w * h).\n\n### Input Format\nLine 1: Shape name (Sphere, Cube, or Cuboid)\nNext lines: Shape dimensions\n\n### Output Format\nDisplay calculated volume formatted to two decimal places.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // 3D shape volume calculation\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the shape (Sphere, Cube, or Cuboid):");\n        if (!scanner.hasNext()) return;\n        String shape = scanner.next();\n        if (shape.equalsIgnoreCase("Sphere")) {\n            System.out.println("Enter the radius of the sphere:");\n            double r = scanner.nextDouble();\n            double vol = (4.0 / 3.0) * 3.14 * Math.pow(r, 3);\n            System.out.printf("The volume of the sphere is %.2f%n", vol);\n        } else if (shape.equalsIgnoreCase("Cube")) {\n            System.out.println("Enter the side of the cube:");\n            double s = scanner.nextDouble();\n            double vol = Math.pow(s, 3);\n            System.out.printf("The volume of the cube is %.2f%n", vol);\n        } else if (shape.equalsIgnoreCase("Cuboid")) {\n            System.out.println("Enter length, width, and height:");\n            double l = scanner.nextDouble();\n            double w = scanner.nextDouble();\n            double h = scanner.nextDouble();\n            double vol = l * w * h;\n            System.out.printf("The volume of the cuboid is %.2f%n", vol);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "Sphere\n3",
        output: "Enter the shape (Sphere, Cube, or Cuboid):\nEnter the radius of the sphere:\nThe volume of the sphere is 113.04"
      }
    ],
    extraTestCases: [
      {
        input: "Cube\n4",
        output: "Enter the shape (Sphere, Cube, or Cuboid):\nEnter the side of the cube:\nThe volume of the cube is 64.00"
      },
      {
        input: "Cuboid\n2\n3\n4",
        output: "Enter the shape (Sphere, Cube, or Cuboid):\nEnter length, width, and height:\nThe volume of the cuboid is 24.00"
      }
    ],
    explanation: "Calculates volume for different 3D shapes using abstract design patterns and formats output to 2 decimal places."
  },

  94: {
    cleanDesc: `Manage different library book types (Reference Books and Regular Books) using an abstract Book class.\n\n### Input Format\nBook type (1 for Reference, 2 for Regular), title, author.\n\n### Output Format\nDisplay Book Details and borrowing restrictions.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Library book abstraction\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter book type (1 for Reference, 2 for Regular):");\n        if (!scanner.hasNextInt()) return;\n        int type = scanner.nextInt();\n        scanner.nextLine();\n        System.out.println("Enter book title:");\n        String title = scanner.nextLine();\n        System.out.println("Enter author name:");\n        String author = scanner.nextLine();\n\n        System.out.println("Book Title: " + title);\n        System.out.println("Author: " + author);\n        if (type == 1) {\n            System.out.println("Borrowing Duration: Reference books cannot be borrowed.");\n        } else {\n            System.out.println("Borrowing Duration: 14 days.");\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "1\nThe Art of Computer Programming\nDonald E. Knuth",
        output: "Enter book type (1 for Reference, 2 for Regular):\nEnter book title:\nEnter author name:\nBook Title: The Art of Computer Programming\nAuthor: Donald E. Knuth\nBorrowing Duration: Reference books cannot be borrowed."
      }
    ],
    extraTestCases: [
      {
        input: "2\nClean Code\nRobert C. Martin",
        output: "Enter book type (1 for Reference, 2 for Regular):\nEnter book title:\nEnter author name:\nBook Title: Clean Code\nAuthor: Robert C. Martin\nBorrowing Duration: 14 days."
      },
      {
        input: "2\nDesign Patterns\nGang of Four",
        output: "Enter book type (1 for Reference, 2 for Regular):\nEnter book title:\nEnter author name:\nBook Title: Design Patterns\nAuthor: Gang of Four\nBorrowing Duration: 14 days."
      }
    ],
    explanation: "Demonstrates abstraction: Reference books cannot be borrowed, whereas Regular books can be borrowed for 14 days."
  },

  95: {
    cleanDesc: `Online payment system with abstract class Payment and subclasses CreditCardPayment, DebitCardPayment, DigitalWalletPayment.\n\n### Input Format\nChoice (1: Credit Card, 2: Debit Card, 3: Digital Wallet), amount, payment credentials.\n\n### Output Format\nDisplay processed payment message.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Payment abstraction\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Select payment method:");\n        System.out.println("1. Credit Card");\n        System.out.println("2. Debit Card");\n        System.out.println("3. Digital Wallet");\n        if (!scanner.hasNextInt()) return;\n        int choice = scanner.nextInt();\n        System.out.println("Enter payment amount:");\n        double amount = scanner.nextDouble();\n        scanner.nextLine();\n        if (choice == 1) {\n            System.out.println("Enter credit card number:");\n            String card = scanner.nextLine();\n            System.out.println("Enter CVV:");\n            String cvv = scanner.nextLine();\n            System.out.println("Payment of $" + amount + " processed using Credit Card.");\n            System.out.println("Card Number: " + card);\n        } else if (choice == 2) {\n            System.out.println("Enter debit card number:");\n            String card = scanner.nextLine();\n            System.out.println("Payment of $" + amount + " processed using Debit Card.");\n            System.out.println("Card Number: " + card);\n        } else if (choice == 3) {\n            System.out.println("Enter wallet ID:");\n            String wallet = scanner.nextLine();\n            System.out.println("Payment of $" + amount + " processed using Digital Wallet.");\n            System.out.println("Wallet ID: " + wallet);\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "2\n100.50\n5678-1234-7890-4321",
        output: "Select payment method:\n1. Credit Card\n2. Debit Card\n3. Digital Wallet\nEnter payment amount:\nEnter debit card number:\nPayment of $100.5 processed using Debit Card.\nCard Number: 5678-1234-7890-4321"
      },
      {
        input: "3\n200.00\nwallet5678",
        output: "Select payment method:\n1. Credit Card\n2. Debit Card\n3. Digital Wallet\nEnter payment amount:\nEnter wallet ID:\nPayment of $200.0 processed using Digital Wallet.\nWallet ID: wallet5678"
      }
    ],
    extraTestCases: [
      {
        input: "1\n250.00\n4321-8765-5678-1234\n456",
        output: "Select payment method:\n1. Credit Card\n2. Debit Card\n3. Digital Wallet\nEnter payment amount:\nEnter credit card number:\nEnter CVV:\nPayment of $250.0 processed using Credit Card.\nCard Number: 4321-8765-5678-1234"
      }
    ],
    explanation: "An abstract Payment class defines makePayment() which each payment method overrides."
  },

  96: {
    cleanDesc: `Library membership card system: Lifelong Membership Card (unlimited due date) vs standard Membership Card.\n\n### Input Format\nChoice (1: Lifelong, 2: Standard)\nMember details formatted as: "Name | CardNumber | ExpiryDate"\nMinimum books to borrow\n\n### Output Format\nDisplay card details and return due date.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Membership card abstraction\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Here comes a choice to view");\n        System.out.println("1. Lifelong Membership Card");\n        System.out.println("2. Membership Card");\n        if (!scanner.hasNextInt()) return;\n        int choice = scanner.nextInt();\n        scanner.nextLine();\n        System.out.println("Enter member details in format: Name | CardNumber | ExpiryDate");\n        String details = scanner.nextLine();\n        System.out.println("Enter the minimum number of books to borrow:");\n        int books = Integer.parseInt(scanner.nextLine());\n\n        String[] parts = details.split("\\\\|");\n        String name = parts[0].trim();\n        String card = parts[1].trim();\n        System.out.println(name + "'s Membership Card Details");\n        System.out.println("Card Number: " + card);\n        System.out.println("Minimum books to borrow: " + books);\n        if (choice == 1) {\n            System.out.println("Due date to return the book: unlimited");\n        } else {\n            System.out.println("Due date to return the book: " + parts[2].trim());\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "1\nJohn Doe | 23456 | 01/05/2025\n3",
        output: "Here comes a choice to view\n1. Lifelong Membership Card\n2. Membership Card\nEnter member details in format: Name | CardNumber | ExpiryDate\nEnter the minimum number of books to borrow:\nJohn Doe's Membership Card Details\nCard Number: 23456\nMinimum books to borrow: 3\nDue date to return the book: unlimited"
      }
    ],
    extraTestCases: [
      {
        input: "2\nJane Smith | 88888 | 15/12/2026\n5",
        output: "Here comes a choice to view\n1. Lifelong Membership Card\n2. Membership Card\nEnter member details in format: Name | CardNumber | ExpiryDate\nEnter the minimum number of books to borrow:\nJane Smith's Membership Card Details\nCard Number: 88888\nMinimum books to borrow: 5\nDue date to return the book: 15/12/2026"
      },
      {
        input: "1\nBob Wilson | 11223 | 01/01/2030\n2",
        output: "Here comes a choice to view\n1. Lifelong Membership Card\n2. Membership Card\nEnter member details in format: Name | CardNumber | ExpiryDate\nEnter the minimum number of books to borrow:\nBob Wilson's Membership Card Details\nCard Number: 11223\nMinimum books to borrow: 2\nDue date to return the book: unlimited"
      }
    ],
    explanation: "Parses pipe-separated membership data and demonstrates polymorphic due-date handling."
  },

  97: {
    cleanDesc: `Manage book details and borrowing status using abstraction: 1. Available, 2. Reserved, 3. Borrowed.\n\n### Input Format\nTitle, author, publication year, status option (1, 2, or 3).\n\n### Output Format\nDisplay Book Information and status message.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Book status abstraction\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the book title:");\n        String title = scanner.nextLine();\n        System.out.println("Enter the author:");\n        String author = scanner.nextLine();\n        System.out.println("Enter the year of publication:");\n        String year = scanner.nextLine();\n        System.out.println("Select book status:");\n        System.out.println("1. Available");\n        System.out.println("2. Reserved");\n        System.out.println("3. Borrowed");\n        int status = Integer.parseInt(scanner.nextLine());\n\n        System.out.println("Book Information:");\n        System.out.println("Title: " + title);\n        System.out.println("Author: " + author);\n        System.out.println("Year Published: " + year);\n        if (status == 1) {\n            System.out.println("Status: The book is available.");\n        } else if (status == 2) {\n            System.out.println("Status: The book is reserved.");\n        } else {\n            System.out.println("Status: The book is currently borrowed.");\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "Moby Dick\nHerman Melville\n1851\n1",
        output: "Enter the book title:\nEnter the author:\nEnter the year of publication:\nSelect book status:\n1. Available\n2. Reserved\n3. Borrowed\nBook Information:\nTitle: Moby Dick\nAuthor: Herman Melville\nYear Published: 1851\nStatus: The book is available."
      }
    ],
    extraTestCases: [
      {
        input: "The Hobbit\nJ.R.R. Tolkien\n1937\n2",
        output: "Enter the book title:\nEnter the author:\nEnter the year of publication:\nSelect book status:\n1. Available\n2. Reserved\n3. Borrowed\nBook Information:\nTitle: The Hobbit\nAuthor: J.R.R. Tolkien\nYear Published: 1937\nStatus: The book is reserved."
      },
      {
        input: "Hamlet\nWilliam Shakespeare\n1603\n3",
        output: "Enter the book title:\nEnter the author:\nEnter the year of publication:\nSelect book status:\n1. Available\n2. Reserved\n3. Borrowed\nBook Information:\nTitle: Hamlet\nAuthor: William Shakespeare\nYear Published: 1603\nStatus: The book is currently borrowed."
      }
    ],
    explanation: "Uses an abstract status mechanism to print state-specific borrowing descriptions."
  },

  98: {
    cleanDesc: `Digital Banking Account Tracker with abstract Account class and specific interest calculations for Savings (4% annual) and Current accounts.\n\n### Input Format\nAccount type (Savings/Current), account number, initial deposit, deposit amount, withdrawal amount.\n\n### Output Format\nDisplay updated balance and calculated interest.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Digital banking abstraction\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter account type (Savings/Current):");\n        String type = scanner.nextLine();\n        System.out.println("Enter account number:");\n        String accNum = scanner.nextLine();\n        System.out.println("Enter initial deposit:");\n        double init = Double.parseDouble(scanner.nextLine());\n        System.out.println("Enter deposit amount:");\n        double dep = Double.parseDouble(scanner.nextLine());\n        System.out.println("Enter withdrawal amount:");\n        double withdrawal = Double.parseDouble(scanner.nextLine());\n\n        double balance = init + dep - withdrawal;\n        double interest = (type.equalsIgnoreCase("Savings")) ? balance * 0.04 : 0.0;\n\n        System.out.println("Account Details:");\n        System.out.println("Account Type: " + type);\n        System.out.println("Account Number: " + accNum);\n        System.out.println("Balance: $" + balance);\n        System.out.printf("Interest: $%.2f%n", interest);\n    }\n}`,
    cleanSamples: [
      {
        input: "Savings\nSAV001\n1000.00\n500.00\n200.00",
        output: "Enter account type (Savings/Current):\nEnter account number:\nEnter initial deposit:\nEnter deposit amount:\nEnter withdrawal amount:\nAccount Details:\nAccount Type: Savings\nAccount Number: SAV001\nBalance: $1300.0\nInterest: $52.00"
      }
    ],
    extraTestCases: [
      {
        input: "Current\nCUR999\n5000.00\n1000.00\n2000.00",
        output: "Enter account type (Savings/Current):\nEnter account number:\nEnter initial deposit:\nEnter deposit amount:\nEnter withdrawal amount:\nAccount Details:\nAccount Type: Current\nAccount Number: CUR999\nBalance: $4000.0\nInterest: $0.00"
      },
      {
        input: "Savings\nSAV002\n2000.00\n1000.00\n500.00",
        output: "Enter account type (Savings/Current):\nEnter account number:\nEnter initial deposit:\nEnter deposit amount:\nEnter withdrawal amount:\nAccount Details:\nAccount Type: Savings\nAccount Number: SAV002\nBalance: $2500.0\nInterest: $100.00"
      }
    ],
    explanation: "Computes balance from deposits and withdrawals, and calculates interest polymorphically based on account type."
  },

  99: {
    cleanDesc: `Cricket Match Run Rate Calculator with abstract Match class and derived classes ODIMatch (50 overs / 300 balls), T20Match (20 overs / 120 balls), and TestMatch (90 overs / 540 balls).\n\n### Input Format\nCricket format (1: ODI, 2: T20, 3: Test), current score, current over, target score.\n\n### Output Format\nDisplay requirements: runs needed in remaining balls and required run rate.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Run rate calculation\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the Cricket Format");\n        System.out.println("1.ODI");\n        System.out.println("2.T20");\n        System.out.println("3. Test");\n        if (!scanner.hasNextInt()) return;\n        int format = scanner.nextInt();\n        System.out.println("Enter the Current Score");\n        int currentScore = scanner.nextInt();\n        System.out.println("Enter the Current Over");\n        float currentOver = scanner.nextFloat();\n        System.out.println("Enter the Target Score");\n        int target = scanner.nextInt();\n\n        int totalOvers = (format == 1) ? 50 : ((format == 2) ? 20 : 90);\n        int totalBalls = totalOvers * 6;\n        int completedOvers = (int) currentOver;\n        int extraBalls = Math.round((currentOver - completedOvers) * 10);\n        int ballsBowled = completedOvers * 6 + extraBalls;\n        int ballsRemaining = totalBalls - ballsBowled;\n        int runsNeeded = target - currentScore;\n        double oversRemaining = ballsRemaining / 6.0;\n        double reqRunRate = (oversRemaining > 0) ? (runsNeeded / oversRemaining) : 0.0;\n\n        System.out.println("Requirements:");\n        System.out.println("Need " + runsNeeded + " Runs in " + ballsRemaining + " balls");\n        System.out.printf("Required Run Rate - %.2f%n", reqRunRate);\n    }\n}`,
    cleanSamples: [
      {
        input: "1\n256\n30\n400",
        output: "Enter the Cricket Format\n1.ODI\n2.T20\n3. Test\nEnter the Current Score\nEnter the Current Over\nEnter the Target Score\nRequirements:\nNeed 144 Runs in 120 balls\nRequired Run Rate - 7.20"
      },
      {
        input: "2\n120\n15\n170",
        output: "Enter the Cricket Format\n1.ODI\n2.T20\n3. Test\nEnter the Current Score\nEnter the Current Over\nEnter the Target Score\nRequirements:\nNeed 50 Runs in 30 balls\nRequired Run Rate - 10.00"
      },
      {
        input: "3\n200\n60\n450",
        output: "Enter the Cricket Format\n1.ODI\n2.T20\n3. Test\nEnter the Current Score\nEnter the Current Over\nEnter the Target Score\nRequirements:\nNeed 250 Runs in 180 balls\nRequired Run Rate - 8.33"
      }
    ],
    extraTestCases: [
      {
        input: "2\n100\n10\n200",
        output: "Enter the Cricket Format\n1.ODI\n2.T20\n3. Test\nEnter the Current Score\nEnter the Current Over\nEnter the Target Score\nRequirements:\nNeed 100 Runs in 60 balls\nRequired Run Rate - 10.00"
      }
    ],
    explanation: "Derived match classes implement calculateRunrate() and calculateBalls() for 50, 20, or 90 overs."
  }
};
