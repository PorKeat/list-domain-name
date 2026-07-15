import { Check, X } from "lucide-react";

export interface DomainResult {
  domain: string;
  available: boolean;
  price: number | null;
}

interface DomainCardProps {
  result: DomainResult;
}

export function DomainCard({ result }: DomainCardProps) {
  const { domain, available, price } = result;

  return (
    <div
      className={`flex items-center justify-between p-4 bg-card rounded-lg border transition-colors ${
        available 
          ? "border-border hover:border-primary/50 text-card-foreground" 
          : "border-border/40 text-muted-foreground bg-muted/20"
      }`}
    >
      <div className="flex items-center gap-3">
        {available ? (
          <Check className="w-5 h-5 text-green-500 shrink-0" />
        ) : (
          <X className="w-5 h-5 text-destructive/70 shrink-0" />
        )}
        <span className={`text-base font-medium ${available ? "" : "line-through opacity-70"}`}>
          {domain}
        </span>
      </div>

      <div className="flex items-center">
        {available ? (
          <span className="text-lg font-semibold">
            {price ? `$${price.toFixed(2)}` : "---"}
          </span>
        ) : (
          <span className="text-sm opacity-70">Taken</span>
        )}
      </div>
    </div>
  );
}
