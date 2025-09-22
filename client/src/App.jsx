import { useState } from 'react'

// Create a new function component that has state for name and age
// Create a text input that when updated will update the name state
// Create a plus and minus button that will update the age state and display the state between the two buttons
// Display the string My name is {name} and I am {age} years old in your JSX
// Repeat but for a class component instead of a function component


function App() {
  const [name, setName] = useState("Kaan")
  const [age, setAge] = useState(31)

  return (
    <>
      <div>
        <h1>My name is {name}, and I am {age} years old.</h1>
      </div>

      <div>
        <input 
          type='text'
          defaultValue={name}
          onChange={e => setName(e.target.value)}
        />

        <div>

          <br/>

          <button
            onClick={() => setAge(age + 1)}
          >
            Increase Age
          </button>

          <button
            onClick={() => setAge(age - 1)}
          >
            Decrease Age
          </button>
        </div>
      </div>
    </>
  )
}

export default App
