import { useNavigate } from "react-router-dom";

export default function CityModal({ city, onClose }) {
  const navigate = useNavigate();

  const addToList = () => {
    const stored = JSON.parse(localStorage.getItem("cities") || "[]");
    const newId = Date.now();
    const newCity = { ...city, id: newId };
    localStorage.setItem("cities", JSON.stringify([...stored, newCity]));
    onClose();
    navigate(`/city/${newId}`);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-xl font-bold"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-2">{city.city || "–"}</h2>
        <p className="mb-2">Land: {city.country || "–"}</p>
        <p className="mb-2">Bundesstaat: {city.state || city.region || "–"}</p>
        <p className="mb-2">County: {city.county || "–"}</p>
        <p className="mb-2">Postleitzahl: {city.postcode || "–"}</p>
        <p className="mb-2">Längengrad: {city.lon || "–"}</p>
        <p className="mb-2">Breitengrad: {city.lat || "–"}</p>
        <p className="mb-4">Ländercode: {city.country_code || "–"}</p>

        {/* Karte nur, wenn Lat/Lon vorhanden */}
        {city.lat && city.lon && (
          <iframe
            className="w-full h-64 rounded mb-4"
            src={`https://www.google.com/maps?q=${city.lat},${city.lon}&hl=de&z=10&output=embed`}
            title="Karte"
          ></iframe>
        )}

        <div className="flex justify-between mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Zurück
          </button>
          <button
            onClick={addToList}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Zur Liste hinzufügen
          </button>
        </div>
      </div>
    </div>
  );
}
