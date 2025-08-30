import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      className={cn(
        "font-headline text-2xl font-bold text-primary transition-colors hover:text-primary/90",
        className
      )}
    >
      Capital B
    </a>
  );
}
