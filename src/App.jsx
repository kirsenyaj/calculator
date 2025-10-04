import './App.css';
import { useState } from "react";

function Screen({ value }) {
  return (
    <div className="Display">
      {value}
    </div>
  );
}

function Button({ text, onPress, className = "" }) {
  return (
    <button className={`ButtonKeys ${className}`} onClick={onPress}>
      {text}
    </button>
  );
}

function App() {
  const [output, setOutput] = useState(0);
  const [firstNum, setFirstNum] = useState(null);
  const [secondNum, setSecondNum] = useState(null);
  const [operator, setOperator] = useState(null);

  const handleClear = () => {
    setOutput(0);
    setFirstNum(null);
    setSecondNum(null);
    setOperator(null);
  };

  const handleNumber = (e) => {
    const val = e.target.innerHTML;
    if (operator === null) {
      if (firstNum === null) {
        setFirstNum(val);
        setOutput(val);
      } else {
        setFirstNum(firstNum + val);
        setOutput(firstNum + val);
      }
    } else {
      if (secondNum === null) {
        setSecondNum(val);
        setOutput(val);
      } else {
        setSecondNum(secondNum + val);
        setOutput(secondNum + val);
      }
    }
  };

  const handleOperator = (e) => {
    const val = e.target.innerHTML;
    setOperator(val);
  };

  const handleEquals = () => {
    let result;
    const n1 = parseFloat(firstNum);
    const n2 = parseFloat(secondNum);
    switch (operator) {
      case '+':
        result = n1 + n2;
        break;
      case '-':
        result = n1 - n2;
        break;
      case '*':
        result = n1 * n2;
        break;
      case '÷':
        result = n1 / n2;
        break;
      default:
        return;
    }
    setOutput(result);
    setFirstNum(null);
    setSecondNum(null);
    setOperator(null);
  };

  const handleSurname = () => {
    setOutput('Kirsen Yaj Villanueva');
  };

  return (
    <div className="App">
      <h1>Calculator of Kirsen Yaj Villanueva - IT3A</h1>

      <div className="CalcContainer">
        <div className="DispContainer">
          <Screen value={output} />
        </div>

        <div className="ButtonsContainer">
          <Button text={7} onPress={handleNumber} />
          <Button text={8} onPress={handleNumber} />
          <Button text={9} onPress={handleNumber} />
          <Button text={'÷'} onPress={handleOperator} className="OperatorButton" />
          <Button text={4} onPress={handleNumber} />
          <Button text={5} onPress={handleNumber} />
          <Button text={6} onPress={handleNumber} />
          <Button text={'*'} onPress={handleOperator} className="OperatorButton" />
          <Button text={1} onPress={handleNumber} />
          <Button text={2} onPress={handleNumber} />
          <Button text={3} onPress={handleNumber} />
          <Button text={'-'} onPress={handleOperator} className="OperatorButton" />
          <Button text={'C'} onPress={handleClear} className="ClearButton" />
          <Button text={0} onPress={handleNumber} />
          <Button text={'='} onPress={handleEquals} className="EqualsButton" />
          <Button text={'+'} onPress={handleOperator} className="OperatorButton" />
        </div>

        <div className="Surname">
          <Button text={'VILLANUEVA'} onPress={handleSurname} className="SurnameButton" />
        </div>
      </div>
    </div>
  );
}

export default App;
