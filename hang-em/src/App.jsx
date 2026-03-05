import { useMemo, useState } from "react";
import "./App.css";
import { WORDS } from "./data/words";

import HeaderBar from "./components/HeaderBar";
import LettersUsed from "./components/LettersUsed";
import HangmanPanel from "./components/HangmanPanel";
import WordRow from "./components/WordRow";
import Keyboard from "./components/Keyboard";
import Popup from "./components/Popup";

const MAX_WRONG = 5;

function pickWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

export default function App() {
  const [word, setWord] = useState(() => pickWord());
  const [guessed, setGuessed] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);

  const status = useMemo(() => {
    const allFound = word.split("").every((ch) => guessed.includes(ch));
    if (allFound) return "won";
    if (wrongGuesses >= MAX_WRONG) return "lost";
    return "playing";
  }, [word, guessed, wrongGuesses]);

  const livesLeft = Math.max(0, MAX_WRONG - wrongGuesses);

  function onGuess(letter) {
    if (status !== "playing") return;
    if (guessed.includes(letter)) return;

    setGuessed((prev) => [...prev, letter]);

    if (!word.includes(letter)) {
      setWrongGuesses((prev) => prev + 1);
    }
  }

  function newGame() {
    setWord(pickWord());
    setGuessed([]);
    setWrongGuesses(0);
  }

  return (
    <div className="app">
      <div className="topRow">
        <LettersUsed guessed={guessed} />
        <HeaderBar />
        <div className="panel">
          <p className="smallTitle">Time Left</p>
          <div style={{ fontSize: 28 }}>—</div>
        </div>
      </div>

      <div className="main">
        <HangmanPanel wrongGuesses={wrongGuesses} />

        <WordRow word={word} guessed={guessed} revealAll={status === "lost"} />

        <Keyboard
          guessed={guessed}
          onGuess={onGuess}
          disabled={status !== "playing"}
        />

        <div className="bottomRow">
          <button className="newGameBtn" onClick={newGame}>
            New Game
          </button>
          <div className="livesText">Lives: {"|".repeat(livesLeft)}</div>
        </div>
      </div>

      <Popup status={status} word={word} onNewGame={newGame} />
    </div>
  );
}