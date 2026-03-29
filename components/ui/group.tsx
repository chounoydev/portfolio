"use client";

import * as React from "react";

// Wrapper for inputs and addons
export function InputGroup({ children }: { children: React.ReactNode }) {
  return <div className="relative w-full">{children}</div>;
}

// Textarea input inside InputGroup
export function InputGroupTextarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      {...props}
      className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
    />
  );
}

// Addon inside InputGroup (e.g., small text or icon)
export function InputGroupAddon({
  children,
  align = "end",
}: {
  children: React.ReactNode;
  align?: "start" | "end" | "block-end";
}) {
  // Tailwind classes based on align
  let positionClasses = "absolute bottom-1 text-xs text-gray-500";

  if (align === "start") {
    positionClasses += " left-2";
  } else if (align === "end") {
    positionClasses += " right-2";
  } else if (align === "block-end") {
    positionClasses += " left-2 right-2 text-right";
  }

  return <div className={positionClasses}>{children}</div>;
}

// Simple text wrapper for addon content
export function InputGroupText({ children }: { children: React.ReactNode }) {
  return <span>{children}</span>;
}