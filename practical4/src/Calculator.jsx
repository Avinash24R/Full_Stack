import React, { useState } from "react";

export default function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");


  const handleAdd = () => {
    setResult(Number(num1) + Number(num2));
  };


  const handleSqrt = () => {
    setResult(Math.sqrt(Number(num1)));
  };

  const handlePercent = () => {
    setResult((Number(num1) / 100) * Number(num2));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
    if (e.key.toLowerCase() === "p") {
      handlePercent();
    }
    if (e.key.toLowerCase() === "s") {
      handleSqrt();
    }
  };

  return (
    <div className="calc-container">
      <h2>React Calculator</h2>
      <div>
        <input
          type="number"
          placeholder="First number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <input
          type="number"
          placeholder="Second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
      <div className="calc-buttons">
        <button onClick={handleAdd}>Add</button>
        <button onClick={handleSqrt}>Square Root</button>
        <button onClick={handlePercent}>Percentage</button>
      </div>
      <div className="calc-result">
        <strong>Result:</strong> {result}
      </div>
      <div className="calc-hint">
        <small>
          <b>Keyboard:</b> Enter=Add, S=Square Root, P=Percentage
        </small>
      </div>
    </div>
  );
}