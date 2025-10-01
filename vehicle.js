// Step 2: Implement a class named Car that implements the Vehicle interface
var Car = /** @class */ (function () {
    // A constructor that initializes the make, model, and year properties
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implement the start method to log "Car engine started" to the console
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Step 3: Create an instance of the Car class and initialize it with some values for make, model, and year
var myCar = new Car("Honda", "Civic", 2024);
// Step 4: Call the start method on the instance of the Car class to verify that it logs the appropriate message to the console
myCar.start();
// Bonus: Display car information
console.log("Car: ".concat(myCar.year, " ").concat(myCar.make, " ").concat(myCar.model));
