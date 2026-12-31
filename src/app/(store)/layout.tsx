import { cookies } from "next/headers";
import { AgeGate } from "@/components/store/age-gate";
import { Footer } from "@/components/store/footer";
import { Header } from "@/components/store/header";
import { LiveChat } from "@/components/store/live-chat";
import { OfferPopup } from "@/components/store/offer-popup";
import { holidayActive } from "@/lib/discounts";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const verified = (await cookies()).has("age_ok");

  return (
    <>
      {!verified && <AgeGate />}
      {verified && holidayActive() && <OfferPopup />}
      {verified && <LiveChat />}
      <div inert={!verified} className="flex flex-1 flex-col">
        <Header />
        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6">{children}</main>
        <Footer />
      </div>
    </>
  );
}
