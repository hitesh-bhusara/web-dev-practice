import { useState } from "react";


function App() {

  let [Counter , setCounter] = useState(10)

  // let Counter = 15

  const addValue = () => {
    setCounter(prev => Math.min(prev + 1, 20));
    console.log("Value added" , Counter );
  }

  const removeValue = () => {
    setCounter(prev => Math.max(prev - 1, 0));
    console.log("Value removed" , Counter );
  }

  return (
    <>
    <h1>Hitesh Here</h1>
    <h2>Counter Value: {Counter} </h2>

    <button onClick={addValue}>Add Value {Counter} </button>
    <br />
    <br />
    <button onClick={removeValue}>Remove Value {Counter}</button>
    </>
   
  )
}

export default App
