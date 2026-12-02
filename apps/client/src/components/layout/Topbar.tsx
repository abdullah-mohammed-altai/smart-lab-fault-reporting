import { CalendarDays, Menu, Search } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatToday } from "@/lib/format";

export function Topbar({
  title,
  onOpenMenu,
}: {
  title: string;
  onOpenMenu: () => void;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(formatToday(new Date()));
  }, []);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    if (!term) {
      navigate("/reports");
      return;
    }
    navigate(`/reports?q=${encodeURIComponent(term)}`);
    setQuery("");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-4 py-3 sm:px-6 lg:h-[72px] lg:flex-row lg:items-center lg:gap-6 lg:px-8 lg:py-0">
        <div className="flex min-w-0 items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
          >
            <Menu className="size-5" aria-hidden="true" />
          </Button>
          <div className="min-w-0">
            <p className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:block">
              Lab operations
            </p>
            <h1 className="truncate text-[17px] font-semibold tracking-tight text-slate-900 sm:mt-0.5">
              {title}
            </h1>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2.5 lg:hidden">
            <div className="flex size-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[10px] font-semibold text-slate-600">
              LA
            </div>
          </div>
        </div>

        <form
          role="search"
          onSubmit={handleSearch}
          className="order-3 w-full lg:order-none lg:ml-auto lg:w-[310px]"
        >
          <label htmlFor="global-search" className="sr-only">
            Search fault reports by ticket ID or title
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              id="global-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
              }}
              placeholder="Search ticket ID or fault title"
              className="h-9 border-slate-200 bg-slate-50/80 pl-9 text-sm shadow-none placeholder:text-slate-400 focus-visible:bg-white"
            />
          </div>
        </form>

        <div className="hidden items-center gap-2 text-xs text-slate-500 xl:flex">
          <CalendarDays className="size-4 text-slate-400" aria-hidden="true" />
          <span className="whitespace-nowrap">{today || "Today"}</span>
        </div>

        <div className="hidden h-7 w-px bg-border xl:block" aria-hidden="true" />

        <div className="hidden items-center gap-2.5 lg:flex">
          <div className="flex size-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600">
            LA
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold leading-4 text-slate-800">
              Lab Administrator
            </p>
            <p className="text-[10px] leading-4 text-slate-400">
              Staff account
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
