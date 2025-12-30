import { cn } from "@/lib/utils";

type AdPlaceholderProps = {
  className?: string;
};

export default function AdPlaceholder({ className }: AdPlaceholderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center h-24 bg-secondary/50 border border-dashed border-muted-foreground/50 rounded-lg text-muted-foreground",
        className
      )}
    >
      {/*
        In a real application, the AdSense ad unit code would be rendered here.
        This is a placeholder for demonstration and layout purposes.
      */}
      <p>Ad Placeholder</p>
    </div>
  );
}
