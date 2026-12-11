import { SITE, withUtm } from "@/data/site.ts";

/** Every "Order Now" on the site goes to Toast online ordering, tagged so Toast reports show it came from the website. */
export function OrderButton({ from, className = "btn btn-primary", children = "Order Now" }: { from: string; className?: string; children?: React.ReactNode }) {
  return (
    <a className={className} href={withUtm(SITE.orderUrl, from)}>
      {children}
    </a>
  );
}
