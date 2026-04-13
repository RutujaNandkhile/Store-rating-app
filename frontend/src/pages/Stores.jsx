import { useEffect, useState } from "react";
import API from "../services/api";

export default function Stores() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    API.get("/stores")
      .then((res) => setStores(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Stores</h2>

      {stores.map((s) => (
        <div key={s.id} style={{ border: "1px solid", margin: 10, padding: 10 }}>
          <h3>{s.name}</h3>
          <p>{s.address}</p>
          <p>⭐ Avg Rating: {Number(s.avg_rating).toFixed(1)}</p>
          <p>🧾 Total Ratings: {s.total_ratings}</p>
        </div>
      ))}
    </div>
  );
}