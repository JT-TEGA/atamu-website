import { events } from "@/content/events";
import { buildICS } from "@/lib/calendar";

/** GET /events/:slug/calendar.ics → downloadable calendar file (PRD AC8.3). */
export async function GET(_req: Request, ctx: RouteContext<"/events/[slug]/calendar.ics">) {
  const { slug } = await ctx.params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return new Response("Not found", { status: 404 });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return new Response(buildICS(event, siteUrl), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}.ics"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
