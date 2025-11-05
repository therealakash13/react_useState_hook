import React, { useState } from "react";

function App() {
  const [counter, setCounter] = useState(0);

  return (
    <div className="container">
      <h1>{counter}</h1>
      <button onClick={() => setCounter(counter - 1)}>-</button>
      <button onClick={() => setCounter(counter + 1)}>+</button>
    </div>
  );
}

export default App;
