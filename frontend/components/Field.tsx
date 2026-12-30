type Common = { label: string; name: string; error?: string; optional?: boolean };

export function Field({
  label, name, error, optional, options, rows, ...input
}: Common & { options?: [value: string, label: string][]; rows?: number } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name">) {
  const shared = {
    name,
    required: !optional,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${name}-error` : undefined,
  };
  return (
    <label className="field">
      <span>{label}{optional && <span className="font-normal text-type"> (optional)</span>}</span>
      {options ? (
        <select {...shared} defaultValue={options[0][0]}>
          {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        </select>
      ) : rows ? (
        <textarea {...shared} rows={rows} maxLength={3000} />
      ) : (
        <input {...shared} maxLength={200} {...input} />
      )}
      {error && <p id={`${name}-error`} className="mt-2 text-base text-error">{error}</p>}
    </label>
  );
}

/** A field hidden from people that catches bots. */
export function BotTrap() {
  return (
    <div className="absolute -left-[9999px]" aria-hidden>
      <input name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function FormEnd({ label, sending, error }: { label: string; sending: boolean; error?: string }) {
  return (
    <div>
      {error && <p role="alert" className="mb-4 text-base text-error">{error}</p>}
      <button className="btn btn-primary w-full" disabled={sending}>{sending ? "Sending" : label}</button>
    </div>
  );
}
