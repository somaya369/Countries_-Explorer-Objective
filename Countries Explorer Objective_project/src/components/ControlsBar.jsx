export default function ControlsBar({
  search,
  onSearchChange,
  region,
  onRegionChange,
  sort,
  onSortChange,
  onClear,
}) {
  return (
    <div className="controls">
      <input
        className="input"
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        className="select"
        value={region}
        onChange={(e) => onRegionChange(e.target.value)}
      >
        <option value="all">all</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>

      <select
        className="select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        title="Sort by population"
      >
        <option value="none">Sort: none</option>
        <option value="pop_desc">Population: high → low</option>
        <option value="pop_asc">Population: low → high</option>
      </select>

      <button className="btn" onClick={onClear}>
        Clear filters
      </button>
    </div>
  );
}
