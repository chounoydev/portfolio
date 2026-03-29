"use client";

import * as React from "react";

// Extend standard input props
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

// Forward ref for React input component
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black ${className}`}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";