import { useEffect, useMemo, useRef, useState } from "react";
import ControlsBar from "./components/ControlsBar.jsx";
import CountriesGrid from "./components/CountriesGrid.jsx";
import LoadingState from "./components/LoadingState.jsx";
import ErrorState from "./components/ErrorState.jsx";
import NoResults from "./components/NoResults.jsx";
import { useDebounce } from "./hooks/useDebounce.js";
import {
  getAllCountries,
  getCountriesByName,
  getCountriesByRegion,
} from "./API/countries.js";

export default function App() {
  // Mandatory state
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");

  // Bonus: sorting
  const [sort, setSort] = useState("none");

  // Bonus: debounced search
  const debouncedSearch = useDebounce(search, 500);

  const lastRequest = useRef({ search: "", region: "all", sort: "none" });

  const sortedCountries = useMemo(() => {
    const arr = Array.isArray(countries) ? [...countries] : [];
    if (sort === "pop_desc") {
      arr.sort((a, b) => (b?.population ?? 0) - (a?.population ?? 0));
    } else if (sort === "pop_asc") {
      arr.sort((a, b) => (a?.population ?? 0) - (b?.population ?? 0));
    }
    return arr;
  }, [countries, sort]);

  const runFetch = async ({ s, r }) => {
    const controller = new AbortController();
    const signal = controller.signal;

    setLoading(true);
    setError(null);

    try {
      let data = [];

      const hasSearch = s.trim().length >= 2; // optional rule
      if (hasSearch) {
        // Search endpoint ignores region, so we do client-side filter for region
        data = await getCountriesByName(s, signal);
      } else if (r !== "all") {
        data = await getCountriesByRegion(r, signal);
      } else {
        data = await getAllCountries(signal);
      }

      // region filter (when searching)
      if (hasSearch && r !== "all") {
        data = data.filter((c) => (c?.region ?? "").toLowerCase() === r.toLowerCase());
      }

      setCountries(Array.isArray(data) ? data : []);
    } catch (e) {
      if (e?.name === "AbortError") return;
      // REST Countries sometimes returns 404 for no matches
      const msg = e?.message || "Unknown error";
      if (msg.toLowerCase().includes("404")) {
        setCountries([]);
        setError(null);
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }

    return () => controller.abort();
  };

  // Mandatory fetch logic: on load + when search/region changes
  useEffect(() => {
    lastRequest.current = { search: debouncedSearch, region, sort };

    const cleanupPromise = runFetch({ s: debouncedSearch, r: region });

    return () => {
      // abort if runFetch returned cleanup (not guaranteed because async)
      // safe no-op
      if (typeof cleanupPromise === "function") cleanupPromise();
    };
    // IMPORTANT: dependency array
  }, [debouncedSearch, region]); // sort doesn't change API fetch; only affects UI

  const handleRetry = () => {
    const { search: s, region: r } = lastRequest.current;
    runFetch({ s, r });
  };

  const handleClear = () => {
    setSearch("");
    setRegion("all");
    setSort("none");
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Countries Explorer</h1>
        <p>Search + filter countries using REST Countries API</p>
      </header>

      <ControlsBar
        search={search}
        onSearchChange={setSearch}
        region={region}
        onRegionChange={setRegion}
        sort={sort}
        onSortChange={setSort}
        onClear={handleClear}
      />

      <main className="main">
        {loading && <LoadingState />}
        {!loading && error && <ErrorState message={error} onRetry={handleRetry} />}
        {!loading && !error && sortedCountries.length === 0 && <NoResults />}
        {!loading && !error && sortedCountries.length > 0 && (
          <CountriesGrid countries={sortedCountries} />
        )}
      </main>

      <footer className="footer">
        <small>REST Countries API • React + Vite</small>
      </footer>
    </div>
  );
}
