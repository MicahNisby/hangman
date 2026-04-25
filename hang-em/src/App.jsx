import SignupForm from "./SignupForm";
import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import { WORDS } from "./data/words";

import HeaderBar from "./components/HeaderBar";
import LettersUsed from "./components/LettersUsed";
import HangmanPanel from "./components/HangmanPanel";
import WordRow from "./components/WordRow";
import Keyboard from "./components/Keyboard";
import Popup from "./components/Popup";

const MAX_WRONG = 5;
const API_BASE = "/api";

function pickWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

export default function App() {
  const [word, setWord] = useState(() => pickWord());
  const [guessed, setGuessed] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);

  const [playerName, setPlayerName] = useState("");
  const [currentPlayer, setCurrentPlayer] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");

  const hasUpdatedResultRef = useRef(false);

  const status = useMemo(() => {
    const allFound = word.split("").every((ch) => guessed.includes(ch));
    if (allFound) return "won";
    if (wrongGuesses >= MAX_WRONG) return "lost";
    return "playing";
  }, [word, guessed, wrongGuesses]);

  const livesLeft = Math.max(0, MAX_WRONG - wrongGuesses);

  const winPct = useMemo(() => {
    if (!currentPlayer) return 0;
    const total = currentPlayer.wins + currentPlayer.losses;
    if (total === 0) return 0;
    return Math.round((currentPlayer.wins / total) * 100);
  }, [currentPlayer]);

  function onGuess(letter) {
    if (status !== "playing") return;
    if (!isLoggedIn) return;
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
    hasUpdatedResultRef.current = false;
    setMessage("");
  }

  const handleLogin = async () => {
    console.log("login clicked", playerName);

    if (!playerName.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    try {
      setMessage("Trying to log in...");

      const res = await fetch(
        `${API_BASE}/players/${encodeURIComponent(playerName)}`
      );
      console.log("GET status:", res.status);

      if (res.ok) {
        const player = await res.json();
        console.log("existing player:", player);
        setCurrentPlayer(player);
        setIsLoggedIn(true);
        setMessage(`Welcome back, ${player.name}!`);
        return;
      }

      if (res.status === 404) {
        const createRes = await fetch(`${API_BASE}/players`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name: playerName.trim() }),
        });

        console.log("POST status:", createRes.status);

        if (!createRes.ok) {
          throw new Error(`Create failed with status ${createRes.status}`);
        }

        const newPlayer = await createRes.json();
        console.log("new player:", newPlayer);
        setCurrentPlayer(newPlayer);
        setIsLoggedIn(true);
        setMessage(`New player created for ${newPlayer.name}!`);
        return;
      }

      throw new Error(`Login failed with status ${res.status}`);
    } catch (err) {
      console.error(err);
      setMessage(`Login failed: ${err.message}`);
    }
  };

  const updatePlayerStats = async (updatedPlayer) => {
    try {
      const res = await fetch(
        `${API_BASE}/players/${encodeURIComponent(updatedPlayer.name)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedPlayer),
        }
      );

      if (!res.ok) {
        throw new Error(`Save failed with status ${res.status}`);
      }

      const savedPlayer = await res.json();
      setCurrentPlayer(savedPlayer);
    } catch (err) {
      console.error(err);
      setMessage(`Stats could not be saved: ${err.message}`);
    }
  };

  useEffect(() => {
    if (!currentPlayer || !isLoggedIn) return;
    if (status === "playing") return;
    if (hasUpdatedResultRef.current) return;

    hasUpdatedResultRef.current = true;

    const updatedPlayer =
      status === "won"
        ? { ...currentPlayer, wins: currentPlayer.wins + 1 }
        : { ...currentPlayer, losses: currentPlayer.losses + 1 };

    setCurrentPlayer(updatedPlayer);
    updatePlayerStats(updatedPlayer);
  }, [status, currentPlayer, isLoggedIn]);

  return (
    <div className="app">
      <div className="topRow">
        <LettersUsed guessed={guessed} />
        <HeaderBar />

        <div className="panel">
          {!isLoggedIn ? (
            <div>
              <p className="smallTitle">Player Login</p>
              <input
                type="text"
                placeholder="Enter your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
              />
              <button type="button" onClick={handleLogin}>
                Login
              </button>
            </div>
          ) : (
            <div>
              <p className="smallTitle">Current Player</p>
              <p>{currentPlayer.name}</p>
              <p>Wins: {currentPlayer.wins}</p>
              <p>Losses: {currentPlayer.losses}</p>
              <p>Win %: {winPct}%</p>
            </div>
          )}
        </div>
      </div>

      {message && <p>{message}</p>}

      <div className="main">
        <HangmanPanel wrongGuesses={wrongGuesses} />

        <WordRow word={word} guessed={guessed} revealAll={status === "lost"} />

        <Keyboard
          guessed={guessed}
          onGuess={onGuess}
          disabled={status !== "playing" || !isLoggedIn}
        />

        <div className="bottomRow">
          <button className="newGameBtn" onClick={newGame}>
            New Game
          </button>
          <div className="livesText">Lives: {"|".repeat(livesLeft)}</div>
        </div>
      </div>

      <Popup status={status} word={word} onNewGame={newGame} />
      
      <div style={{ marginTop: "50px" }}>
        <SignupForm />
      </div>
    </div>
  );
}