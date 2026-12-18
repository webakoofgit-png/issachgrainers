import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-layout";
import { pageHead, documents } from "@/lib/catalog";
import { Downloads } from "@/components/catalog";
import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
const title = "Downloads",
  intro = "Find technical specifications, test results, certificates and safety data sheets.";
export const Route = createFileRoute("/downloads")({
  head: () => pageHead(title, intro),
  component: Page,
});
const sections = [
  ["Flooring pedestals", documents.slice(0, 4)],
  ["Caravan stands", documents.slice(4, 6)],
  ["Quality and sustainability", documents.slice(6, 10)],
  ["Safety data sheets", documents.slice(10)],
] as const;
function Page() {
  const [query, setQuery] = useState("");
  const groups = sections
    .map(([label, files]) => ({
      label,
      items: files.filter(([name, file]) =>
        (label + " " + name + " " + file).toLowerCase().includes(query.trim().toLowerCase()),
      ),
    }))
    .filter((g) => g.items.length);
  return (
    <>
      <PageHeading title={title} intro={intro} image="downloads-back" />
      <div className="wrap blockpad resource-list">
        <div className="searchline">
          <Search size={21} />
          <input
            type="search"
            aria-label="Search documents"
            placeholder="Search documents"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <small aria-live="polite">
            {groups.reduce((count, g) => count + g.items.length, 0)} PDFs
          </small>
        </div>
        {groups.map(({ label, items }) => (
          <section key={label}>
            <h2>{label}</h2>
            <Downloads items={items} />
          </section>
        ))}
        {!groups.length && (
          <button onClick={() => setQuery("")}>No matching files. Clear search</button>
        )}
        <Link
          to="/products/$slug"
          params={{ slug: "caravan-stands" }}
          hash="testing"
          className="more"
        >
          Caravan stand load testing <ArrowRight />
        </Link>
      </div>
    </>
  );
}
