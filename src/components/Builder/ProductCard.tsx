import { useBundle } from "../../state/bundleContext";
import { makeKey } from "../../state/bundleState";
import { formatPrice, getQty, getVariantId } from "../../state/selectors";
import type { Product } from "../../types";
import { QuantityStepper } from "../ui/QuantityStepper";
import "./ProductCard.css";

export function ProductCard({ product }: { product: Product }) {
  const { state, dispatch } = useBundle();
  const variantId = getVariantId(state, product);
  const qty = getQty(state, product.id, variantId);

  const isSelected = product.variants
    ? product.variants.some((v) => getQty(state, product.id, v.id) > 0)
    : qty > 0;

  return (
    <div className={isSelected ? "card card-selected" : "card"}>
      {product.badge && <span className="badge">{product.badge}</span>}

      <img className="product-img" src={product.image} alt={product.title} />

      <div className="product-info">
        <span className="product-name">{product.title}</span>
        {product.description && (
          <span className="product-description">
            {product.description}{" "}
            <a className="learn-more" href="#">
              Learn More
            </a>
          </span>
        )}

        {product.variants && (
          <div className="chips">
            {product.variants.map((v) => (
              <button
                key={v.id}
                className={v.id === variantId ? "chip chip-active" : "chip"}
                onClick={() =>
                  dispatch({
                    type: "SELECT_VARIANT",
                    productId: product.id,
                    variantId: v.id,
                  })
                }
              >
                <img src={v.image} alt="" />
                {v.label}
              </button>
            ))}
          </div>
        )}

        <div className="product-footer">
          {
            /* <QuantityStepper
            value={qty}
            onChange={(n) =>
              dispatch({
                type: "SET_QTY",
                key: makeKey(product.id, variantId),
                qty: n,
              })
            }
          /> */
            <QuantityStepper
              value={qty}
              disabled={product.required}
              onChange={(n) =>
                dispatch({
                  type: "SET_QTY",
                  key: makeKey(product.id, variantId),
                  qty: n,
                })
              }
              max={product.defaultQty}
            />
          }

          <div className="price">
            {product.comparePrice && (
              <div className="comparePrice">
                {formatPrice(product.comparePrice)}
              </div>
            )}{" "}
            <div>{formatPrice(product.price)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
