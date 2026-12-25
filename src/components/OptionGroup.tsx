interface OptionGroupProps<T> {
  label: string;
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
}

export function OptionGroup<T extends string | number>({
  label,
  options,
  value,
  onChange,
  disabled,
}: OptionGroupProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex p-1 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          disabled={disabled}
          onClick={() => onChange(option.value)}
          className={`px-3 py-1.5 rounded-lg font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer disabled:cursor-default disabled:opacity-60 ${
            option.value === value
              ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
