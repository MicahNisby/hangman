export default function Popup({ status, word, onNewGame }) {
  if (status === "playing") return null;

  const won = status === "won";

  return (
    <div className="overlay">
      <div className="modal">
        <h2>{won ? "You Win!" : "You Lost!"}</h2>
        <p>{won ? "Nice job!" : `The word was: ${word.toUpperCase()}`}</p>
        <button onClick={onNewGame}>Play Again</button>
      </div>
    </div>
  );
}