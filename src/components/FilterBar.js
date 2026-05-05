function FilterBar({ setCategory }) {
  return (
    <div>
      <button onClick={() => setCategory("All")}>All</button>
      <button onClick={() => setCategory("Fashion")}>Fashion</button>
      <button onClick={() => setCategory("Electronics")}>Electronics</button>
      <button onClick={() => setCategory("Accessories")}>Accessories</button>
    </div>
  );
}

export default FilterBar;