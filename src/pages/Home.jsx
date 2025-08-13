import { useState } from "react";
import { searchCities } from "../api";
import CityModal from "../components/CityModal";

export default function Home() {
  const [query, setQuery] = useState("");
  const [cities, setCities] = useState([]);
  const [modalCity, setModalCity] = useState(null);

  const handleSearch = async (e) => {
    const q = e.target.value;
    setQuery(q);
    if (q.length > 0) {
      const results = await searchCities(q);
      console.log(results);
      setCities(results);
    } else {
      setCities([]);
    }
  };

  const renderValue = (value) => {
    if (value === null || value === undefined) return "–";
    if (typeof value === "object") return JSON.stringify(value);
    return value;
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Stadtname eingeben..."
        className="w-full p-2 border rounded mb-4"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {cities.map((city, idx) => (
          <div
            key={idx}
            className="bg-white p-4 rounded shadow cursor-pointer hover:shadow-lg"
            onClick={() => setModalCity(city)}
          >
            <h2 className="font-bold">{renderValue(city.city)}</h2>
            <p>Land: {renderValue(city.country)}</p>
            <p>Bundesstaat: {renderValue(city.state || city.region)}</p>
            <p>County: {renderValue(city.county)}</p>
            <p>Postleitzahl: {renderValue(city.postcode)}</p>
            <p>Ländercode: {renderValue(city.country_code)}</p>
            <p>Längengrad: {renderValue(city.lon)}</p>
            <p>Breitengrad: {renderValue(city.lat)}</p>
          </div>
        ))}
      </div>

      {modalCity && (
        <CityModal
          city={modalCity}
          onClose={() => setModalCity(null)}
        />
      )}
    </div>
  );
}
