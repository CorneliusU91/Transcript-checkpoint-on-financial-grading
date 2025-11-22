/**
 * Person Interface
 * 
 * Defines the structure for a person object in the register system.
 * All persons must have these properties to be registered.
 */

/**
 * Interface representing a person with their personal information and account balance
 */
export interface PersonI  {
    name: string;           // Full name of the person
    age: number;            // Age in years
    gender: string;         // Gender identity
    hobbies: string;        // Comma-separated list of hobbies
    accountBalance: number; // Account balance in NGN (Nigerian Naira)
}

/**
 * Type definition for person classification based on account balance
 * - Low Class: Account balance ≤ 2,000,000 NGN
 * - Middle Class: Account balance between 2,000,000 and 10,000,000 NGN (inclusive)
 * - High Network Individual: Account balance > 10,000,000 NGN
 */
export type PersonClass = 'Low Class' | 'Middle Class' | 'High Network Individual';

