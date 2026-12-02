import { ArrowLeft, FlaskConical } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[58vh] items-center justify-center">
      <div className="max-w-md text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-xl border border-[#d7e4ec] bg-[#f2f7fa] text-[#25506f]">
          <FlaskConical className="size-5" aria-hidden="true" />
        </span>
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-700">
          404 · Page not found
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          This page is not part of the prototype
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          The address may be mistyped, or the page may not be included in this
          academic frontend stage.
        </p>
        <Button asChild className="mt-6 gap-2 bg-[#2a8b91] text-white hover:bg-[#237a80]">
          <Link to="/">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Return to dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}
