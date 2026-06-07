import React from 'react';

export default function Button({ 
  children, 
  onClick, 
  type = "button", 
  variant = "primary", // primary | secondary | dark
  className = "", 
  disabled = false,
  ...props 
}) {
  let btnClass = "btn-brutal";
  if (variant === "secondary") btnClass = "btn-brutal-secondary";
  if (variant === "dark") btnClass = "btn-brutal-dark";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${btnClass} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
