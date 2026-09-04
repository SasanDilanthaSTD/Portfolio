import { cn } from "@/lib/utils";

export function Spotlight({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("spotlight", className)}>
      <div className="spotlight__core" />
    </div>
  );
}
