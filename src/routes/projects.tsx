import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/site-layout";
import { projects } from "@/lib/projects";
import { pageHead } from "@/lib/catalog";
const title = "Our projects",
  intro =
    "Explore six installations across London and Birmingham, from Grade II listed buildings to high-rise offices.";
export const Route = createFileRoute("/projects")({
  head: () => pageHead(title, intro),
  component: Page,
});
function Page() {
  const [city, setCity] = useState("All");
  const filtered = projects.filter((p) => city === "All" || p.city === city);
  return (
    <>
      <PageHeading title={title} intro={intro} image="projects-back" />
      <section className="wrap blockpad projects-page">
        <div className="cities">
          {["All", "London", "Birmingham"].map((c) => (
            <button key={c} aria-pressed={city === c} onClick={() => setCity(c)}>
              {c}
            </button>
          ))}
          <small aria-live="polite">{filtered.length} projects</small>
        </div>
        <div className="grid4">
          {filtered.map((p) => (
            <article key={p.slug}>
              <Link to="/projects/$project" params={{ project: p.slug }}>
                <img src={"/images/" + p.image + ".jpg"} loading="lazy" alt="" />
                <small>{p.city}</small>
                <h3>
                  {p.name}
                  <ArrowUpRight />
                </h3>
                <p>{p.spec}</p>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
