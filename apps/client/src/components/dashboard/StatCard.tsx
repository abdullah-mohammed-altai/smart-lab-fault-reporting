import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type StatTone = "navy" | "amber" | "blue" | "green";

const toneStyles: Record<
  StatTone,
  { iconBox: string; accent: string }
> = {
  navy: {
    iconBox: "border-[#d5e1ec] bg-[#eef4f9] text-[#244b6f]",
    accent: "bg-[#244b6f]",
  },
  amber: {
    iconBox: "border-[#f0dcb5] bg-[#fff7e7] text-[#a56709]",
    accent: "bg-[#c98a2e]",
  },
  blue: {
    iconBox: "border-[#d0e0f3] bg-[#eff5fd] text-[#255b9b]",
    accent: "bg-[#2f6fab]",
  },
  green: {
    iconBox: "border-[#cce8da] bg-[#eef9f3] text-[#17724f]",
    accent: "bg-[#3c8b6a]",
  },
};

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone,
  loading = false,
}: {
  label: string;
  value: number;
  hint: string;
  icon: LucideIcon;
  tone: StatTone;
  loading?: boolean;
}) {
  const styles = toneStyles[tone];

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card p-5 card-shadow">
      <span
        aria-hidden="true"
        className={cn("absolute inset-x-0 top-0 h-[2px] opacity-70", styles.accent)}
      />
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-medium leading-5 text-slate-500">{label}</p>
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg border",
            styles.iconBox,
          )}
        >
          <Icon className="size-[17px]" aria-hidden="true" />
        </span>
      </div>
      {loading ? (
        <div className="mt-3 h-8 w-12 animate-pulse rounded-md bg-slate-200" />
      ) : (
        <p className="mt-2.5 text-[30px] font-semibold leading-none tracking-tight tabular-nums text-slate-900">
          {value}
        </p>
      )}
      <p className="mt-2 text-[11px] leading-4 text-slate-400">{hint}</p>
    </div>
  );
}
