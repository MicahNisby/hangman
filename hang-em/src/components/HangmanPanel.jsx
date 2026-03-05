const IMAGES = [
  "/noose.png",               // 0 wrong
  "/upperbody.png",           // 1 wrong
  "/1arm.png",                // 2 wrong
  "/botharms.png",            // 3 wrong
  "/upperandlowerbody.png",   // 4 wrong
  "/Dead.png",                // 5 wrong (lost)
];

export default function HangmanPanel({ wrongGuesses }) {
  const idx = Math.min(wrongGuesses, IMAGES.length - 1);

  return (
    <div className="hangmanBox">
      <img src={IMAGES[idx]} alt={`hangman stage ${idx}`} />
    </div>
  );
}