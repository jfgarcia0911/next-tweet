import React from "react";
import { IconProps } from "@/types/IconProps";

export default function HomeIcon({active, className, ...props}: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill={active ? "currentColor" : "none"}
      className={`w-6 h-6 block ${className ?? ""}`}
      {...props}
    >
      <path d="M1 6V15H6V11C6 9.89543 6.89543 9 8 9C9.10457 9 10 9.89543 10 11V15H15V6L8 0L1 6Z" 
      stroke="currentColor"/>
    </svg>
  );
}
