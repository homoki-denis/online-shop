import React from "react";

type InputProps = {
  name: string;
  value: string | number;
  placeholder?: string;
  type?: string;
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function Input({
  name,
  value,
  placeholder,
  type = "text",
  required = false,
  onChange,
}: InputProps) {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="border rounded-md p-2"
      required={required}
    />
  );
}
