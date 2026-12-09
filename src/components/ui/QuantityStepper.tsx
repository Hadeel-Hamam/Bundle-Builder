import "./QuantityStepper.css";

interface Props {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  max?: number;
}

export function QuantityStepper({ value, onChange, disabled, max }: Props) {
  const atMax = max !== undefined && value >= max;

  return (
    <div className="stepper">
      <button
        disabled={disabled || value <= 0}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span>{value}</span>
      <button disabled={disabled || atMax} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
