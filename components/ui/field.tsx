"use client";

import * as React from "react";

// Wrapper for a single field
export function Field({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`space-y-2 ${className}`} {...props}>
      {children}
    </div>
  );
}

// Label for a field
export function FieldLabel({
  className = "",
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={`text-sm font-medium ${className}`} {...props} />;
}

// Display field errors (supports array of objects with 'message')
export interface FieldErrorProps {
  errors?: { message?: string }[];
}

export function FieldError({ errors }: FieldErrorProps) {
  if (!errors || errors.length === 0) return null;

  return <p className="text-sm text-red-500">{errors[0]?.message}</p>;
}

// Group multiple fields together
export function FieldGroup({ children }: { children: React.ReactNode }) {
  return <div className="space-y-4">{children}</div>;
}