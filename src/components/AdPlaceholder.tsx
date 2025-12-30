import { cn } from "@/lib/utils";

type AdPlaceholderProps = {
  className?: string;
};

/**
 * A placeholder component for displaying ads. In a real-world scenario, this
 * component would contain the ad unit code from a service like Google AdSense.
 * By default, it renders nothing to avoid showing a placeholder on a live site.
 * 
 * ** HOW TO ADD YOUR AD UNIT **
 * 1. In your AdSense account, create a new Display Ad unit.
 * 2. AdSense will give you a code snippet that looks like `<ins class="adsbygoogle">...`.
 * 3. Paste that snippet inside the `div` below. You may want to restore the styling
 *    on the outer div to make it visible during development.
 * 
 * @param {AdPlaceholderProps} props - The component props.
 * @param {string} [props.className] - Optional additional CSS classes.
 */
export default function AdPlaceholder({ className }: AdPlaceholderProps) {
  return (
    <div className={cn(className)}>
      {/* Your AdSense ad unit code will go here */}
      <p className="text-sm text-muted-foreground">Ad Placeholder</p>
    </div>
  );
}
