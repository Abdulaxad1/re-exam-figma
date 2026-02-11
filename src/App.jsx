import { useMemo, useState } from "react";
import "./App.css";
import Sidebar from "./components/sidebar/Sidebar.jsx";
import Main from "./components/main/Main.jsx";
import Panel from "./components/panel/Panel.jsx";
import checker from "./assets/checker.png";

export default function App() {
  const sidebarLinks = [
    { id: "overview", label: "Overview", icon: "RiLayoutGridFill" },
    { id: "product", label: "Product", icon: "RiShoppingBag3Fill" },
    { id: "customer", label: "Customer", icon: "RiUser3Fill" },
    { id: "order", label: "Order", icon: "RiFileList3Fill" },
    { id: "message", label: "Message", icon: "RiMailFill" },
    { id: "analytics", label: "Analytics", icon: "RiBarChartFill" },
    { id: "settings", label: "Settings", icon: "RiSettings3Fill" },
  ];

  const categories = [
    { id: "burger", label: "Buger", icon: "🍔" },
    { id: "pizza", label: "Pizza", icon: "🍕" },
    { id: "chicken", label: "Chicken", icon: "🍗" },
    { id: "fish", label: "Fish", icon: "🐟" },
    { id: "crab", label: "Crab", icon: "🦀" },
    { id: "shrimp", label: "Shrim", icon: "🦐" },
    { id: "noodles", label: "Noodles", icon: "🍜" },
    { id: "cake", label: "Cake", icon: "🧁" },
    { id: "drink", label: "Drink", icon: "🥤" },
  ];

  const popularOrders = useMemo(() => {
    const titles = [
      "Grilled Lamp Chops",
      "Instant Noodles",
      "Goose Liver Paste",
      "Chicken Rice Bowl",
      "Spicy Ramen",
      "BBQ Chicken",
      "Seafood Noodles",
      "Cheese Pizza",
      "Fish Fry",
      "Crab Soup",
      "Shrimp Tempura",
      "Chocolate Cake",
    ];

    const prices = [
      25.18, 45.28, 15.78, 18.5, 21.2, 33.1, 29.9, 19.6, 23.4, 27.8, 31.5, 16.9,
    ];

    return Array.from({ length: 12 }, (_, i) => {
      const base = prices[i] ?? 12.99 + i;
      const old = base + (i % 2 === 0 ? 3.92 : 13.82);

      return {
        id: i + 1,
        title: titles[i] || `Food ${i + 1}`,
        price: base,
        oldPrice: old,
        image: checker,
        primary: i === 1,
      };
    });
  }, []);

  const myOrder = useMemo(
    () => [
      { id: 1, title: "Chicken\nRice", qty: 1, price: 7.98, image: checker },
      { id: 2, title: "Salad\nChicken", qty: 1, price: 27.05, image: checker },
      { id: 3, title: "Greak\nSalad", qty: 1, price: 12.21, image: checker },
      { id: 4, title: "Chicken\nGrill", qty: 1, price: 42.01, image: checker },
      { id: 5, title: "Beff\nNoodles", qty: 1, price: 10.98, image: checker },
    ],
    [],
  );

  const [activeSide, setActiveSide] = useState("overview");
  const [activeCategory, setActiveCategory] = useState("burger");
  const [query, setQuery] = useState("");
  const [sbOpen, setSbOpen] = useState(true);

  const total = useMemo(() => {
    const sum = myOrder.reduce((a, b) => a + b.price * b.qty, 0);
    return Math.round(sum * 100) / 100;
  }, [myOrder]);

  return (
    <div className={"app " + (sbOpen ? "sbOpen" : "sbClosed")}>
      <Sidebar
        open={sbOpen}
        onToggle={() => setSbOpen((v) => !v)}
        links={sidebarLinks}
        active={activeSide}
        onChange={setActiveSide}
      />

      <Main
        name="Darius"
        query={query}
        onQuery={setQuery}
        categories={categories}
        activeCategory={activeCategory}
        onCategory={setActiveCategory}
        popularOrders={popularOrders}
      />

      <Panel myOrder={myOrder} total={total} />
    </div>
  );
}
