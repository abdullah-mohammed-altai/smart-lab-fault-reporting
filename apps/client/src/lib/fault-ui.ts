import type { FaultPriority, FaultStatus } from "@/types";

export const statusStyles: Record<FaultStatus, string> = {
  Open: "border-[#f0d9a8] bg-[#fff8e8] text-[#8a5a00]",
  "In Progress": "border-[#cddff4] bg-[#edf4fd] text-[#1f4f8f]",
  Resolved: "border-[#c6e6d4] bg-[#eaf7f0] text-[#176b47]",
};

export const statusDotStyles: Record<FaultStatus, string> = {
  Open: "bg-[#c27a08]",
  "In Progress": "bg-[#2563a8]",
  Resolved: "bg-[#16805a]",
};

export const priorityStyles: Record<FaultPriority, string> = {
  Low: "border-[#d8e4ed] bg-[#f0f5f9] text-[#42617a]",
  Medium: "border-[#f0d9a8] bg-[#fff8e8] text-[#8a5a00]",
  High: "border-[#f2cfca] bg-[#fdf1ef] text-[#a3372b]",
};

export const priorityDotStyles: Record<FaultPriority, string> = {
  Low: "bg-[#6b879c]",
  Medium: "bg-[#c27a08]",
  High: "bg-[#bb3b2e]",
};
