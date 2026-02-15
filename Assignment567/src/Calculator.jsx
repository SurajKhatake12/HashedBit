import React, { useState } from "react";
import "./Calculator.css"; // import the CSS file

const Calculator = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const handleAddition = () => setResult(parseFloat(num1) + parseFloat(num2));
  const handleSubtraction = () => setResult(parseFloat(num1) - parseFloat(num2));
  const handleMultiplication = () => setResult(parseFloat(num1) * parseFloat(num2));
  const handleDivision = () => {
    setResult(parseFloat(num2) === 0 ? "Cannot divide by zero" : parseFloat(num1) / parseFloat(num2));
  };

  return (
    <div className="calculator">
      <h2>Calculator</h2>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        placeholder="Enter First Number"
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Enter Second Number"
      />
      <div>
        <button onClick={handleAddition}>+</button>
        <button onClick={handleSubtraction}>-</button>
        <button onClick={handleMultiplication}>×</button>
        <button onClick={handleDivision}>÷</button>
      </div>
      <div className="result">
        Result: {result !== null ? result : "-"}
      </div>
    </div>
  );
};

export default Calculator;
