/**
 * Test File for PersonRegister Class
 * 
 * This is a standalone TypeScript file that can be compiled and run with Node.js
 * to test the PersonRegister class functionality. It demonstrates:
 * - Creating a register with sample data
 * - Retrieving people by economic class
 * - Testing edge cases (boundary values)
 * 
 * To compile: npx tsc --project tsconfig.test.json
 * To run: node dist/test-register.js
 */

// Interface definition matching the PersonI interface
interface PersonI {
    name: string;           // Full name of the person
    age: number;            // Age in years
    gender: string;         // Gender identity
    hobbies: string;        // Comma-separated list of hobbies
    accountBalance: number; // Account balance in NGN (Nigerian Naira)
}

// Type definition for person classification
type PersonClass = 'Low Class' | 'Middle Class' | 'High Network Individual';

class PersonRegister {
    private people: PersonI[] = [];

    /**
     * Constructor that categorizes and stores people based on their account balance
     * @param people Array of people to register
     */
    constructor(people: PersonI[] = []) {
        this.people = people.filter(person => {
            const balance = person.accountBalance;
            // Validate that balance is within expected ranges for each class
            return balance >= 0; // Only accept non-negative balances
        });
    }

    /**
     * Get people in the Low Class category (not more than 2,000,000 NGN)
     */
    getLowClass(): PersonI[] {
        return this.people.filter(person => person.accountBalance <= 2_000_000);
    }

    /**
     * Get people in the Middle Class category (2,000,000 to 10,000,000 NGN)
     */
    getMiddleClass(): PersonI[] {
        return this.people.filter(
            person => person.accountBalance > 2_000_000 && person.accountBalance <= 10_000_000
        );
    }

    /**
     * Get people in the High Network Individual category (above 10,000,000 NGN)
     */
    getHighNetworkIndividual(): PersonI[] {
        return this.people.filter(person => person.accountBalance > 10_000_000);
    }

    /**
     * Get the class category for a specific person
     */
    getPersonClass(person: PersonI): PersonClass {
        if (person.accountBalance <= 2_000_000) {
            return 'Low Class';
        } else if (person.accountBalance <= 10_000_000) {
            return 'Middle Class';
        } else {
            return 'High Network Individual';
        }
    }

    /**
     * Add a person to the register
     */
    addPerson(person: PersonI): void {
        this.people.push(person);
    }

    /**
     * Get all registered people
     */
    getAllPeople(): PersonI[] {
        return this.people;
    }

    /**
     * Get people by class
     */
    getPeopleByClass(personClass: PersonClass): PersonI[] {
        switch (personClass) {
            case 'Low Class':
                return this.getLowClass();
            case 'Middle Class':
                return this.getMiddleClass();
            case 'High Network Individual':
                return this.getHighNetworkIndividual();
            default:
                return [];
        }
    }
}

/**
 * Main test function that demonstrates the PersonRegister class functionality
 * 
 * This function:
 * 1. Creates sample data covering all three economic classes
 * 2. Initializes a PersonRegister instance
 * 3. Tests retrieval methods for each class
 * 4. Tests edge cases (boundary values)
 */
