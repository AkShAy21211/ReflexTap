import { cn } from "@/lib/utils";

type AdPlaceholderProps = {
  className?: string;
};

/**
 * A placeholder component for displaying ads. In a real-world scenario, this
 * component would contain the ad unit code from a service like Google AdSense.
 * 
 * ** HOW TO ADD YOUR AD UNIT **
 * 1. In your AdSense account, create a new Display Ad unit.
 * 2. AdSense will give you a code snippet that looks like `<ins class="adsbygoogle">...`.
 * 3. Paste that snippet inside the `div` below, replacing the placeholder content.
 * 
 * @param {AdPlaceholderProps} props - The component props.
 * @param {string} [props.className] - Optional additional CSS classes.
 */
export default function AdPlaceholder({ className }: AdPlaceholderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center h-24 bg-secondary/50 border border-dashed border-muted-foreground/50 rounded-lg text-muted-foreground",
        className
      )}
    >
      {/* Your AdSense ad unit code will go here */}
      <p>Ad Placeholder</p>
    </div>
  );
}
