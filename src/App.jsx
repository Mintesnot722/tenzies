import React from "react";
import "./App.css";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";
import Die from "../components/Die";
function App() {
  const [dice, setDice] = React.useState(generateAllNewDice());

  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value);

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid(),
    }));
  }
  const reRoll = () => {
    if (!gameWon) {
      setDice((oldDice) =>
        oldDice.map((die) =>
          die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) },
        ),
      );
    } else {
      setDice(generateAllNewDice());
    }
  };
  const hold = (id) => {
    setDice((prev) =>
      prev.map((pre) =>
        pre.id === id ? { ...pre, isHeld: !pre.isHeld } : pre,
      ),
    );
  };

  const diceElements = dice.map((dieObj) => (
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={hold}
      id={dieObj.id}
    />
  ));

  return (
    <main className="bg-[#F5F5F5] w-100 h-100 rounded-md flex flex-col justify-center items-center">
      <h1 className="text-[40px] m-0 ">Tenzies</h1>
      <p className="font-normal text-center mt-0 font-[Inter, sans-serif]">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="grid grid-cols-5 gap-5">
        {gameWon && <Confetti />}
        {diceElements}
      </div>
      <button
        onClick={reRoll}
        className="mt-5 bg-[#5035FF] h-12  text-[1.2rem] text-white font-[Karla,sans-serif] cursor-pointer rounded-2xl text-nowrap w-auto py-1.5 px-5.25 "
      >
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}

export default App;
