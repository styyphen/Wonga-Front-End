type FormFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  helperText?: string;
};

export function FormField({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  helperText
}: FormFieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        autoComplete={autoComplete}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {helperText ? <small>{helperText}</small> : null}
    </label>
  );
}
