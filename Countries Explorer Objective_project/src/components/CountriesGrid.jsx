import CountryCard from "./CountryCard.jsx";

export default function CountriesGrid({ countries }) {
  return (
    <div className="grid">
      {countries.map((c) => (
        <CountryCard key={c.cca3 || `${c?.name?.common}-${c?.region}`} country={c} />
      ))}
    </div>
  );
}
