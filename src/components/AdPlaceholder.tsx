import { cn } from "@/lib/utils";

type AdPlaceholderProps = {
  className?: string;
};

/**
 * A placeholder component for displaying ads. This component contains the ad unit
 * code from a service like Google AdSense. It renders a placeholder in development
 * to help with layout, but can be configured to show nothing on a live site.
 * 
 * ** HOW TO ADD YOUR AD UNIT (PART 2) **
 * 1. In your AdSense account, create a new "Display Ad" unit.
 * 2. AdSense will give you a code snippet that starts with `<ins class="adsbygoogle">...`.
 * 3. Paste that entire snippet inside the `div` below, replacing the placeholder paragraph.
 * 
 * @param {AdPlaceholderProps} props - The component props.
 * @param {string} [props.className] - Optional additional CSS classes.
 */
export default function AdPlaceholder({ className }: AdPlaceholderProps) {
  return (
    <div className={cn("flex items-center justify-center h-60 w-full bg-secondary/30 border-2 border-dashed border-secondary rounded-lg", className)}>
      {/* Your AdSense ad unit code goes here. Replace the <p> tag below. */}
      <ins className="adsbygoogle"
     style={
      {
        display:"block"
      }
     }
     data-ad-client="ca-pub-4305747099335984"
     data-ad-slot="1365875293"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>
    </div>
  );
}
