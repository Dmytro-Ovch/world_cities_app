import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { fetchUnsplashImages } from "../api";

export default function CityDetail() {
  const { id } = useParams();
  const [city, setCity] = useState(null);
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cities") || "[]");
    const found = stored.find(c => String(c.id) === id);
    if (found) {
      setCity(found);
      fetchUnsplashImages(found.city, 8).then(setPhotos);
    }
  }, [id]);

  if (!city) {
    return <div className="p-6">Stadt nicht gefunden.</div>;
  }

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <h1 className="text-3xl font-bold mb-4">{city.city}</h1>
        <div className="grid grid-cols-2 gap-2">
          {photos.map((url, idx) => (
            <img key={idx} src={url} alt={`${city.city}-${idx}`} className="rounded" />
          ))}
        </div>
      </div>
      <div>
        <MapContainer center={[city.lat, city.lon]} zoom={10} style={{ height: "400px", width: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[city.lat, city.lon]}>
            <Popup>{city.city}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
