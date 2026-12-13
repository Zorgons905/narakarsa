"use client";

import { InputHTMLAttributes, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/1_atoms";

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  helperText?: string;
  error?: string;
}

export function PasswordInput({
  label = "Password",
  helperText,
  error,
  className,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-1.5">
      <div className="relative">
        <Input
          label={label}
          type={visible ? "text" : "password"}
          error={error}
          className={className ? `pr-12 ${className}` : "pr-12"}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}
          className="absolute right-1 bottom-1.5 flex h-9 w-10 items-center justify-center rounded-lg text-on-surface-muted transition hover:text-on-surface"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {helperText && <p className="px-1 text-xs text-on-surface-muted">{helperText}</p>}
    </div>
  );
}