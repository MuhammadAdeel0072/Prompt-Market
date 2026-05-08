import { forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

export const Input = forwardRef(({ label, error, className, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={twMerge(
          clsx(
            "w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all",
            error && "border-red-500 focus:ring-red-500",
            className
          )
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500 animate-fade-in-up">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
