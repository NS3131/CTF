# TypeScript Fundamentals Checkpoint - Instructions

## What You're Aiming For

Follow the Instructions below and try to solve the exercise:

## Instructions

Define an interface named Vehicle with the following properties:
- `make` of type string
- `model` of type string
- `year` of type number
- `start` method which returns void and logs "Engine started" to the console.

Implement a class named Car that implements the Vehicle interface. The Car class should have:
- A constructor that initializes the make, model, and year properties.
- Implement the start method to log "Car engine started" to the console.

Create an instance of the Car class and initialize it with some values for make, model, and year.

Call the start method on the instance of the Car class to verify that it logs the appropriate message to the console.

Finally, compile your TypeScript code into JavaScript and run it to ensure everything works as expected.

## Expected Output

```
Car engine started
Car details: 2023 Toyota Camry
```

## Solution Files

- `vehicle.ts` - Complete TypeScript implementation
- `vehicle.js` - Compiled JavaScript output
- `package.json` - Project dependencies
- `tsconfig.json` - TypeScript configuration
- `README.md` - Detailed documentation

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Compile TypeScript:**
   ```bash
   npx tsc vehicle.ts --skipLibCheck
   ```

3. **Run JavaScript:**
   ```bash
   node vehicle.js
   ```

4. **Or use npm script:**
   ```bash
   npm run dev
   ```

## Key Learning Points

- Interface definition and implementation
- Class constructors and methods
- TypeScript type annotations
- Compilation from TypeScript to JavaScript
- Object instantiation and method calls
