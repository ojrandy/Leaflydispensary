import Image from "next/image";
import icon from "@/app/icon.svg";
import { store } from "@/config/store";

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5 font-heading">
      <Image src={icon} alt="" width={40} height={40} unoptimized className="size-9 sm:size-10" />
      <span className="leading-none">
        <span className="block tracking-tight">{store.name}</span>
        <span className="mt-1 block font-sans text-[9px] font-semibold tracking-[0.28em] text-accent uppercase">
          Delivery &amp; pickup
        </span>
      </span>
    </span>
  );
}
