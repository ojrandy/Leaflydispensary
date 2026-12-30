import { NotFoundMessage } from "@/components/store/not-found-message";

// Addresses that match no route have no store layout around them.
export default function NotFound() {
  return (
    <main className="px-4">
      <NotFoundMessage />
    </main>
  );
}
