import { useState, useRef, useEffect } from "react";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";
import Dice from "./Dice";
import WinMessage from "./WinMessage";
import sound from "../sound-1.mp3";

function Main() {
  const [dices, setDices] = useState(() => generateAllNewDices());
  const [attemtps, setAttemps] = useState(0);
  const buttonRef = useRef(null);
  const audioRef = useRef(new Audio(sound));

  const gameWon =
    dices.every((die) => die.number === dices[0].number) &&
    dices.every((die) => die.isHeld);

  useEffect(() => {
    const audio = audioRef.current;
    if (gameWon) {
      audio.play();
      setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
      }, 3000);
      buttonRef.current.focus();
    } else {
      audio.pause();
      audio.currentTime = 0;
      buttonRef.current.blur();
    }
  }, [gameWon]);

  function generateAllNewDices() {
    return new Array(10).fill(0).map(() => ({
      number: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid(),
    }));
  }

  function rollDices() {
    setDices((oldDice) =>
      oldDice.map((die) =>
        !die.isHeld ? { ...die, number: Math.ceil(Math.random() * 6) } : die,
      ),
    );
    setAttemps((prev) => prev + 1);
  }

  function toggleHold(id) {
    setDices((oldDice) =>
      oldDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die,
      ),
    );
  }

  function resetGame() {
    const audio = audioRef.current;
    audio.pause();
    audio.currentTime = 0;
    setDices(generateAllNewDices());
    setAttemps(0);
  }

  return (
    <main className="container">
      {gameWon && (
        <Confetti width={window.innerWidth} height={window.innerHeight} />
      )}
      <div aria-live="polite" className="sr-only">
        {gameWon && (
          <p>
            Congratulations! You won! Press &quot;New Game&quot; to start again.
          </p>
        )}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="dices-container">
        {gameWon && <WinMessage />}
        {dices.map((dice) => (
          <Dice
            key={dice.id}
            value={dice.number}
            isHeld={dice.isHeld}
            toggleHold={() => toggleHold(dice.id)}
          />
        ))}
      </div>
      <div className="buttons-container">
        <button
          ref={buttonRef}
          className="roll"
          onClick={gameWon ? resetGame : rollDices}
        >
          {gameWon ? "New game" : "Roll"}
        </button>
        <p className="attempts">
          Attempts: <strong>{attemtps}</strong>
        </p>
      </div>
    </main>
  );
}

export default Main;
