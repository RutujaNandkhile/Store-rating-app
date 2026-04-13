import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Ratings.css";

export default function Ratings() {
  const nav = useNavigate();

  const [stores, setStores] = useState([]);
  const [form, setForm] = useState({
    store_id: "",
    value: 0,
  });

  // GET STORES
  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await API.get("/stores");
        setStores(res.data || []);
      } catch (err) {
        console.log("Store error:", err);
      }
    };

    fetchStores();
  }, []);

  // SUBMIT
  const submit = async () => {
    try {
      await API.post("/ratings", {
        store_id: form.store_id || null,
        value: form.value || 0,
      });

      alert("Rating Submitted ✅");

      setForm({ store_id: "", value: 0 });
      nav("/stores");
    } catch (err) {
      console.log("Submit error:", err.response?.data || err.message);
      alert("Cannot submit rating ❌");
    }
  };

  return (
    <div className="rating-page">
      <div className="rating-card">
        <h2 className="title">Give Rating ⭐</h2>

        {/* STORE SELECT */}
      <select
  value={form.store_id}
  onChange={(e) =>
    setForm({ ...form, store_id: Number(e.target.value) })
  }
>
  <option value="">Select Store</option>
  {stores.map((s) => (
    <option key={s.id} value={s.id}>
      {s.name}
    </option>
  ))}
</select>

        {/* STARS */}
        <div className="stars">
          {[1, 2, 3, 4, 5].map((s) => (
            <span
              key={s}
              className={`star ${s <= form.value ? "active" : ""}`}
              onClick={() => setForm({ ...form, value: s })}
            >
              ★
            </span>
          ))}
        </div>

        <p className="text">Rating: {form.value}</p>

        {/* BUTTON */}
        <button className="btn" onClick={submit}>
          Submit Rating
        </button>
      </div>
    </div>
  );
}