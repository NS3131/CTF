// Step 1: Define an interface named Vehicle with the following properties:
interface Vehicle {
    make: string;      // make of type string
    model: string;     // model of type string
    year: number;      // year of type number
    start(): void;     // start method which returns void and logs "Engine started" to the console
}

// Step 2: Implement a class named Car that implements the Vehicle interface
class Car implements Vehicle {
    // Properties
    make: string;
    model: string;
    year: number;

    // A constructor that initializes the make, model, and year properties
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // Implement the start method to log "Car engine started" to the console
    start(): void {
        console.log("Car engine started");
    }
}

// Step 3: Create an instance of the Car class and initialize it with some values for make, model, and year
const myCar = new Car("Honda", "Civic", 2024);

// Step 4: Call the start method on the instance of the Car class to verify that it logs the appropriate message to the console
myCar.start();

// Bonus: Display car information
console.log(`Car: ${myCar.year} ${myCar.make} ${myCar.model}`);
