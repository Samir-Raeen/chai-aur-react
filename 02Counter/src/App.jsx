import './App.css';
import { useState } from 'react';

function App() {

  let [counter, setCounter] = useState(15);

  const addValue = () => {
    // console.log("clicked", counter);
    if (counter == 20){
      alert("counter value can't be greater than 20")
    }
    else{
      setCounter(counter+1)
    }
  };

  const removeValue = () => {
  if(counter == 0 )  
    alert("counter can't be negative");
  else{
    setCounter(counter-1);
  }
  };

  return (
    <>
      <h1>chai aur react</h1>

      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>
        Add value {counter}
      </button>

      <br />

      <button onClick={removeValue}>
        Remove value {counter}
      </button>

      <p>footer: {counter}</p>
    </>
  );
}

export default App;