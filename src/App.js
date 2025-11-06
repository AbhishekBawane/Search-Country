import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(
          "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setCountries(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching countries:", error);
        setCountries([]);
      }
    };
    fetchCountries();
  }, []);

  const filteredCountries = (countries).filter((c) =>
    (c.common).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <header className="search">
        <input
          type="text"
          placeholder="Search for Countries"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="searchBar"
        />
      </header>

      <div className="container">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((c, idx) => (
            <div
              className="countryCard"
              key={idx}
            >
              <img
                className="flag"
                src={c.png}
                alt={c.common}
              />
              <p className="country-name">{c.common}</p>
            </div>
          ))
        ) : (
          <p></p>
        )}
      </div>
    </div>
  );
}

export default App;
