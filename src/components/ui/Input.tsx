import { type InputHTMLAttributes, forwardRef } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      leadingIcon,
      trailingIcon,
      fullWidth = true,
      className = '',
      id,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint ? `${inputId}-hint` : undefined;

    const baseStyles =
      'w-full rounded-xl border bg-white px-4 py-2.5 text-body-md text-surface-900 placeholder-surface-400 transition-all duration-150 ease-out';

    const focusStyles = 'focus:outline-none focus:ring-2 focus:ring-brand-500/20';

    const stateStyles = error
      ? 'border-danger-400 focus:border-danger-500 focus:ring-danger-500/20'
      : 'border-surface-300 focus:border-brand-500';

    const disabledStyles = disabled ? 'bg-surface-50 text-surface-500 cursor-not-allowed' : '';

    const iconStyles = 'absolute inset-y-0 flex items-center pointer-events-none text-surface-400';

    return (
      <div className={`${fullWidth ? 'w-full' : ''} ${className}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-body-sm font-medium text-surface-700 mb-1.5"
          >
            {label}
            {required && (
              <span className="text-danger-500 ml-0.5" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}
        <div className="relative">
          {leadingIcon && (
            <div className={`${iconStyles} left-4`} aria-hidden="true">
              {leadingIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={`${errorId || ''} ${hintId || ''}`.trim() || undefined}
            className={`${baseStyles} ${focusStyles} ${stateStyles} ${disabledStyles} ${leadingIcon ? 'pl-11' : ''} ${trailingIcon ? 'pr-11' : ''}`}
            {...props}
          />
          {trailingIcon && (
            <div className={`${iconStyles} right-4`} aria-hidden="true">
              {trailingIcon}
            </div>
          )}
        </div>
        {error && (
          <p id={errorId} className="mt-1.5 text-body-xs text-danger-600" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={hintId} className="mt-1.5 text-body-xs text-surface-500">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';