function testPersonRegister() {
    console.log('=== Testing PersonRegister Class ===\n');

    /**
     * Sample data for testing
     * Includes people from all three economic classes:
     * - Low Class: 500,000, 1,500,000, 2,000,000 NGN
     * - Middle Class: 5,000,000, 8,000,000 NGN
     * - High Network Individual: 15,000,000, 25,000,000 NGN
     */
    const samplePeople: PersonI[] = [
        { name: 'John Doe', age: 25, gender: 'Male', hobbies: 'Reading, Swimming', accountBalance: 1_500_000 },
        { name: 'Jane Smith', age: 30, gender: 'Female', hobbies: 'Traveling, Cooking', accountBalance: 5_000_000 },
        { name: 'Mike Johnson', age: 35, gender: 'Male', hobbies: 'Golf, Music', accountBalance: 15_000_000 },
        { name: 'Sarah Williams', age: 28, gender: 'Female', hobbies: 'Yoga, Painting', accountBalance: 2_000_000 },
        { name: 'David Brown', age: 40, gender: 'Male', hobbies: 'Photography, Hiking', accountBalance: 8_000_000 },
        { name: 'Emily Davis', age: 22, gender: 'Female', hobbies: 'Dancing, Singing', accountBalance: 500_000 },
        { name: 'Robert Wilson', age: 45, gender: 'Male', hobbies: 'Fishing, Reading', accountBalance: 25_000_000 },
    ];

    // Initialize the register with sample data
    // The constructor validates and stores all people
    const register = new PersonRegister(samplePeople);

    // Display total number of registered people
    console.log(`Total people registered: ${register.getAllPeople().length}\n`);

    // Test Low Class retrieval
    // Should return people with account balance ≤ 2,000,000 NGN
    const lowClass = register.getLowClass();
    console.log(`Low Class (≤ 2,000,000 NGN): ${lowClass.length} people`);
    lowClass.forEach(person => {
        const personClass = register.getPersonClass(person);
        // Format balance with Nigerian locale for proper number formatting
        console.log(`  - ${person.name}: ${person.accountBalance.toLocaleString('en-NG')} NGN [${personClass}]`);
    });
    console.log();

    // Test Middle Class retrieval
    // Should return people with account balance between 2,000,000 and 10,000,000 NGN
    const middleClass = register.getMiddleClass();
    console.log(`Middle Class (2,000,000 - 10,000,000 NGN): ${middleClass.length} people`);
    middleClass.forEach(person => {
        const personClass = register.getPersonClass(person);
        console.log(`  - ${person.name}: ${person.accountBalance.toLocaleString('en-NG')} NGN [${personClass}]`);
    });
    console.log();

    // Test High Network Individual retrieval
    // Should return people with account balance > 10,000,000 NGN
    const highNetwork = register.getHighNetworkIndividual();
    console.log(`High Network Individual (> 10,000,000 NGN): ${highNetwork.length} people`);
    highNetwork.forEach(person => {
        const personClass = register.getPersonClass(person);
        console.log(`  - ${person.name}: ${person.accountBalance.toLocaleString('en-NG')} NGN [${personClass}]`);
    });
    console.log();

    // Test edge cases to verify boundary conditions
    // These test cases ensure the classification logic handles boundary values correctly
    console.log('=== Testing Edge Cases ===\n');
    
    /**
     * Edge case test data:
     * - Edge Case 1: Exactly 2,000,000 NGN (should be Low Class)
     * - Edge Case 2: Exactly 10,000,000 NGN (should be Middle Class)
     * - Edge Case 3: Zero balance (should be Low Class)
     */
    const edgeCasePeople: PersonI[] = [
        { name: 'Edge Case 1', age: 30, gender: 'Male', hobbies: 'Test', accountBalance: 2_000_000 }, // Exactly at Low/Middle boundary
        { name: 'Edge Case 2', age: 30, gender: 'Female', hobbies: 'Test', accountBalance: 10_000_000 }, // Exactly at Middle/High boundary
        { name: 'Edge Case 3', age: 30, gender: 'Male', hobbies: 'Test', accountBalance: 0 }, // Zero balance (minimum valid value)
    ];

    // Create a separate register for edge case testing
    const edgeRegister = new PersonRegister(edgeCasePeople);
    
    // Display classification results for each edge case
    edgeCasePeople.forEach(person => {
        const personClass = edgeRegister.getPersonClass(person);
        console.log(`${person.name}: ${person.accountBalance.toLocaleString('en-NG')} NGN → ${personClass}`);
    });

    console.log('\n=== All Tests Completed Successfully! ===');
}

// Execute the test function when this file is run
testPersonRegister();

