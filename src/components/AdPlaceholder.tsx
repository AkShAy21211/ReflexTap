import { cn } from "@/lib/utils";

type AdPlaceholderProps = {
  className?: string;
};

/**
 * A placeholder component for displaying ads. In a real-world scenario, this
 * component would contain the ad unit code from a service like Google AdSense.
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
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4305747099335984"
     crossOrigin="anonymous"></script>
<ins className="adsbygoogle"
     style={{
      display:"block"
     }}
     data-ad-client="ca-pub-4305747099335984"
     data-ad-slot="1365875293"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>
      <p>Ad Placeholder</p>
    </div>
  );
}
