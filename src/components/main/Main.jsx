import "./Main.css";
import { useEffect, useMemo, useState } from "react";
import { RiSearchLine, RiStarFill, RiTimeLine } from "react-icons/ri";

export default function Main({
  name = "Darius",
  query = "",
  onQuery = () => {},
  categories = [],
  activeCategory = "",
  onCategory = () => {},
}) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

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
    const cat = String(activeCategory || "")
      .trim()
      .toLowerCase();
    const q = String(query || "")
      .trim()
      .toLowerCase();

    let list = recipes;

    if (cat) {
      list = list.filter((r) => {
        const n = String(r?.name || "").toLowerCase();
        const c = String(r?.cuisine || "").toLowerCase();
        const t = Array.isArray(r?.tags) ? r.tags.join(" ").toLowerCase() : "";
        return n.includes(cat) || c.includes(cat) || t.includes(cat);
      });
    }

    if (!q) return list;

    return list.filter((r) => {
      const n = String(r?.name || "").toLowerCase();
      const c = String(r?.cuisine || "").toLowerCase();
      const t = Array.isArray(r?.tags) ? r.tags.join(" ").toLowerCase() : "";
      return n.includes(q) || c.includes(q) || t.includes(q);
    });
  }, [recipes, query, activeCategory]);

  return (
    <main className="mn">
      <div className="mnInner">
        <div className="mnTop">
          <h1 className="mnTitle">
            Good Morning <span className="mnName">{name}</span> 👋
          </h1>

          <div className="mnSearch">
            <RiSearchLine className="mnSearchIcon" />
            <input
              className="mnSearchInput"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search recipes..."
            />
          </div>
        </div>

        <div className="mnCats">
          {categories.map((c) => {
            const isActive = activeCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                className={"mnCat " + (isActive ? "active" : "")}
                onClick={() => onCategory(c.id)}
              >
                <span className="mnCatIcon">{c.icon}</span>
                <span className="mnCatLabel">{c.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mnRow">
          <h2 className="mnSub">Recipes</h2>
          <div className="mnInfo">
            {loading ? "Loading..." : `${filtered.length} ta`}
          </div>
        </div>

        {loading ? (
          <div className="mnLoading">Yuklanyapti...</div>
        ) : (
          <div className="mnGrid">
            {filtered.map((r) => {
              const totalTime =
                (Number(r?.prepTimeMinutes) || 0) +
                (Number(r?.cookTimeMinutes) || 0);

              return (
                <div className="mnCard" key={r.id}>
                  <div className="mnImgWrap">
                    <img className="mnImg" src={r.image} alt={r.name} />
                  </div>

                  <div className="mnCardTitle">{r.name}</div>

                  <div className="mnMeta">
                    <span className="mnBadge">{r.cuisine}</span>
                    <span className="mnBadge">{r.difficulty}</span>
                  </div>

                  <div className="mnStats">
                    <span className="mnStat">
                      <RiStarFill /> {Number(r.rating || 0).toFixed(1)}
                    </span>
                    <span className="mnStat">
                      <RiTimeLine /> {totalTime} min
                    </span>
                  </div>

                  <button type="button" className="mnBtn primary">
                    View
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
