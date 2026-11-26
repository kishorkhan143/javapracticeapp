// Part 9: Q77 to Q83 (Inheritance)
module.exports = {
  77: {
    cleanDesc: `Manage cricket player details using inheritance. Base class Player has name, team, and age. Subclass Bowler extends Player with wickets taken and bowling average.\n\n### Input Format\n5 lines: Name, team, age, wickets, bowling average.\n\n### Output Format\nDisplay Player Details and Bowler Details.`,
    starterCode: `import java.util.Scanner;\n\nclass Player {\n    // Base player fields\n}\n\nclass Bowler extends Player {\n    // Subclass fields\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Read and display bowler\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Player {\n    protected String name;\n    protected String team;\n    protected int age;\n    public Player(String name, String team, int age) {\n        this.name = name;\n        this.team = team;\n        this.age = age;\n    }\n    public void displayPlayer() {\n        System.out.println("Player Details:");\n        System.out.println("Name: " + name);\n        System.out.println("Team: " + team);\n        System.out.println("Age: " + age);\n    }\n}\n\nclass Bowler extends Player {\n    private int wickets;\n    private double average;\n    public Bowler(String name, String team, int age, int wickets, double average) {\n        super(name, team, age);\n        this.wickets = wickets;\n        this.average = average;\n    }\n    public void displayBowler() {\n        displayPlayer();\n        System.out.println("Bowler Details:");\n        System.out.println("Wickets Taken: " + wickets);\n        System.out.println("Bowling Average: " + average);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the player's name:");\n        String name = scanner.nextLine();\n        System.out.println("Enter the player's team:");\n        String team = scanner.nextLine();\n        System.out.println("Enter the player's age:");\n        int age = Integer.parseInt(scanner.nextLine());\n        System.out.println("Enter the number of wickets taken:");\n        int wickets = Integer.parseInt(scanner.nextLine());\n        System.out.println("Enter the bowling average:");\n        double avg = Double.parseDouble(scanner.nextLine());\n\n        Bowler b = new Bowler(name, team, age, wickets, avg);\n        b.displayBowler();\n    }\n}`,
    cleanSamples: [
      {
        input: "Jasprit Bumrah\nIndia\n29\n300\n24.5",
        output: "Enter the player's name:\nEnter the player's team:\nEnter the player's age:\nEnter the number of wickets taken:\nEnter the bowling average:\nPlayer Details:\nName: Jasprit Bumrah\nTeam: India\nAge: 29\nBowler Details:\nWickets Taken: 300\nBowling Average: 24.5"
      }
    ],
    extraTestCases: [
      {
        input: "Mitchell Starc\nAustralia\n34\n350\n26.2",
        output: "Enter the player's name:\nEnter the player's team:\nEnter the player's age:\nEnter the number of wickets taken:\nEnter the bowling average:\nPlayer Details:\nName: Mitchell Starc\nTeam: Australia\nAge: 34\nBowler Details:\nWickets Taken: 350\nBowling Average: 26.2"
      },
      {
        input: "Trent Boult\nNew Zealand\n33\n310\n25.8",
        output: "Enter the player's name:\nEnter the player's team:\nEnter the player's age:\nEnter the number of wickets taken:\nEnter the bowling average:\nPlayer Details:\nName: Trent Boult\nTeam: New Zealand\nAge: 33\nBowler Details:\nWickets Taken: 310\nBowling Average: 25.8"
      }
    ],
    explanation: "Subclass Bowler inherits common player attributes from Player via super() and adds wickets and bowling average."
  },

  78: {
    cleanDesc: `Maintain university student details with inheritance. Base class Student holds name, ID, and department. Subclass GraduateStudent adds thesis topic.\n\n### Input Format\n4 lines: student name, ID, department, thesis topic.\n\n### Output Format\nDisplay Student Details and Graduate Student Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Graduate student details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Student {\n    protected String name;\n    protected String id;\n    protected String department;\n    public Student(String name, String id, String department) {\n        this.name = name;\n        this.id = id;\n        this.department = department;\n    }\n}\n\nclass GraduateStudent extends Student {\n    private String thesisTopic;\n    public GraduateStudent(String name, String id, String department, String thesisTopic) {\n        super(name, id, department);\n        this.thesisTopic = thesisTopic;\n    }\n    public void display() {\n        System.out.println("Student Details:");\n        System.out.println("Name: " + name);\n        System.out.println("ID: " + id);\n        System.out.println("Department: " + department);\n        System.out.println("Graduate Student Details:");\n        System.out.println("Thesis Topic: " + thesisTopic);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the student's name:");\n        String name = scanner.nextLine();\n        System.out.println("Enter the student ID:");\n        String id = scanner.nextLine();\n        System.out.println("Enter the student's department:");\n        String dept = scanner.nextLine();\n        System.out.println("Enter the thesis topic:");\n        String thesis = scanner.nextLine();\n\n        GraduateStudent gs = new GraduateStudent(name, id, dept, thesis);\n        gs.display();\n    }\n}`,
    cleanSamples: [
      {
        input: "John Doe\n10001\nBiology\nGenetics and Evolution",
        output: "Enter the student's name:\nEnter the student ID:\nEnter the student's department:\nEnter the thesis topic:\nStudent Details:\nName: John Doe\nID: 10001\nDepartment: Biology\nGraduate Student Details:\nThesis Topic: Genetics and Evolution"
      }
    ],
    extraTestCases: [
      {
        input: "Alice Smith\n20002\nComputer Science\nDeep Learning Optimization",
        output: "Enter the student's name:\nEnter the student ID:\nEnter the student's department:\nEnter the thesis topic:\nStudent Details:\nName: Alice Smith\nID: 20002\nDepartment: Computer Science\nGraduate Student Details:\nThesis Topic: Deep Learning Optimization"
      },
      {
        input: "Bob Miller\n30003\nPhysics\nQuantum Computing",
        output: "Enter the student's name:\nEnter the student ID:\nEnter the student's department:\nEnter the thesis topic:\nStudent Details:\nName: Bob Miller\nID: 30003\nDepartment: Physics\nGraduate Student Details:\nThesis Topic: Quantum Computing"
      }
    ],
    explanation: "GraduateStudent extends Student, invoking super(name, id, department) and adding thesisTopic display."
  },

  79: {
    cleanDesc: `Vehicle fleet management: Base class Vehicle (make, model, year), subclass Car extends Vehicle (numberOfDoors, fuelType).\n\n### Input Format\n5 lines: make, model, year, doors, fuel type.\n\n### Output Format\nDisplay Vehicle Details and Car Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Vehicle and Car details\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Vehicle {\n    protected String make;\n    protected String model;\n    protected int year;\n    public Vehicle(String make, String model, int year) {\n        this.make = make;\n        this.model = model;\n        this.year = year;\n    }\n    public void displayVehicleInfo() {\n        System.out.println("Vehicle Details:");\n        System.out.println("Make: " + make);\n        System.out.println("Model: " + model);\n        System.out.println("Year: " + year);\n    }\n}\n\nclass Car extends Vehicle {\n    private int numberOfDoors;\n    private String fuelType;\n    public Car(String make, String model, int year, int numberOfDoors, String fuelType) {\n        super(make, model, year);\n        this.numberOfDoors = numberOfDoors;\n        this.fuelType = fuelType;\n    }\n    public void displayCarInfo() {\n        displayVehicleInfo();\n        System.out.println("Car Details:");\n        System.out.println("Number of Doors: " + numberOfDoors);\n        System.out.println("Fuel Type: " + fuelType);\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the make of the vehicle:");\n        String make = scanner.nextLine();\n        System.out.println("Enter the model of the vehicle:");\n        String model = scanner.nextLine();\n        System.out.println("Enter the manufacturing year:");\n        int year = Integer.parseInt(scanner.nextLine());\n        System.out.println("Enter the number of doors:");\n        int doors = Integer.parseInt(scanner.nextLine());\n        System.out.println("Enter the fuel type:");\n        String fuel = scanner.nextLine();\n\n        Car car = new Car(make, model, year, doors, fuel);\n        car.displayCarInfo();\n    }\n}`,
    cleanSamples: [
      {
        input: "Toyota\nCorolla\n2020\n4\ngasoline",
        output: "Enter the make of the vehicle:\nEnter the model of the vehicle:\nEnter the manufacturing year:\nEnter the number of doors:\nEnter the fuel type:\nVehicle Details:\nMake: Toyota\nModel: Corolla\nYear: 2020\nCar Details:\nNumber of Doors: 4\nFuel Type: gasoline"
      }
    ],
    extraTestCases: [
      {
        input: "Honda\nCivic\n2023\n4\nhybrid",
        output: "Enter the make of the vehicle:\nEnter the model of the vehicle:\nEnter the manufacturing year:\nEnter the number of doors:\nEnter the fuel type:\nVehicle Details:\nMake: Honda\nModel: Civic\nYear: 2023\nCar Details:\nNumber of Doors: 4\nFuel Type: hybrid"
      },
      {
        input: "Ford\nMustang\n2021\n2\ngasoline",
        output: "Enter the make of the vehicle:\nEnter the model of the vehicle:\nEnter the manufacturing year:\nEnter the number of doors:\nEnter the fuel type:\nVehicle Details:\nMake: Ford\nModel: Mustang\nYear: 2021\nCar Details:\nNumber of Doors: 2\nFuel Type: gasoline"
      }
    ],
    explanation: "Car extends Vehicle and inherits make, model, and year while adding doors and fuel type attributes."
  },

  80: {
    cleanDesc: `Multilevel inheritance: Player -> Bowler -> FastBowler (adding average speed in km/h).\n\n### Input Format\n6 lines: name, team, age, wickets, bowling average, average speed.\n\n### Output Format\nDisplay Player Details, Bowler Details, and Fast Bowler Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Multilevel inheritance bowler\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\nclass Player {\n    protected String name;\n    protected String team;\n    protected int age;\n    public Player(String name, String team, int age) {\n        this.name = name;\n        this.team = team;\n        this.age = age;\n    }\n    public void displayPlayer() {\n        System.out.println("Player Details:");\n        System.out.println("Name: " + name);\n        System.out.println("Team: " + team);\n        System.out.println("Age: " + age);\n    }\n}\n\nclass Bowler extends Player {\n    protected int wickets;\n    protected double average;\n    public Bowler(String name, String team, int age, int wickets, double average) {\n        super(name, team, age);\n        this.wickets = wickets;\n        this.average = average;\n    }\n    public void displayBowler() {\n        displayPlayer();\n        System.out.println("Bowler Details:");\n        System.out.println("Wickets Taken: " + wickets);\n        System.out.println("Bowling Average: " + average);\n    }\n}\n\nclass FastBowler extends Bowler {\n    private int speed;\n    public FastBowler(String name, String team, int age, int wickets, double average, int speed) {\n        super(name, team, age, wickets, average);\n        this.speed = speed;\n    }\n    public void displayFastBowler() {\n        displayBowler();\n        System.out.println("Fast Bowler Details:");\n        System.out.println("Average Speed: " + speed + " km/h");\n    }\n}\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter the player's name:");\n        String name = scanner.nextLine();\n        System.out.println("Enter the player's team:");\n        String team = scanner.nextLine();\n        System.out.println("Enter the player's age:");\n        int age = Integer.parseInt(scanner.nextLine());\n        System.out.println("Enter the number of wickets taken:");\n        int wickets = Integer.parseInt(scanner.nextLine());\n        System.out.println("Enter the bowling average:");\n        double avg = Double.parseDouble(scanner.nextLine());\n        System.out.println("Enter the average speed:");\n        int speed = Integer.parseInt(scanner.nextLine());\n\n        FastBowler fb = new FastBowler(name, team, age, wickets, avg, speed);\n        fb.displayFastBowler();\n    }\n}`,
    cleanSamples: [
      {
        input: "Mitchell Starc\nAustralia\n33\n280\n25.3\n145",
        output: "Enter the player's name:\nEnter the player's team:\nEnter the player's age:\nEnter the number of wickets taken:\nEnter the bowling average:\nEnter the average speed:\nPlayer Details:\nName: Mitchell Starc\nTeam: Australia\nAge: 33\nBowler Details:\nWickets Taken: 280\nBowling Average: 25.3\nFast Bowler Details:\nAverage Speed: 145 km/h"
      }
    ],
    extraTestCases: [
      {
        input: "Shoaib Akhtar\nPakistan\n35\n400\n22.5\n155",
        output: "Enter the player's name:\nEnter the player's team:\nEnter the player's age:\nEnter the number of wickets taken:\nEnter the bowling average:\nEnter the average speed:\nPlayer Details:\nName: Shoaib Akhtar\nTeam: Pakistan\nAge: 35\nBowler Details:\nWickets Taken: 400\nBowling Average: 22.5\nFast Bowler Details:\nAverage Speed: 155 km/h"
      },
      {
        input: "Brett Lee\nAustralia\n32\n380\n23.1\n150",
        output: "Enter the player's name:\nEnter the player's team:\nEnter the player's age:\nEnter the number of wickets taken:\nEnter the bowling average:\nEnter the average speed:\nPlayer Details:\nName: Brett Lee\nTeam: Australia\nAge: 32\nBowler Details:\nWickets Taken: 380\nBowling Average: 23.1\nFast Bowler Details:\nAverage Speed: 150 km/h"
      }
    ],
    explanation: "Demonstrates multilevel inheritance where FastBowler extends Bowler, which extends Player."
  },

  81: {
    cleanDesc: `Manage car and truck details using inheritance from a common Vehicle class.\n\n### Input Format\nCar details: Make, Model, Year, Number of doors\nTruck details: Make, Model, Year, Load Capacity (tons)\n\n### Output Format\nDisplay Car Details and Truck Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Vehicle hierarchy for Car and Truck\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter details for Car:");\n        System.out.print("Make: ");\n        String carMake = scanner.nextLine();\n        System.out.print("Model: ");\n        String carModel = scanner.nextLine();\n        System.out.print("Year: ");\n        int carYear = Integer.parseInt(scanner.nextLine());\n        System.out.println("Number of Doors: ");\n        int carDoors = Integer.parseInt(scanner.nextLine());\n\n        System.out.println("Enter details for Truck:");\n        System.out.print("Make: ");\n        String truckMake = scanner.nextLine();\n        System.out.print("Model: ");\n        String truckModel = scanner.nextLine();\n        System.out.print("Year: ");\n        int truckYear = Integer.parseInt(scanner.nextLine());\n        System.out.print("Load Capacity (in tons): ");\n        double truckLoad = Double.parseDouble(scanner.nextLine());\n\n        System.out.println("Car Details:");\n        System.out.println("Make: " + carMake);\n        System.out.println("Model: " + carModel);\n        System.out.println("Year: " + carYear);\n        System.out.println("Number of Doors: " + carDoors);\n\n        System.out.println("Truck Details:");\n        System.out.println("Make: " + truckMake);\n        System.out.println("Model: " + truckModel);\n        System.out.println("Year: " + truckYear);\n        System.out.println("Load Capacity: " + truckLoad + " tons");\n    }\n}`,
    cleanSamples: [
      {
        input: "Honda\nAccord\n2021\n4\nChevrolet\nSilverado\n2022\n1.0",
        output: "Enter details for Car:\nMake: Model: Year: Number of Doors:\nEnter details for Truck:\nMake: Model: Year: Load Capacity (in tons): Car Details:\nMake: Honda\nModel: Accord\nYear: 2021\nNumber of Doors: 4\nTruck Details:\nMake: Chevrolet\nModel: Silverado\nYear: 2022\nLoad Capacity: 1.0 tons"
      }
    ],
    extraTestCases: [
      {
        input: "Toyota\nCamry\n2020\n4\nFord\nF150\n2023\n2.5",
        output: "Enter details for Car:\nMake: Model: Year: Number of Doors:\nEnter details for Truck:\nMake: Model: Year: Load Capacity (in tons): Car Details:\nMake: Toyota\nModel: Camry\nYear: 2020\nNumber of Doors: 4\nTruck Details:\nMake: Ford\nModel: F150\nYear: 2023\nLoad Capacity: 2.5 tons"
      },
      {
        input: "BMW\n330i\n2022\n4\nVolvo\nFH16\n2021\n10.0",
        output: "Enter details for Car:\nMake: Model: Year: Number of Doors:\nEnter details for Truck:\nMake: Model: Year: Load Capacity (in tons): Car Details:\nMake: BMW\nModel: 330i\nYear: 2022\nNumber of Doors: 4\nTruck Details:\nMake: Volvo\nModel: FH16\nYear: 2021\nLoad Capacity: 10.0 tons"
      }
    ],
    explanation: "Read details for Car and Truck and display formatted attributes for both vehicle types."
  },

  82: {
    cleanDesc: `Manage Batsman and Bowler details inheriting from a common Player class.\n\n### Input Format\nBatsman: Name, Age, Team, Runs Scored\nBowler: Name, Age, Team, Wickets Taken\n\n### Output Format\nDisplay Batsman Details and Bowler Details.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Cricket squad hierarchy\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("Enter details for Batsman:");\n        System.out.print("Name: ");\n        String batName = scanner.nextLine();\n        System.out.print("Age: ");\n        int batAge = Integer.parseInt(scanner.nextLine());\n        System.out.print("Team: ");\n        String batTeam = scanner.nextLine();\n        System.out.println("Runs Scored: ");\n        int batRuns = Integer.parseInt(scanner.nextLine());\n\n        System.out.println("Enter details for Bowler:");\n        System.out.print("Name: ");\n        String bowlName = scanner.nextLine();\n        System.out.print("Age: ");\n        int bowlAge = Integer.parseInt(scanner.nextLine());\n        System.out.print("Team: ");\n        String bowlTeam = scanner.nextLine();\n        System.out.println("Wickets Taken: ");\n        int bowlWickets = Integer.parseInt(scanner.nextLine());\n\n        System.out.println("Batsman Details:");\n        System.out.println("Name: " + batName);\n        System.out.println("Age: " + batAge);\n        System.out.println("Team: " + batTeam);\n        System.out.println("Runs Scored: " + batRuns);\n\n        System.out.println("Bowler Details:");\n        System.out.println("Name: " + bowlName);\n        System.out.println("Age: " + bowlAge);\n        System.out.println("Team: " + bowlTeam);\n        System.out.println("Wickets Taken: " + bowlWickets);\n    }\n}`,
    cleanSamples: [
      {
        input: "Virat Kohli\n35\nIndia\n12345\nJasprit Bumrah\n30\nIndia\n120",
        output: "Enter details for Batsman:\nName: Age: Team: Runs Scored:\nEnter details for Bowler:\nName: Age: Team: Wickets Taken:\nBatsman Details:\nName: Virat Kohli\nAge: 35\nTeam: India\nRuns Scored: 12345\nBowler Details:\nName: Jasprit Bumrah\nAge: 30\nTeam: India\nWickets Taken: 120"
      }
    ],
    extraTestCases: [
      {
        input: "Rohit Sharma\n36\nIndia\n10000\nMohammed Shami\n33\nIndia\n190",
        output: "Enter details for Batsman:\nName: Age: Team: Runs Scored:\nEnter details for Bowler:\nName: Age: Team: Wickets Taken:\nBatsman Details:\nName: Rohit Sharma\nAge: 36\nTeam: India\nRuns Scored: 10000\nBowler Details:\nName: Mohammed Shami\nAge: 33\nTeam: India\nWickets Taken: 190"
      },
      {
        input: "David Warner\n37\nAustralia\n8500\nPat Cummins\n31\nAustralia\n150",
        output: "Enter details for Batsman:\nName: Age: Team: Runs Scored:\nEnter details for Bowler:\nName: Age: Team: Wickets Taken:\nBatsman Details:\nName: David Warner\nAge: 37\nTeam: Australia\nRuns Scored: 8500\nBowler Details:\nName: Pat Cummins\nAge: 31\nTeam: Australia\nWickets Taken: 150"
      }
    ],
    explanation: "Read details for Batsman and Bowler and display their individual and shared player attributes."
  },

  83: {
    cleanDesc: `Room surface area calculator using inheritance:\n1. Rectangle (length, breadth) -> Area = length * breadth\n2. Square (side) -> Area = side * side\n3. Circle (radius) -> Area = 3.14 * radius * radius\n\n### Input Format\nLine 1: Shape choice (1, 2, or 3)\nNext line(s): Dimensions\n\n### Output Format\nDisplay area formatted to 2 decimal places.`,
    starterCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Area calculator menu\n    }\n}`,
    solutionCode: `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println("1. Rectangle");\n        System.out.println("2. Square");\n        System.out.println("3. Circle");\n        System.out.print("Area Calculator --- Choose your shape: ");\n        if (!scanner.hasNextInt()) return;\n        int choice = scanner.nextInt();\n        if (choice == 1) {\n            System.out.print("Enter length and breadth: ");\n            double l = scanner.nextDouble();\n            double b = scanner.nextDouble();\n            System.out.printf("Area of Rectangle is: %.2f%n", (l * b));\n        } else if (choice == 2) {\n            System.out.print("Enter side: ");\n            double s = scanner.nextDouble();\n            System.out.printf("Area of Square is: %.2f%n", (s * s));\n        } else if (choice == 3) {\n            System.out.print("Enter radius: ");\n            double r = scanner.nextDouble();\n            System.out.printf("Area of Circle is: %.2f%n", (3.14 * r * r));\n        }\n    }\n}`,
    cleanSamples: [
      {
        input: "1\n150\n75",
        output: "1. Rectangle\n2. Square\n3. Circle\nArea Calculator --- Choose your shape: Enter length and breadth: Area of Rectangle is: 11250.00"
      },
      {
        input: "2\n20",
        output: "1. Rectangle\n2. Square\n3. Circle\nArea Calculator --- Choose your shape: Enter side: Area of Square is: 400.00"
      },
      {
        input: "3\n10",
        output: "1. Rectangle\n2. Square\n3. Circle\nArea Calculator --- Choose your shape: Enter radius: Area of Circle is: 314.00"
      }
    ],
    extraTestCases: [
      {
        input: "1\n10\n20",
        output: "1. Rectangle\n2. Square\n3. Circle\nArea Calculator --- Choose your shape: Enter length and breadth: Area of Rectangle is: 200.00"
      }
    ],
    explanation: "Menu-driven shape area calculation using inheritance or polymorphism, formatted to two decimal places."
  }
};
