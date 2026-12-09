import { useBundle } from "../../state/bundleContext";
import { countSelected, data } from "../../state/selectors";
import { ProductCard } from "./ProductCard";
import "./Accordion.css";

export function Accordion() {
  const { state, dispatch } = useBundle();

  return (
    <div className="accordion">
      {/* view only on mobile */}
      <div className="mobile-title" >Let’s get started!</div>
      {data.steps.map((step, index) => {
        const isOpen = state.openStep === index;
        // const hasNext = index < data.steps.length - 1;

        return (
          <div key={step.id} className={isOpen ? "step step-open" : "step"}>
            <div className="step-number">
              STEP {index + 1} OF {data.steps.length}
            </div>
            <div
              key={step.id}
              className={
                isOpen ? "accordion-step accordion-step-open" : "accordion-step"
              }
            >
              <div
                className={"step-header" + (isOpen ? " step-header-open" : "")}
                onClick={() =>
                  dispatch({ type: "OPEN_STEP", index: isOpen ? -1 : index })
                }
              >
                <div className="step-title">
                  <img src={step.icon} alt={step.title} />
                  <span>{step.title}</span>
                </div>
                <span className="selected-count">
                  {countSelected(state, step) > 0 &&
                    countSelected(state, step) + " selected "}
                  {isOpen ? "▲" : "▼"}
                </span>
              </div>

              {isOpen && (
                <div className="step-body">
                  <div className="cards">
                    {step.products.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>

                  {step.nextLabel && index < data.steps.length - 1 && (
                    <button
                      className="button-outline"
                      onClick={() =>
                        dispatch({ type: "OPEN_STEP", index: index + 1 })
                      }
                    >
                      {step.nextLabel}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
