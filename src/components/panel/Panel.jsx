import "./Panel.css";
import { RiArrowRightLine, RiAddLine, RiSubtractLine } from "react-icons/ri";

export default function Panel({ myOrder = [], total = 0 }) {
  return (
    <aside className="pn">
      <div className="pnInner">
        <div className="pnHead">
          <div className="pnTitle">My Order</div>
          <button className="pnChip" type="button">
            Take Away
          </button>
        </div>

        <div className="pnList">
          {myOrder.map((x) => (
            <div className="pnItem" key={x.id}>
              <img className="pnImg" src={x.image} alt={x.title} />
              <div className="pnMid">
                <div className="pnName">
                  {String(x.title).replaceAll("\n", " ")}
                </div>
                <div className="pnPrice">${Number(x.price).toFixed(2)}</div>
              </div>

              <div className="pnQty">
                <button className="pnQtyBtn" type="button">
                  <RiSubtractLine />
                </button>
                <div className="pnQtyNum">{x.qty}</div>
                <button className="pnQtyBtn" type="button">
                  <RiAddLine />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pnCard">
          <div className="pnRow">
            <span>Subtotal</span>
            <b>${Number(total).toFixed(2)}</b>
          </div>
          <div className="pnRow">
            <span>Delivery</span>
            <b>$0.00</b>
          </div>
          <div className="pnLine" />
          <div className="pnRow total">
            <span>Total</span>
            <b>${Number(total).toFixed(2)}</b>
          </div>

          <button className="pnPay" type="button">
            Proceed to Payment <RiArrowRightLine />
          </button>
        </div>
      </div>
    </aside>
  );
}
