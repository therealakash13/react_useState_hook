import React, { useState } from "react";

function App() {
  const [counter, setCounter] = useState(0);
  const [isHoveredPlus, setIsHoveredPlus] = useState(false);
  const [isHoveredMinus, setIsHoveredMinus] = useState(false);

  return (
    <div className="container">
      <h1>{counter}</h1>
      <button
        style={{ backgroundColor: isHoveredMinus ? "black" : "#6bbe92" }}
        onMouseOver={() => setIsHoveredMinus(true)}
        onMouseOut={() => setIsHoveredMinus(false)}
        onClick={() => setCounter(counter - 1)}
      >
        -
      </button>
      <button
        style={{ backgroundColor: isHoveredPlus ? "black" : "#6bbe92" }}
        onMouseOver={() => setIsHoveredPlus(true)}
        onMouseOut={() => setIsHoveredPlus(false)}
        onClick={() => setCounter(counter + 1)}
      >
        +
      </button>
    </div>
  );
}

export default App;
