import { connection } from "next/server";
import { signToken } from "@/lib/forms/guard";
import { TOKEN } from "@/lib/forms/schemas";

/**
 * Signed render timestamp for the spam time trap (PRD AC20.2). It waits for the
 * request, so it streams in as a tiny dynamic hole while the rest of the page
 * stays static. Wrap it in <Suspense fallback={null}>.
 */
export async function FormToken() {
  await connection();
  return <input type="hidden" name={TOKEN} value={signToken()} />;
}
