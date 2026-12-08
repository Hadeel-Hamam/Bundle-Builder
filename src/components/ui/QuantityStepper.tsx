import "./QuantityStepper.css";

interface Props {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export function QuantityStepper({ value, onChange, disabled }: Props) {
  return (
    <div className="stepper">
      <button
        disabled={disabled || value <= 1}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span>{value}</span>
      <button disabled={disabled} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
