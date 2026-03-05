export default function WordRow({ word, guessed, revealAll }) {
  return (
    <div className="wordBox">
      {word.split("").map((ch, i) => {
        const show = revealAll || guessed.includes(ch);
        return <span key={i}>{show ? ch.toUpperCase() : "_"}</span>;
      })}
    </div>
  );
}