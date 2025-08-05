import React from 'react';
import clsx from 'clsx';

export function Button({ children, variant = 'primary', ...props }) {
  const baseStyles = 'px-4 py-2 rounded-lg font-semibold transition focus:outline-none';
  const variants = {
    primary: 'bg-airbnb-red text-white hover:bg-airbnb-red-dark',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
  };

  return (
    <button className={clsx(baseStyles, variants[variant])} {...props}>
      {children}
    </button>
  );
}
