"use client";

import { useDeferredValue, useState } from "react";
import type { Member } from "@/content/schema";
import { Portrait } from "@/components/people/ExcoWall";

/** Members directory: photo (or initials), name and title, with a name search. */
export function MemberDirectory({ members }: { members: Member[] }) {
  const [q, setQ] = useState("");
  const query = useDeferredValue(q.trim().toLowerCase());
  const shown = query
    ? members.filter((m) => `${m.name} ${m.title}`.toLowerCase().includes(query))
    : members;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <label className="block w-full sm:max-w-sm">
          <span className="kicker text-ink-soft">Find a member</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name or title"
            className="border-ink/25 mt-2 block w-full rounded-full border bg-white px-5 py-3 text-base outline-none focus:border-teal-700"
          />
        </label>
        <p
          className="font-label text-ink-soft text-sm tracking-[0.16em] uppercase"
          aria-live="polite"
        >
          {shown.length} {shown.length === 1 ? "member" : "members"}
        </p>
      </div>

      {shown.length ? (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-6">
          {shown.map((m) => (
            <li key={`${m.name}-${m.title}`}>
              <Portrait person={m} />
              <p className="mt-4 leading-tight font-semibold">{m.name}</p>
              <p className="kicker text-ink-soft mt-1.5 text-[0.75rem]">{m.title}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-h3 mt-10">No member matches “{q}”.</p>
      )}
    </div>
  );
}
