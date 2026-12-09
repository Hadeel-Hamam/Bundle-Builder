import { useBundle } from "../../state/bundleContext";
import {
  data,
  formatPrice,
  getReviewLines,
  getTotals,
} from "../../state/selectors";
import { QuantityStepper } from "../ui/QuantityStepper";
import "./ReviewPanel.css";

export function ReviewPanel() {
  const { state, dispatch, save } = useBundle();
  const lines = getReviewLines(state);
  const groupedLines = data.steps
    .map((step) => ({
      name: step.name,
      lines: lines.filter((line) =>
        step.products.some((product) => product.id === line.product.id),
      ),
    }))
    .filter((group) => group.lines.length > 0);
  const { total, before, savings } = getTotals(lines);

  return (
    <div className="review-panel">
      <div className="review">REVIEW</div>
      <div className="review-body">
        <div className="review-body-content">
          <div className="review-title">Your security system</div>
          <div className="review-subtitle">
            Review your personalized protection system designed to keep what
            matters most safe.
          </div>

          {groupedLines.map((group) => (
            <div className="review-lines" key={group.name}>
              <div className="system-type">{group.name}</div>
              <div className="items">
                {group.lines.map((line) => (
                  <div className="review-line" key={line.key}>
                    <div>
                      <img
                        src={line.variant?.image ?? line.product.image}
                        alt=""
                      />
                      <span className="review-item-title">
                        {line.product.title}
                        {line.variant ? " (" + line.variant.label + ")" : ""}
                      </span>
                    </div>
                    <div>
                      <QuantityStepper
                        value={line.qty}
                        disabled={line.product.required}
                        onChange={(n) =>
                          dispatch({ type: "SET_QTY", key: line.key, qty: n })
                        }
                        max={line.product.defaultQty}
                      />

                      <span className="review-line-price">
                        {line.product.comparePrice && (
                          <div className="comparePrice">
                            {formatPrice(line.product.comparePrice * line.qty)}
                          </div>
                        )}{" "}
                        <div className="currentPrice">
                          {formatPrice(line.product.price * line.qty)}
                        </div>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="shipping-container">
            <div className="shipping">
              <img
                className="shipping-img"
                src="/images/shipping.png"
                alt="Shipping"
              />
              <span className="shipping-text">Fast Shipping</span>
            </div>
            <span className="review-line-price">
              <div className="comparePrice">{formatPrice(5.99)}</div>

              <div className="currentPrice">FREE</div>
            </span>
          </div>
        </div>

        <div className="total-container">
          <div className="totals">
            <div className="total">
              <img
                className="satisfaction-img"
                src="/images/satisfaction.png"
                alt="Satisfaction"
              />
              <div className="total-text">
                <div className="monthly-payment">
                  as low as {formatPrice(total / 12)}/mo
                </div>

                <div className="total-price">
                  {savings > 0 && (
                    <div className="beforePrice comparePrice">
                      {formatPrice(before)}
                    </div>
                  )}{" "}
                  <div className="totalPrice currentPrice">
                    {formatPrice(total)}
                  </div>
                </div>
              </div>
            </div>
            {savings > 0 && (
              <span className="savings">
                Congrats! You're saving {formatPrice(savings)} on your security
                bundle!
              </span>
            )}
            <button className="button-primary Checkout">Checkout</button>
          </div>

          <button className="link" onClick={save}>
            Save my system for later
          </button>
        </div>
      </div>
    </div>
  );
}
