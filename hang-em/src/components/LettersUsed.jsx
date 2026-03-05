export default function LettersUsed({ guessed }) {
  return (
    <div className="panel">
      <p className="smallTitle">Letters Used</p>
      <div style={{ fontSize: 28, letterSpacing: 2 }}>
        {guessed.length ? guessed.join(" ").toUpperCase() : "—"}
      </div>
    </div>
  );
}