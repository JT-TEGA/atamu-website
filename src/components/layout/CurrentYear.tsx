import { cacheLife } from "next/cache";

/** Copyright year, cached for a day so pages stay static (Cache Components). */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <span>{new Date().getFullYear()}</span>;
}
