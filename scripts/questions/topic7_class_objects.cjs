// Part 7: Q55 to Q66 (Class and Objects)
module.exports = {
  55: {
    cleanDesc: `Create an object-oriented program with a Player class to store and display player information (name, country, and skill).\n\n### Input Format\nLine 1: Player name (String)\nLine 2: Country name (String)\nLine 3: Skill (String)\n\n### Output Format\nDisplay player details as shown in the sample.`,
    starterCode: `import java.util.Scanner;\n\nclass Player {\n    private String name;\n    private String country;\n    private String skill;\n\n    // Implement constructor and getters\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        // Read inputs, instantiate Player, and display details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Player {\n    private String name;\n    private String country;\n    private String skill;\n\n    public Player(String name, String country, String skill) {\n        this.name = name;\n        this.country = country;\n        this.skill = skill;\n    }\n\n    public String getName() { return name; }\n    public String getCountry() { return country; }\n    public String getSkill() { return skill; }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the player name");\n        String name = scanner.nextLine();\n        System.out.println("Enter the country name");\n        String country = scanner.nextLine();\n        System.out.println("Enter the skill");\n        String skill = scanner.nextLine();\n\n        Player p = new Player(name, country, skill);\n        System.out.println("Player Details:");\n        System.out.println("Player Name : " + p.getName());\n        System.out.println("Country Name : " + p.getCountry());\n        System.out.println("Skill : " + p.getSkill());\n    }\n}`,
    cleanSamples: [
      {
        input: "MS Dhoni\nIndia\nAll Rounder",
        output: "Enter the player name\nEnter the country name\nEnter the skill\nPlayer Details:\nPlayer Name : MS Dhoni\nCountry Name : India\nSkill : All Rounder"
      },
      {
        input: "Virat Kohli\nIndia\nBatsman",
        output: "Enter the player name\nEnter the country name\nEnter the skill\nPlayer Details:\nPlayer Name : Virat Kohli\nCountry Name : India\nSkill : Batsman"
      }
    ],
    extraTestCases: [
      {
        input: "Jasprit Bumrah\nIndia\nBowler",
        output: "Enter the player name\nEnter the country name\nEnter the skill\nPlayer Details:\nPlayer Name : Jasprit Bumrah\nCountry Name : India\nSkill : Bowler"
      },
      {
        input: "Ben Stokes\nEngland\nAll Rounder",
        output: "Enter the player name\nEnter the country name\nEnter the skill\nPlayer Details:\nPlayer Name : Ben Stokes\nCountry Name : England\nSkill : All Rounder"
      }
    ],
    explanation: "Define the Player class with private fields and getter methods. In Main, prompt for each field, construct a Player object, and print the formatted details."
  },

  56: {
    cleanDesc: `Create a Sports Event Venue Management System with a Venue class storing name and city.\n\n### Input Format\nLine 1: Venue name (String)\nLine 2: City name (String)\n\n### Output Format\nDisplay venue details as shown in the sample.`,
    starterCode: `import java.util.Scanner;\n\nclass Venue {\n    private String name;\n    private String city;\n    // Implement constructor and getters\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        // Read inputs, instantiate Venue, and display details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Venue {\n    private String name;\n    private String city;\n\n    public Venue(String name, String city) {\n        this.name = name;\n        this.city = city;\n    }\n\n    public String getName() { return name; }\n    public String getCity() { return city; }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the venue name");\n        String name = scanner.nextLine();\n        System.out.println("Enter the city name");\n        String city = scanner.nextLine();\n\n        Venue venue = new Venue(name, city);\n        System.out.println("Venue Details");\n        System.out.println("Venue Name : " + venue.getName());\n        System.out.println("City Name : " + venue.getCity());\n    }\n}`,
    cleanSamples: [
      {
        input: "M. A. Chidambaram Stadium\nChennai",
        output: "Enter the venue name\nEnter the city name\nVenue Details\nVenue Name : M. A. Chidambaram Stadium\nCity Name : Chennai"
      },
      {
        input: "Eden Gardens\nKolkata",
        output: "Enter the venue name\nEnter the city name\nVenue Details\nVenue Name : Eden Gardens\nCity Name : Kolkata"
      }
    ],
    extraTestCases: [
      {
        input: "Wankhede Stadium\nMumbai",
        output: "Enter the venue name\nEnter the city name\nVenue Details\nVenue Name : Wankhede Stadium\nCity Name : Mumbai"
      },
      {
        input: "Lords\nLondon",
        output: "Enter the venue name\nEnter the city name\nVenue Details\nVenue Name : Lords\nCity Name : London"
      }
    ],
    explanation: "Encapsulate venue information within a Venue class and print the details in the specified format."
  },

  57: {
    cleanDesc: `Develop a Cricket Match Delivery Tracker system recording over, ball, runs, batsman name, bowler name, and nonStriker name.\n\n### Input Format\n6 lines of input representing over, ball, runs, batsman, bowler, and nonStriker.\n\n### Output Format\nDisplay delivery details.`,
    starterCode: `import java.util.Scanner;\n\nclass Delivery {\n    // Define fields and getters\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        // Implement logic\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Delivery {\n    private long over;\n    private long ball;\n    private long runs;\n    private String batsman;\n    private String bowler;\n    private String nonStriker;\n\n    public Delivery(long over, long ball, long runs, String batsman, String bowler, String nonStriker) {\n        this.over = over;\n        this.ball = ball;\n        this.runs = runs;\n        this.batsman = batsman;\n        this.bowler = bowler;\n        this.nonStriker = nonStriker;\n    }\n\n    public void displayDeliveryDetails() {\n        System.out.println("Delivery Details :");\n        System.out.println("Over : " + over);\n        System.out.println("Ball : " + ball);\n        System.out.println("Runs : " + runs);\n        System.out.println("Batsman : " + batsman);\n        System.out.println("Bowler : " + bowler);\n        System.out.println("NonStriker : " + nonStriker);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the over");\n        long over = Long.parseLong(scanner.nextLine());\n        System.out.println("Enter the ball");\n        long ball = Long.parseLong(scanner.nextLine());\n        System.out.println("Enter the runs");\n        long runs = Long.parseLong(scanner.nextLine());\n        System.out.println("Enter the batsman name");\n        String batsman = scanner.nextLine();\n        System.out.println("Enter the bowler name");\n        String bowler = scanner.nextLine();\n        System.out.println("Enter the nonStriker name");\n        String nonStriker = scanner.nextLine();\n\n        Delivery d = new Delivery(over, ball, runs, batsman, bowler, nonStriker);\n        d.displayDeliveryDetails();\n    }\n}`,
    cleanSamples: [
      {
        input: "1\n1\n0\nVirat Kohli\nJasprit Bumrah\nRohit Sharma",
        output: "Enter the over\nEnter the ball\nEnter the runs\nEnter the batsman name\nEnter the bowler name\nEnter the nonStriker name\nDelivery Details :\nOver : 1\nBall : 1\nRuns : 0\nBatsman : Virat Kohli\nBowler : Jasprit Bumrah\nNonStriker : Rohit Sharma"
      }
    ],
    extraTestCases: [
      {
        input: "2\n3\n6\nRohit Sharma\nMitchell Starc\nKL Rahul",
        output: "Enter the over\nEnter the ball\nEnter the runs\nEnter the batsman name\nEnter the bowler name\nEnter the nonStriker name\nDelivery Details :\nOver : 2\nBall : 3\nRuns : 6\nBatsman : Rohit Sharma\nBowler : Mitchell Starc\nNonStriker : KL Rahul"
      },
      {
        input: "20\n6\n4\nMS Dhoni\nLasith Malinga\nRavindra Jadeja",
        output: "Enter the over\nEnter the ball\nEnter the runs\nEnter the batsman name\nEnter the bowler name\nEnter the nonStriker name\nDelivery Details :\nOver : 20\nBall : 6\nRuns : 4\nBatsman : MS Dhoni\nBowler : Lasith Malinga\nNonStriker : Ravindra Jadeja"
      }
    ],
    explanation: "Read six inputs corresponding to delivery attributes, initialize a Delivery object, and invoke displayDeliveryDetails() to print the information."
  },

  58: {
    cleanDesc: `Develop a Cricket Match Score Tracker application tracking innings number, batting team, and runs scored.\n\n### Input Format\nLine 1: Innings number (e.g. Firstinnings)\nLine 2: Batting team name (String)\nLine 3: Runs scored (long)\n\n### Output Format\nDisplay innings details as shown in the sample.`,
    starterCode: `import java.util.Scanner;\n\nclass Innings {\n    // Fields and methods\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read input and display\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Innings {\n    private String number;\n    private String battingTeam;\n    private long runs;\n\n    public Innings(String number, String battingTeam, long runs) {\n        this.number = number;\n        this.battingTeam = battingTeam;\n        this.runs = runs;\n    }\n\n    public void displayInningsDetails() {\n        System.out.println("Innings Details :");\n        System.out.println("Innings number : " + number);\n        System.out.println("BattingTeam : " + battingTeam);\n        System.out.println("Runs scored : " + runs);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the innings number");\n        String number = scanner.nextLine();\n        System.out.println("Enter the BattingTeam");\n        String battingTeam = scanner.nextLine();\n        System.out.println("Enter the runs scored");\n        long runs = Long.parseLong(scanner.nextLine());\n\n        Innings innings = new Innings(number, battingTeam, runs);\n        innings.displayInningsDetails();\n    }\n}`,
    cleanSamples: [
      {
        input: "Firstinnings\nCSK\n200",
        output: "Enter the innings number\nEnter the BattingTeam\nEnter the runs scored\nInnings Details :\nInnings number : Firstinnings\nBattingTeam : CSK\nRuns scored : 200"
      }
    ],
    extraTestCases: [
      {
        input: "Secondinnings\nMI\n185",
        output: "Enter the innings number\nEnter the BattingTeam\nEnter the runs scored\nInnings Details :\nInnings number : Secondinnings\nBattingTeam : MI\nRuns scored : 185"
      },
      {
        input: "SuperOver\nRCB\n15",
        output: "Enter the innings number\nEnter the BattingTeam\nEnter the runs scored\nInnings Details :\nInnings number : SuperOver\nBattingTeam : RCB\nRuns scored : 15"
      }
    ],
    explanation: "Read the three innings parameters, instantiate the Innings class, and call displayInningsDetails() to format the result."
  },

  59: {
    cleanDesc: `Develop a Cricket Player Information Tracker that parses a single comma-separated line containing player name, country, and skill.\n\n### Input Format\nA single comma-separated string: "name,country,skill"\n\n### Output Format\nDisplay parsed player details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        // Parse comma-separated input\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the player details");\n        if (!scanner.hasNextLine()) return;\n        String line = scanner.nextLine();\n        String[] parts = line.split(",");\n        if (parts.length >= 3) {\n            System.out.println("Player Details");\n            System.out.println("Player Name : " + parts[0].trim());\n            System.out.println("Country Name : " + parts[1].trim());\n            System.out.println("Skill : " + parts[2].trim());\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "Virat Kohli,India,Batsman",
        output: "Enter the player details\nPlayer Details\nPlayer Name : Virat Kohli\nCountry Name : India\nSkill : Batsman"
      }
    ],
    extraTestCases: [
      {
        input: "Steve Smith,Australia,Batsman",
        output: "Enter the player details\nPlayer Details\nPlayer Name : Steve Smith\nCountry Name : Australia\nSkill : Batsman"
      },
      {
        input: "Rashid Khan,Afghanistan,Bowler",
        output: "Enter the player details\nPlayer Details\nPlayer Name : Rashid Khan\nCountry Name : Afghanistan\nSkill : Bowler"
      }
    ],
    explanation: "Prompt for player details, split the input line using comma as delimiter, and display the formatted output."
  },

  60: {
    cleanDesc: `Develop a Sports Venue Information System that parses a comma-separated string of venue name and city.\n\n### Input Format\nA single comma-separated string: "venueName,city"\n\n### Output Format\nDisplay parsed venue details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        // Parse comma-separated venue details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the venue details");\n        if (!scanner.hasNextLine()) return;\n        String line = scanner.nextLine();\n        String[] parts = line.split(",");\n        if (parts.length >= 2) {\n            System.out.println("Venue Details");\n            System.out.println("Venue Name : " + parts[0].trim());\n            System.out.println("City Name : " + parts[1].trim());\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "Wankhede Stadium,Mumbai",
        output: "Enter the venue details\nVenue Details\nVenue Name : Wankhede Stadium\nCity Name : Mumbai"
      }
    ],
    extraTestCases: [
      {
        input: "Chinnaswamy Stadium,Bangalore",
        output: "Enter the venue details\nVenue Details\nVenue Name : Chinnaswamy Stadium\nCity Name : Bangalore"
      },
      {
        input: "Melbourne Cricket Ground,Melbourne",
        output: "Enter the venue details\nVenue Details\nVenue Name : Melbourne Cricket Ground\nCity Name : Melbourne"
      }
    ],
    explanation: "Split the comma-separated venue line into venue name and city, then format and output."
  },

  61: {
    cleanDesc: `Create a Delivery class and display delivery details in the format: Over: X, Ball: Y, Runs: Z, Batsman: B, Bowler: BW, NonStriker: NS.\n\n### Input Format\n6 lines of input representing over, ball, runs, batsman, bowler, and nonStriker.\n\n### Output Format\nDisplay delivery details.`,
    starterCode: `import java.util.Scanner;\n\nclass Delivery {\n    // Delivery details\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read and display\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Delivery {\n    private long over;\n    private long ball;\n    private long runs;\n    private String batsman;\n    private String bowler;\n    private String nonStriker;\n\n    public Delivery(long over, long ball, long runs, String batsman, String bowler, String nonStriker) {\n        this.over = over;\n        this.ball = ball;\n        this.runs = runs;\n        this.batsman = batsman;\n        this.bowler = bowler;\n        this.nonStriker = nonStriker;\n    }\n\n    public void displayDetails() {\n        System.out.println("Over: " + over);\n        System.out.println("Ball: " + ball);\n        System.out.println("Runs: " + runs);\n        System.out.println("Batsman: " + batsman);\n        System.out.println("Bowler: " + bowler);\n        System.out.println("NonStriker: " + nonStriker);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the over");\n        long over = Long.parseLong(scanner.nextLine());\n        System.out.println("Enter the ball");\n        long ball = Long.parseLong(scanner.nextLine());\n        System.out.println("Enter the runs");\n        long runs = Long.parseLong(scanner.nextLine());\n        System.out.println("Enter the batsman name");\n        String batsman = scanner.nextLine();\n        System.out.println("Enter the bowler name");\n        String bowler = scanner.nextLine();\n        System.out.println("Enter the nonStriker name");\n        String nonStriker = scanner.nextLine();\n\n        Delivery d = new Delivery(over, ball, runs, batsman, bowler, nonStriker);\n        d.displayDetails();\n    }\n}`,
    cleanSamples: [
      {
        input: "1\n1\n4\nMS Dhoni\nDale Steyn\nSuresh Raina",
        output: "Enter the over\nEnter the ball\nEnter the runs\nEnter the batsman name\nEnter the bowler name\nEnter the nonStriker name\nOver: 1\nBall: 1\nRuns: 4\nBatsman: MS Dhoni\nBowler: Dale Steyn\nNonStriker: Suresh Raina"
      }
    ],
    extraTestCases: [
      {
        input: "5\n2\n1\nDavid Warner\nBhuvneshwar Kumar\nKane Williamson",
        output: "Enter the over\nEnter the ball\nEnter the runs\nEnter the batsman name\nEnter the bowler name\nEnter the nonStriker name\nOver: 5\nBall: 2\nRuns: 1\nBatsman: David Warner\nBowler: Bhuvneshwar Kumar\nNonStriker: Kane Williamson"
      },
      {
        input: "19\n6\n6\nHardik Pandya\nPat Cummins\nRavindra Jadeja",
        output: "Enter the over\nEnter the ball\nEnter the runs\nEnter the batsman name\nEnter the bowler name\nEnter the nonStriker name\nOver: 19\nBall: 6\nRuns: 6\nBatsman: Hardik Pandya\nBowler: Pat Cummins\nNonStriker: Ravindra Jadeja"
      }
    ],
    explanation: "Read the 6 lines of delivery details and print using formatted labels without spaces before colons."
  },

  62: {
    cleanDesc: `Manage team details formatted as: "team#coach#location#players". The captain is considered to be the first player listed.\n\n### Input Format\nA single string with 4 #-separated parts.\n\n### Output Format\nDisplay parsed team, coach, location, players, and captain.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        // Parse team details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the team details");\n        if (!scanner.hasNextLine()) return;\n        String line = scanner.nextLine().trim();\n        String[] parts = line.split("#");\n        if (parts.length >= 4) {\n            System.out.println("Team: " + parts[0].trim());\n            System.out.println("Coach: " + parts[1].trim());\n            System.out.println("Location: " + parts[2].trim());\n            System.out.println("Players: " + parts[3].trim());\n            String[] players = parts[3].split(",");\n            System.out.println("Captain: " + players[0].trim());\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "CSK#Stephen Fleming#Chennai#MS Dhoni, Ashwin, Raina",
        output: "Enter the team details\nTeam: CSK\nCoach: Stephen Fleming\nLocation: Chennai\nPlayers: MS Dhoni, Ashwin, Raina\nCaptain: MS Dhoni"
      }
    ],
    extraTestCases: [
      {
        input: "MI#Mahela Jayawardene#Mumbai#Rohit Sharma, Bumrah, Pollard",
        output: "Enter the team details\nTeam: MI\nCoach: Mahela Jayawardene\nLocation: Mumbai\nPlayers: Rohit Sharma, Bumrah, Pollard\nCaptain: Rohit Sharma"
      },
      {
        input: "RCB#Andy Flower#Bangalore#Faf du Plessis, Kohli, Maxwell",
        output: "Enter the team details\nTeam: RCB\nCoach: Andy Flower\nLocation: Bangalore\nPlayers: Faf du Plessis, Kohli, Maxwell\nCaptain: Faf du Plessis"
      }
    ],
    explanation: "Split the input string by '#' to obtain team, coach, location, and players string. Then split players by comma to get the captain."
  },

  63: {
    cleanDesc: `Capture laptop specifications including brand, processor, OS, processor range (in bit), and RAM size (in GB).\n\n### Input Format\n5 lines representing brand, processor, OS, processor range, and RAM size.\n\n### Output Format\nDisplay formatted laptop details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read laptop specifications\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the brand of the laptop:");\n        String brand = scanner.nextLine();\n        System.out.println("Enter the processor of the laptop:");\n        String processor = scanner.nextLine();\n        System.out.println("Enter the OS of the laptop:");\n        String os = scanner.nextLine();\n        System.out.println("Enter the processor range of the laptop:");\n        String range = scanner.nextLine();\n        System.out.println("Enter the ram size of the laptop:");\n        String ram = scanner.nextLine();\n\n        System.out.println("Laptop Details:");\n        System.out.println("Laptop Brand: " + brand);\n        System.out.println("Processor Name: " + processor);\n        System.out.println("OS: " + os);\n        System.out.println("Processor Range: " + range + " bit");\n        System.out.println("Ram: " + ram + " GB");\n    }\n}`,
    cleanSamples: [
      {
        input: "Dell\nIntel Core i5-5675C\nWindows\n64\n8",
        output: "Enter the brand of the laptop:\nEnter the processor of the laptop:\nEnter the OS of the laptop:\nEnter the processor range of the laptop:\nEnter the ram size of the laptop:\nLaptop Details:\nLaptop Brand: Dell\nProcessor Name: Intel Core i5-5675C\nOS: Windows\nProcessor Range: 64 bit\nRam: 8 GB"
      }
    ],
    extraTestCases: [
      {
        input: "Apple\nM3 Max\nmacOS\n64\n36",
        output: "Enter the brand of the laptop:\nEnter the processor of the laptop:\nEnter the OS of the laptop:\nEnter the processor range of the laptop:\nEnter the ram size of the laptop:\nLaptop Details:\nLaptop Brand: Apple\nProcessor Name: M3 Max\nOS: macOS\nProcessor Range: 64 bit\nRam: 36 GB"
      },
      {
        input: "Lenovo\nRyzen 7\nLinux\n64\n16",
        output: "Enter the brand of the laptop:\nEnter the processor of the laptop:\nEnter the OS of the laptop:\nEnter the processor range of the laptop:\nEnter the ram size of the laptop:\nLaptop Details:\nLaptop Brand: Lenovo\nProcessor Name: Ryzen 7\nOS: Linux\nProcessor Range: 64 bit\nRam: 16 GB"
      }
    ],
    explanation: "Read each laptop parameter and output with appropriate unit suffixes ('bit' and 'GB')."
  },

  64: {
    cleanDesc: `A car dealership management system stores brand, model, year, price, and engine capacity.\n\n### Input Format\n5 lines representing brand, model, year, price, and engine capacity.\n\n### Output Format\nDisplay car details formatted with $ and L units.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read car attributes\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the brand of the car:");\n        String brand = scanner.nextLine();\n        System.out.println("Enter the model of the car:");\n        String model = scanner.nextLine();\n        System.out.println("Enter the year of manufacture:");\n        String year = scanner.nextLine();\n        System.out.println("Enter the price of the car:");\n        double price = Double.parseDouble(scanner.nextLine());\n        System.out.println("Enter the engine capacity of the car:");\n        double capacity = Double.parseDouble(scanner.nextLine());\n\n        System.out.println("Car Details:");\n        System.out.println("Brand: " + brand);\n        System.out.println("Model: " + model);\n        System.out.println("Year: " + year);\n        System.out.println("Price: $" + price);\n        System.out.println("Engine Capacity: " + capacity + " L");\n    }\n}`,
    cleanSamples: [
      {
        input: "Toyota\nCamry\n2020\n30000.50\n2.5",
        output: "Enter the brand of the car:\nEnter the model of the car:\nEnter the year of manufacture:\nEnter the price of the car:\nEnter the engine capacity of the car:\nCar Details:\nBrand: Toyota\nModel: Camry\nYear: 2020\nPrice: $30000.5\nEngine Capacity: 2.5 L"
      }
    ],
    extraTestCases: [
      {
        input: "Honda\nCivic\n2022\n25000\n2.0",
        output: "Enter the brand of the car:\nEnter the model of the car:\nEnter the year of manufacture:\nEnter the price of the car:\nEnter the engine capacity of the car:\nCar Details:\nBrand: Honda\nModel: Civic\nYear: 2022\nPrice: $25000.0\nEngine Capacity: 2.0 L"
      },
      {
        input: "Tesla\nModel 3\n2024\n45000\n0.0",
        output: "Enter the brand of the car:\nEnter the model of the car:\nEnter the year of manufacture:\nEnter the price of the car:\nEnter the engine capacity of the car:\nCar Details:\nBrand: Tesla\nModel: Model 3\nYear: 2024\nPrice: $45000.0\nEngine Capacity: 0.0 L"
      }
    ],
    explanation: "Read car attributes, parse numbers for price and engine capacity, and format the output with '$' and 'L'."
  },

  65: {
    cleanDesc: `Manage scores for two innings in a cricket match.\n\n### Input Format\n4 lines representing Innings 1 team, runs, Innings 2 team, runs.\n\n### Output Format\nDisplay details for both innings.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read 2 innings details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the values for Innings 1");\n        System.out.println("Enter the BattingTeam");\n        String team1 = scanner.nextLine();\n        System.out.println("Enter the runs scored");\n        long runs1 = Long.parseLong(scanner.nextLine());\n\n        System.out.println("Enter the values for Innings 2");\n        System.out.println("Enter the BattingTeam");\n        String team2 = scanner.nextLine();\n        System.out.println("Enter the runs scored");\n        long runs2 = Long.parseLong(scanner.nextLine());\n\n        System.out.println("Innings 1 Details");\n        System.out.println("BattingTeam: " + team1);\n        System.out.println("Runs scored: " + runs1);\n        System.out.println("Innings 2 Details");\n        System.out.println("BattingTeam: " + team2);\n        System.out.println("Runs scored: " + runs2);\n    }\n}`,
    cleanSamples: [
      {
        input: "MI\n180\nKKR\n175",
        output: "Enter the values for Innings 1\nEnter the BattingTeam\nEnter the runs scored\nEnter the values for Innings 2\nEnter the BattingTeam\nEnter the runs scored\nInnings 1 Details\nBattingTeam: MI\nRuns scored: 180\nInnings 2 Details\nBattingTeam: KKR\nRuns scored: 175"
      }
    ],
    extraTestCases: [
      {
        input: "CSK\n210\nDC\n190",
        output: "Enter the values for Innings 1\nEnter the BattingTeam\nEnter the runs scored\nEnter the values for Innings 2\nEnter the BattingTeam\nEnter the runs scored\nInnings 1 Details\nBattingTeam: CSK\nRuns scored: 210\nInnings 2 Details\nBattingTeam: DC\nRuns scored: 190"
      },
      {
        input: "India\n350\nAustralia\n320",
        output: "Enter the values for Innings 1\nEnter the BattingTeam\nEnter the runs scored\nEnter the values for Innings 2\nEnter the BattingTeam\nEnter the runs scored\nInnings 1 Details\nBattingTeam: India\nRuns scored: 350\nInnings 2 Details\nBattingTeam: Australia\nRuns scored: 320"
      }
    ],
    explanation: "Read the batting team and runs scored for both innings with corresponding prompts, then display summary reports for both."
  },

  66: {
    cleanDesc: `Track multiple wickets in a cricket match from comma-separated inputs (over,ball,wicketType,playerName,bowlerName).\n\n### Input Format\nLine 1: N (number of wickets)\nNext N lines: comma-separated wicket information\n\n### Output Format\nDisplay all wicket details under the header "Wicket Details".`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read wickets and display\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the number of wickets");\n        if (!scanner.hasNextInt()) return;\n        int n = scanner.nextInt();\n        scanner.nextLine(); // consume newline\n        String[] lines = new String[n];\n        for (int i = 0; i < n; i++) {\n            System.out.println("Enter the details of wicket " + (i + 1));\n            lines[i] = scanner.nextLine();\n        }\n        System.out.println("Wicket Details");\n        for (int i = 0; i < n; i++) {\n            String[] parts = lines[i].split(",");\n            if (parts.length >= 5) {\n                System.out.println("Over: " + parts[0].trim());\n                System.out.println("Ball: " + parts[1].trim());\n                System.out.println("Wicket Type: " + parts[2].trim());\n                System.out.println("Player Name: " + parts[3].trim());\n                System.out.println("Bowler Name: " + parts[4].trim());\n            }\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "3\n5,2,LBW,Gautam Gambir,Aswin\n6,6,Bowled,Brad Hogg,Dwayne Bravo\n7,3,Stumped,Robin Uthappa,Ravindra Jadeja",
        output: "Enter the number of wickets\nEnter the details of wicket 1\nEnter the details of wicket 2\nEnter the details of wicket 3\nWicket Details\nOver: 5\nBall: 2\nWicket Type: LBW\nPlayer Name: Gautam Gambir\nBowler Name: Aswin\nOver: 6\nBall: 6\nWicket Type: Bowled\nPlayer Name: Brad Hogg\nBowler Name: Dwayne Bravo\nOver: 7\nBall: 3\nWicket Type: Stumped\nPlayer Name: Robin Uthappa\nBowler Name: Ravindra Jadeja"
      }
    ],
    extraTestCases: [
      {
        input: "1\n1,1,Caught,Rohit Sharma,Trent Boult",
        output: "Enter the number of wickets\nEnter the details of wicket 1\nWicket Details\nOver: 1\nBall: 1\nWicket Type: Caught\nPlayer Name: Rohit Sharma\nBowler Name: Trent Boult"
      },
      {
        input: "2\n10,4,Run Out,Virat Kohli,Pat Cummins\n12,1,Bowled,KL Rahul,Mitchell Starc",
        output: "Enter the number of wickets\nEnter the details of wicket 1\nEnter the details of wicket 2\nWicket Details\nOver: 10\nBall: 4\nWicket Type: Run Out\nPlayer Name: Virat Kohli\nBowler Name: Pat Cummins\nOver: 12\nBall: 1\nWicket Type: Bowled\nPlayer Name: KL Rahul\nBowler Name: Mitchell Starc"
      }
    ],
    explanation: "Prompt for the number of wickets N, read N CSV lines representing wicket events, and output the structured details for each."
  }
};
