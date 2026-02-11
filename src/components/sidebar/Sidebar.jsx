import "./Sidebar.css";
import * as Ri from "react-icons/ri";

const iconMap = {
  RiLayoutGridFill: Ri.RiLayoutGridFill,
  RiShoppingBag3Fill: Ri.RiShoppingBag3Fill,
  RiUser3Fill: Ri.RiUser3Fill,
  RiFileList3Fill: Ri.RiFileList3Fill,
  RiMailFill: Ri.RiMailFill,
  RiBarChartFill: Ri.RiBarChartFill,
  RiSettings3Fill: Ri.RiSettings3Fill,
};

export default function Sidebar({
  open = true,
  onToggle = () => {},
  links = [],
  active = "",
  onChange = () => {},
}) {
  return (
    <aside className={"sb " + (open ? "open" : "closed")}>
      <div className="sbTop">
        <div className="sbBrandRow">
          <div className="sbMark" />
          {open && <span className="sbBrandText">BISTRO</span>}
        </div>

        <button className="sbToggle" type="button" onClick={onToggle}>
          {open ? <Ri.RiArrowLeftSLine /> : <Ri.RiArrowRightSLine />}
        </button>
      </div>

      <div className="sbMenu">
        {Array.isArray(links) &&
          links.map((x) => {
            const Icon = iconMap?.[x?.icon] || Ri.RiCheckboxBlankCircleLine;
            const isActive = active === x?.id;

            return (
              <button
                key={x?.id ?? x?.label}
                className={"sbItem " + (isActive ? "active" : "")}
                onClick={() => onChange(x?.id)}
                type="button"
                title={x?.label}
              >
                <span className="sbIcon">
                  <Icon />
                </span>
                {open && <span className="sbLabel">{x?.label}</span>}
              </button>
            );
          })}
      </div>

      <div className="sbBottom">
        <div className="sbProfile">
          <div className="sbAvatar" />
          {open && (
            <div className="sbProfileText">
              <div className="sbProfileName">Darius</div>
              <div className="sbProfileRole">Admin</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
