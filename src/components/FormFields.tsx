import React from 'react';
import { AlertCircleIcon, CheckCircle2Icon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const inputClasses =
'w-full border border-forest-900/15 bg-ivory px-4 py-3 text-[15px] text-charcoal placeholder:text-warmgrey/70 transition-[border-color,box-shadow] duration-200 ease-premium focus:border-forest-800 focus:outline-none';

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  error?: string;
  hint?: string;
  className?: string;
  inputMode?: 'text' | 'tel' | 'email' | 'numeric';
};

export function Field({
  id,
  label,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
  error,
  hint,
  className,
  inputMode
}: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block font-display text-[11px] font-bold uppercase tracking-overline text-graphite">
        
        {label}
        {required ? <span className="text-terracotta"> *</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        value={value}
        required={required}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={twMerge(inputClasses, error && 'border-terracotta')} />
      
      {hint && !error ?
      <p id={`${id}-hint`} className="mt-2 text-[12.5px] text-warmgrey">
          {hint}
        </p> :
      null}
      {error ?
      <p
        id={`${id}-error`}
        className="mt-2 flex items-center gap-1.5 text-[12.5px] text-terracotta">
        
          <AlertCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p> :
      null}
    </div>);

}

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  required?: boolean;
  error?: string;
  className?: string;
};

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  required,
  error,
  className
}: SelectFieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block font-display text-[11px] font-bold uppercase tracking-overline text-graphite">
        
        {label}
        {required ? <span className="text-terracotta"> *</span> : null}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={twMerge(inputClasses, error && 'border-terracotta')}>
        
        <option value="">Please select</option>
        {options.map((option) =>
        <option key={option} value={option}>
            {option}
          </option>
        )}
      </select>
      {error ?
      <p
        id={`${id}-error`}
        className="mt-2 flex items-center gap-1.5 text-[12.5px] text-terracotta">
        
          <AlertCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p> :
      null}
    </div>);

}

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  required,
  placeholder,
  error,
  className
}: Omit<FieldProps, 'type' | 'hint' | 'inputMode'>) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block font-display text-[11px] font-bold uppercase tracking-overline text-graphite">
        
        {label}
        {required ? <span className="text-terracotta"> *</span> : null}
      </label>
      <textarea
        id={id}
        name={id}
        rows={5}
        value={value}
        required={required}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={twMerge(inputClasses, 'resize-y', error && 'border-terracotta')} />
      
      {error ?
      <p
        id={`${id}-error`}
        className="mt-2 flex items-center gap-1.5 text-[12.5px] text-terracotta">
        
          <AlertCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p> :
      null}
    </div>);

}

type CheckboxGroupProps = {
  legend: string;
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
  error?: string;
};

export function CheckboxGroup({
  legend,
  options,
  selected,
  onToggle,
  error
}: CheckboxGroupProps) {
  return (
    <fieldset>
      <legend className="mb-3 font-display text-[11px] font-bold uppercase tracking-overline text-graphite">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const checked = selected.includes(option);
          return (
            <label
              key={option}
              className={twMerge(
                'cursor-pointer select-none border px-3.5 py-2 text-[13.5px] transition-[background-color,border-color,color] duration-200 ease-premium',
                checked ?
                'border-forest-800 bg-forest-800 text-ivory' :
                'border-forest-900/15 bg-ivory text-graphite hover:border-forest-800/50'
              )}>
              
              <input
                type="checkbox"
                className="sr-only"
                checked={checked}
                onChange={() => onToggle(option)} />
              
              {option}
            </label>);

        })}
      </div>
      {error ?
      <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-terracotta">
          <AlertCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p> :
      null}
    </fieldset>);

}

export function FormStatus({
  state,
  successTitle,
  successText




}: {state: 'success' | 'error';successTitle: string;successText: string;}) {
  if (state === 'error') {
    return (
      <div
        role="alert"
        className="flex gap-3 border-l-2 border-terracotta bg-terracotta/10 p-5">
        
        <AlertCircleIcon
          className="mt-0.5 h-5 w-5 shrink-0 text-terracotta"
          aria-hidden="true" />
        
        <div>
          <h3 className="font-display text-[15px] font-bold text-charcoal">
            Please review the highlighted fields
          </h3>
          <p className="mt-1 text-[14px] text-graphite">
            A few required details are missing or incomplete.
          </p>
        </div>
      </div>);

  }

  return (
    <div
      role="status"
      className="flex gap-3 border-l-2 border-botanical bg-sage-100 p-5">
      
      <CheckCircle2Icon
        className="mt-0.5 h-5 w-5 shrink-0 text-botanical"
        aria-hidden="true" />
      
      <div>
        <h3 className="font-display text-[15px] font-bold text-forest-900">
          {successTitle}
        </h3>
        <p className="mt-1 text-[14px] text-graphite">{successText}</p>
      </div>
    </div>);

}