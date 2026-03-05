const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

export default function Keyboard({ guessed, onGuess, disabled }) {
  return (
    <div className="keyboardBox">
      <div className="keys">
        {ROWS.map((row) => (
          <div className="keyRow" key={row}>
            {row.split("").map((ch) => (
              <button
                key={ch}
                className="key"
                onClick={() => onGuess(ch)}
                disabled={disabled || guessed.includes(ch)}
              >
                {ch}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}