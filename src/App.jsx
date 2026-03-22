import { useState } from "react";
import "./index.css";

function Calculator() {
  const [input, setInput] = useState('0')


  function addOne() {
    const currentInput = eval(input)
    setInput((currentInput+1).toString())
  }
  function subOne() {
    const currentInput = eval(input)
    setInput((currentInput-1).toString())
  }
  
  function calculate(value) {
    if (value === "c") {
      setInput(0)
    } else if (value === "=") {
      setInput((eval(input)).toString())
    }
    setInput(prev => prev === "0" ? value : prev + value)

  }


  return (
    <div className="calculator-container">
      <h1 className="calculator-title">UseState Calculator</h1>
      <div className="calculator">
        <div className="display">{input}</div>
        <div className="increment-buttons">
          <button className="increment" onClick={addOne}>+1</button>
          <button className="decrement" onClick={subOne}>-1</button>
        </div>
        <div className="buttons">
          <button onClick={() => calculate('1')}>1</button>
          <button onClick={() => calculate('2')}>2</button>
          <button onClick={() => calculate('3')}>3</button>
          <button className="operator" onClick={() => calculate('+')}>+</button>
          <button onClick={() => calculate('4')}>4</button>
          <button onClick={() => calculate('5')}>5</button>
          <button onClick={() => calculate('6')}>6</button>
          <button className="operator" onClick={() => calculate('-')}>-</button>
          <button onClick={() => calculate('7')}>7</button>
          <button onClick={() => calculate('8')}>8</button>
          <button onClick={() => calculate('9')}>9</button>
          <button className="operator" onClick={() => calculate('*')}>×</button>
          <button onClick={() => calculate('0')}>0</button>
          <button onClick={() => calculate(',')}>,</button>
          <button className="equals" onClick={() => calculate('=')}>=</button>
          <button className="operator" onClick={() => calculate('/')}>÷</button>
          <button className="clear" onClick={() => calculate('c')}>C</button>
        </div>
      </div>
      <div className="technologies-used">
        <p>
          <strong>Technologies used:</strong> React, JSX, CSS Modules, JavaScript (useState, events
          handling)
        </p>
      </div>
    </div>
  );
}

export default Calculator;
