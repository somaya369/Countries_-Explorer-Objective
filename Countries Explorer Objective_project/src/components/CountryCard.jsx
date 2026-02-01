function formatPopulation(n) {
  if (typeof n !== "number") return "N/A";
  return n.toLocaleString();
}

export default function CountryCard({ country }) {
  const name = country?.name?.common ?? "Unknown";
  const region = country?.region ?? "Unknown";
  const population = formatPopulation(country?.population);

  const flagUrl = country?.flags?.png || country?.flags?.svg || "";
  const flagAlt = country?.flags?.alt || `Flag of ${name}`;

  return (
    <div className="card">
      <div className="flagWrap">
        {flagUrl ? (
          <img className="flag" src={flagUrl} alt={flagAlt} loading="lazy" />
        ) : (
          <div className="flagPlaceholder">No flag</div>
        )}
      </div>

      <div className="cardBody">
        <div className="countryName">{name}</div>
        <div className="meta">
          <div>
            <span className="label">Region:</span> {region}
          </div>
          <div>
            <span className="label">Population:</span> {population}
          </div>
        </div>
      </div>
    </div>
  );
}
