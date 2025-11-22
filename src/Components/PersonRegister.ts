/**
 * PersonRegister Class
 * 
 * A register system that categorizes people into three classes based on their account balance:
 * - Low Class: Account balance not more than 2,000,000 NGN
 * - Middle Class: Account balance from 2,000,000 to 10,000,000 NGN
 * - High Network Individual: Account balance above 10,000,000 NGN
 * 
 * The constructor accepts an array of people and automatically validates and stores them.
 * Provides methods to retrieve people by their economic class.
 */

import type { PersonI, PersonClass } from './interfaces/personInterface';

export class PersonRegister {
    // Private array to store all registered people
    private people: PersonI[] = [];

    /**
     * Constructor that initializes the register with people and validates their account balances
     * 
     * @param people - Array of people to register (optional, defaults to empty array)
     * 
     * The constructor filters out any people with negative account balances
     * to ensure data integrity in the register.
     */
    constructor(people: PersonI[] = []) {
        // Filter and validate people before storing them
        this.people = people.filter(person => {
            const balance = person.accountBalance;
            // Only accept people with non-negative account balances
            return balance >= 0;
        });
    }

    /**
     * Retrieves all people in the Low Class category
     * 
     * @returns Array of people with account balance ≤ 2,000,000 NGN
     * 
     * Low Class includes people with account balance not more than 2,000,000 NGN
     */
    getLowClass(): PersonI[] {
        return this.people.filter(person => person.accountBalance <= 2_000_000);
    }

    /**
     * Retrieves all people in the Middle Class category
     * 
     * @returns Array of people with account balance between 2,000,000 and 10,000,000 NGN (inclusive)
     * 
     * Middle Class includes people with account balance greater than 2,000,000 NGN
     * and up to 10,000,000 NGN (inclusive of the upper bound)
     */
    getMiddleClass(): PersonI[] {
        return this.people.filter(
            person => person.accountBalance > 2_000_000 && person.accountBalance <= 10_000_000
        );
    }

    /**
     * Retrieves all people in the High Network Individual category
     * 
     * @returns Array of people with account balance > 10,000,000 NGN
     * 
     * High Network Individual includes people with account balance above 10,000,000 NGN
     */
    getHighNetworkIndividual(): PersonI[] {
        return this.people.filter(person => person.accountBalance > 10_000_000);
    }

    /**
     * Determines the economic class category for a specific person based on their account balance
     * 
     * @param person - The person object to classify
     * @returns The person's economic class category
     * 
     * Classification rules:
     * - Low Class: balance ≤ 2,000,000 NGN
     * - Middle Class: balance > 2,000,000 and ≤ 10,000,000 NGN
     * - High Network Individual: balance > 10,000,000 NGN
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
     * Adds a new person to the register
     * 
     * @param person - The person object to add to the register
     * 
     * Note: This method does not validate the account balance.
     * Consider validating before adding or ensure data integrity at the source.
     */
    addPerson(person: PersonI): void {
        this.people.push(person);
    }

    /**
     * Retrieves all registered people regardless of their class
     * 
     * @returns Array of all people in the register
     */
    getAllPeople(): PersonI[] {
        return this.people;
    }

    /**
     * Retrieves people filtered by a specific economic class
     * 
     * @param personClass - The economic class to filter by
     * @returns Array of people belonging to the specified class
     * 
     * This is a convenience method that routes to the appropriate getter method
     * based on the class type provided.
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
                // Return empty array for unknown class types (type safety fallback)
                return [];
        }
    }
}

