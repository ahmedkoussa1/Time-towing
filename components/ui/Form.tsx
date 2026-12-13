interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...rest }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-muted mb-1">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-lg border px-3 py-2 text-ink bg-card transition focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${
          error ? 'border-danger' : 'border-line'
        } ${className || ''}`}
        {...rest}
      />
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className, id, ...rest }: TextareaProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-muted mb-1">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={3}
        className={`w-full rounded-lg border px-3 py-2 text-ink bg-card transition focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${
          error ? 'border-danger' : 'border-line'
        } ${className || ''}`}
        {...rest}
      />
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, options, className, id, ...rest }: SelectProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-muted mb-1">
          {label}
        </label>
      )}
      <select
        id={inputId}
        className={`w-full rounded-lg border px-3 py-2 text-ink bg-card transition focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${
          error ? 'border-danger' : 'border-line'
        } ${className || ''}`}
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'ghost' | 'success';
}

export function Button({ variant = 'primary', className, children, ...rest }: ButtonProps) {
  const base = 'rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-50 disabled:pointer-events-none';
  const variants: Record<string, string> = {
    primary: 'bg-primary text-ink hover:bg-primary/90',
    danger: 'bg-danger text-white hover:bg-danger/90',
    ghost: 'border border-line text-ink hover:bg-card/50',
    success: 'bg-success text-white hover:bg-success/90',
  };
  return (
    <button className={`${base} ${variants[variant]} ${className || ''}`} {...rest}>
      {children}
    </button>
  );
}

export function FormField({ label, error, children }: { label?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      {label && <label className="block text-xs font-semibold text-muted mb-1">{label}</label>}
      {children}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
