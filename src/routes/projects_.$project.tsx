import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeading } from "@/components/site-layout";
import { projects } from "@/lib/projects";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/projects_/$project")({
  loader: ({ params }) => {
    const p = projects.find((p) => p.slug === params.project);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData: p }) => (p ? pageHead(p.name, p.spec) : {}),
  component: Page,
});
function Page() {
  const p = Route.useLoaderData();
  return (
    <>
      <PageHeading title={p.name} intro={p.city + "  ·  " + p.spec} image={p.banner} />
      <section className="wrap blockpad">
        <div className="metrics">
          {p.facts.map(([value, name]) => (
            <div key={name}>
              <strong>{value}</strong>
              {name}
            </div>
          ))}
        </div>
        <div className="split story">
          <img src={"/images/" + p.image + ".jpg"} alt={p.name} />
          <div>
            <div className="eyebrow">Case study</div>
            <h2>The project</h2>
            <p>{p.brief}</p>
            <p>{p.result}</p>
            <Link className="more" to="/products/$slug" params={{ slug: "flooring-pedestals" }}>
              Explore flooring pedestals <ArrowRight />
            </Link>
          </div>
        </div>
        {p.gallery.length > 0 && (
          <div className="photo-pair">
            {p.gallery.map((file) => (
              <img key={file} src={"/images/" + file + ".jpg"} alt={p.name} loading="lazy" />
            ))}
          </div>
        )}
        <Link to="/projects" className="more">
          All projects <ArrowRight />
        </Link>
      </section>
    </>
  );
}
