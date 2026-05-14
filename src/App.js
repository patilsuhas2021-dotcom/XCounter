import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="container">
      <h1>Counter App</h1>

      {/* COUNT DISPLAY */}
      <h3>Count: {count}</h3>

      {/* BUTTONS */}
      <div className="button-container">
        <button onClick={handleIncrement}>
          Increment
        </button>

        <button onClick={handleDecrement}>
          Decrement
        </button>
      </div>
    </div>
  );
}

export default App;