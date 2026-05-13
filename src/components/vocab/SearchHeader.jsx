export default function SearchHeader({ onHome }) {
  return (
    <header className="vocab-header">
      <button className="vocab-brand" type="button" onClick={onHome}>
        <span>
          Word<span>Leaf</span>
        </span>
      </button>
    </header>
  );
}
