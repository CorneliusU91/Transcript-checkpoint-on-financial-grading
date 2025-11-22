/**
 * App Component
 * 
 * Main application component that demonstrates the PersonRegister system.
 * Creates sample data, categorizes people by economic class, and displays
 * them in organized sections.
 */

import './App.css'
import Person from './Components/Person'
import { PersonRegister } from './Components/PersonRegister'
import type { PersonI } from './Components/interfaces/personInterface'

function App() {
  /**
   * Sample data for testing the PersonRegister system
   * Includes people with various account balances to demonstrate all three classes:
   * - Low Class examples: 500,000, 1,500,000, 2,000,000 NGN
   * - Middle Class examples: 5,000,000, 8,000,000 NGN
   * - High Network Individual examples: 15,000,000, 25,000,000 NGN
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

  // Initialize the PersonRegister with sample data
  // The constructor will automatically validate and store the people
  const register = new PersonRegister(samplePeople);

  // Retrieve people categorized by their economic class
  const lowClass = register.getLowClass();              // People with ≤ 2,000,000 NGN
  const middleClass = register.getMiddleClass();        // People with 2M-10M NGN
  const highNetwork = register.getHighNetworkIndividual(); // People with > 10,000,000 NGN

  return (
    <>
      <div style={{padding: '20px'}}>
        <h1>Person Register System</h1>
        
        {/* Display Low Class Section */}
        <div style={{marginBottom: '30px'}}>
          <h2>Low Class (≤ 2,000,000 NGN) - {lowClass.length} people</h2>
          {/* Map through low class people and render Person component for each */}
          {lowClass.map((person, index) => (
            <Person key={`low-${index}`} {...person} />
          ))}
        </div>

        {/* Display Middle Class Section */}
        <div style={{marginBottom: '30px'}}>
          <h2>Middle Class (2,000,000 - 10,000,000 NGN) - {middleClass.length} people</h2>
          {/* Map through middle class people and render Person component for each */}
          {middleClass.map((person, index) => (
            <Person key={`middle-${index}`} {...person} />
          ))}
        </div>

        {/* Display High Network Individual Section */}
        <div style={{marginBottom: '30px'}}>
          <h2>High Network Individual (&gt; 10,000,000 NGN) - {highNetwork.length} people</h2>
          {/* Map through high network individuals and render Person component for each */}
          {highNetwork.map((person, index) => (
            <Person key={`high-${index}`} {...person} />
          ))}
        </div>
      </div>
    </>
  )
}

export default App
