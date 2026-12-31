import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/page-header";
import { cardClass } from "@/components/admin/styles";
import { db } from "@/lib/db";
import { requireAdmin } from "@/server/session";

export const metadata: Metadata = { title: "Waiting list" };

export default async function WaitlistPage() {
  await requireAdmin();
  const [entries, total] = await Promise.all([
    db.waitlistEntry.findMany({ orderBy: { createdAt: "desc" }, take: 500 }),
    db.waitlistEntry.count(),
  ]);

  return (
    <div className="max-w-2xl space-y-4">
      <PageHeader title="Waiting list" description={`${total} signups`} />
      {total === 0 && <p>No signups yet.</p>}
      {entries.length > 0 && (
        <ul className={cardClass}>
          {entries.map((entry) => (
            <li key={entry.id} className="flex flex-wrap justify-between gap-2 border-b py-2 last:border-0">
              <span className="break-all">
                <a href={`mailto:${entry.email}`} className="underline">{entry.email}</a>
                {entry.name && ` · ${entry.name}`}
              </span>
              <span className="text-sm text-muted-foreground">{entry.createdAt.toLocaleDateString("en-GB")}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
