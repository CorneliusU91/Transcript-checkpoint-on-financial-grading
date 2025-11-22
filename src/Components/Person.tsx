/**
 * Person Component
 * 
 * A React functional component that displays a person's information including
 * their economic class based on account balance. The component uses the
 * PersonRegister class to determine the person's classification.
 */

import type { PersonI } from "./interfaces/personInterface"
import { PersonRegister } from "./PersonRegister"

/**
 * Person Component - Displays individual person information with economic class
 * 
 * @param props - PersonI interface containing person's details
 * @returns JSX element displaying person information
 */
const Person: React.FC<PersonI> = ({name, age, hobbies, gender, accountBalance}) => {
  
  // Create a register instance with this person to determine their class
  const register = new PersonRegister([{name, age, hobbies, gender, accountBalance}]);
  
  // Get the economic class for this person based on their account balance
  const personClass = register.getPersonClass({name, age, hobbies, gender, accountBalance});
  
  // Determine color based on economic class for visual distinction
  // High Network Individual: green, Middle Class: blue, Low Class: orange
  const classColor = personClass === 'High Network Individual' 
    ? 'green' 
    : personClass === 'Middle Class' 
    ? 'blue' 
    : 'orange';
  
  return (
    <div style={{
      border: '1px solid #ccc', 
      padding: '10px', 
      margin: '10px', 
      borderRadius: '5px'
    }}>
        {/* Display person's basic information */}
        <h3>Name: {name} | Gender: {gender}</h3>
        <h3>Age: {age}</h3>
        <h3>Hobbies: {hobbies}</h3>
        
        {/* Display account balance formatted with Nigerian locale */}
        <h3>Account Balance: {accountBalance.toLocaleString('en-NG')} NGN</h3>
        
        {/* Display economic class with color coding */}
        <h3 style={{color: classColor}}>
          Class: {personClass}
        </h3>
    </div>
  )
}

export default Person