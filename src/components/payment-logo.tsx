import { paymentLogos } from "@/lib/payment-logos";

/** The uploaded logo, the built-in brand mark, or a coloured badge with the initials when there is neither. */
export function PaymentLogo({ name, logo }: { name: string; logo?: string | null }) {
  const builtIn = paymentLogos[name];
  const source = logo ? `/uploads/${logo}` : builtIn && `/payment-logos/${builtIn.includes(".") ? builtIn : `${builtIn}.svg`}`;
  if (source) {
    // eslint-disable-next-line @next/next/no-img-element -- small logo, no resizing needed
    return <img src={source} alt="" className="size-10 shrink-0 rounded-lg bg-white object-contain" />;
  }
  const hue = [...name].reduce((sum, c) => sum * 31 + c.charCodeAt(0), 0) % 360;
  const words = name.replace(/[^A-Za-z0-9 ]/g, " ").split(" ").filter(Boolean);
  const initials = words.length > 1 ? words[0][0] + words[1][0] : words[0]?.slice(0, 2);
  return (
    <span
      aria-hidden="true"
      className="flex size-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white uppercase"
      style={{ backgroundColor: `hsl(${hue} 55% 34%)` }}
    >
      {initials}
    </span>
  );
}
