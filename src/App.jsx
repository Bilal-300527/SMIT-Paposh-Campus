import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(1);
  const [Message, setMessage] = useState("");

  let increament = () => {
    if (count < 5) {
      setCount(count + 1);
      setMessage("");
    }
  };

  let decreament = () => {
    if (count > 1) {
      setCount(count - 1);
      setMessage("");
    }
  };

  return (
    <>
      <h1>COUNTER APPLICATION</h1>

      <div>{count}</div>

      <button disabled={count == 1} onClick={decreament}>
        Decreament
      </button>

      <button disabled={count >= 5} onClick={increament}>
        Increament
      </button>

      <p>
        {count === 5
          ? "Maximum limit reached! You cannot increase more."
          : count === 1
            ? "Minimum limit reached! You cannot decrease more."
            : Message}
      </p>
    </>
  );
};

export default App;
