import "./Main.css";
import { useEffect, useMemo, useState } from "react";
import { RiSearchLine, RiStarFill, RiTimeLine } from "react-icons/ri";

export default function Main() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  const categories = [
    { id: "", label: "All" },
    { id: "italian", label: "Italian" },
    { id: "asian", label: "Asian" },
    { id: "american", label: "American" },
  ];

  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data?.recipes || []);
        setLoading(false);
      })
      .catch(() => {
        setRecipes([]);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    const cat = activeCategory.toLowerCase();
    const q = query.toLowerCase();

    let list = recipes;

    if (cat) {
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(cat) ||
          r.cuisine.toLowerCase().includes(cat),
      );
    }

    if (!q) return list;

    return list.filter(
      (r) =>
        r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q),
    );
  }, [recipes, query, activeCategory]);

  return (
    <main className="container">
      <h1 className="title">
        Good Morning <span>Abdulaxad</span> 👋
      </h1>

      <div className="searchBox">
        <RiSearchLine />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search recipes..."
        />
      </div>

      <div className="categories">
        {categories.map((c) => (
          <button
            key={c.id}
            className={
              activeCategory === c.id ? "categoryBtn active" : "categoryBtn"
            }
            onClick={() => setActiveCategory(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Yuklanyapti...</div>
      ) : (
        <div className="grid">
          {filtered.map((r) => {
            const totalTime =
              (r.prepTimeMinutes || 0) + (r.cookTimeMinutes || 0);

            return (
              <div className="card" key={r.id}>
                <img src={r.image} alt={r.name} />
                <h3>{r.name}</h3>
                <div className="meta">
                  {r.cuisine} • {r.difficulty}
                </div>
                <div className="stats">
                  <span>
                    <RiStarFill /> {r.rating?.toFixed(1)}
                  </span>
                  <span>
                    <RiTimeLine /> {totalTime} min
                  </span>
                </div>
                <button>View</button>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
