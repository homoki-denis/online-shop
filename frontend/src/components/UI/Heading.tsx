import React from "react";
import { cn } from "@/lib/utils";

type HeadingProps = {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
};

export default function Heading({
  children,
  level = 2,
  className = "",
}: HeadingProps) {
  const Tag: React.ElementType = `h${level}`;

  const sizeClass = {
    1: "text-4xl",
    2: "text-3xl",
    3: "text-2xl",
    4: "text-xl",
    5: "text-lg",
    6: "text-base",
  }[level];

  const defaultStyles = `font-semibold text-gray-700 ${sizeClass}`;

  return <Tag className={cn(defaultStyles, className)}>{children}</Tag>;
}
