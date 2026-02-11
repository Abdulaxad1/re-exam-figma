import "./Main.css";
import { RiSearchLine } from "react-icons/ri";

export default function Main({
  name = "Darius",
  query = "",
  onQuery = () => {},
  categories = [],
  activeCategory = "",
  onCategory = () => {},
  popularOrders = [],
}) {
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
              placeholder="Search"
            />
          </div>
        </div>

        <div className="mnCats">
          {categories.map((c) => {
            const active = activeCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                className={"mnCat " + (active ? "active" : "")}
                onClick={() => onCategory(c.id)}
              >
                <span className="mnCatIcon">{c.icon}</span>
                <span className="mnCatLabel">{c.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mnRow">
          <h2 className="mnSub">Popular Orders</h2>
          <button className="mnViewAll" type="button">
            View All
          </button>
        </div>

        <div className="mnGrid">
          {popularOrders.map((p) => (
            <div className="mnCard" key={p.id}>
              <div className="mnImgWrap">
                <img className="mnImg" src={p.image} alt={p.title} />
              </div>

              <div className="mnCardTitle">{p.title}</div>

              <div className="mnPrices">
                <span className="mnPrice">${Number(p.price).toFixed(2)}</span>
                <span className="mnOld">${Number(p.oldPrice).toFixed(2)}</span>
              </div>

              <button
                type="button"
                className={"mnBtn " + (p.primary ? "primary" : "soft")}
              >
                Order
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
