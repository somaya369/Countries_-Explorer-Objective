const BASE = "https://restcountries.com/v3.1";

const FIELDS =
  "name,flags,region,population,cca3"; // کم‌حجم و امن

async function fetchJson(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      // API گاهی message می‌دهد
      if (data?.message) msg = data.message;
    } catch {}
    throw new Error(msg);
  }
  return res.json();
}

export async function getAllCountries(signal) {
  const url = `${BASE}/all?fields=${FIELDS}`;
  return fetchJson(url, signal);
}

export async function getCountriesByName(name, signal) {
  const safe = encodeURIComponent(name.trim());
  const url = `${BASE}/name/${safe}?fields=${FIELDS}`;
  return fetchJson(url, signal);
}

export async function getCountriesByRegion(region, signal) {
  const safe = encodeURIComponent(region);
  const url = `${BASE}/region/${safe}?fields=${FIELDS}`;
  return fetchJson(url, signal);
}
