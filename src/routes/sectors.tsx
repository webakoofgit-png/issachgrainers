import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-layout";
import { pageHead } from "@/lib/catalog";
import { ArrowRight } from "lucide-react";
const title = "Sectors",
  intro =
    "How raised floors support building services, equipment and changing layouts across six sectors.";
export const Route = createFileRoute("/sectors")({
  head: () => pageHead(title, intro),
  component: Page,
});
const sectors = [
  [
    "Commercial offices",
    "office",
    "Removable panels keep power, data and air distribution accessible as desks move or tenants change.",
  ],
  [
    "Data centres",
    "data-centres",
    "High-load pedestals and floor grilles support equipment layouts, cable routes and cooling air distribution.",
  ],
  [
    "Airports and transport",
    "airport",
    "Terminals need accessible routes for power, communications and security systems in busy circulation areas.",
  ],
  [
    "Industrial facilities",
    "industrial",
    "Service platforms and control rooms require space for equipment connections, maintenance and alterations.",
  ],
  [
    "Leisure and hospitality",
    "leisure-1",
    "Hotels, venues and gyms use raised floors to conceal services while retaining access between fit-outs.",
  ],
  [
    "Retail",
    "retail",
    "Store layouts change frequently. Underfloor power and data routes let teams reposition displays and tills.",
  ],
] as const;
function Page() {
  return (
    <>
      <PageHeading title={title} intro={intro} image="data-centres" />
      <section className="wrap blockpad">
        <div className="triptych showcase">
          {sectors.map(([name, file, copy]) => (
            <div key={name}>
              <img loading="lazy" src={"/images/" + file + ".jpg"} alt="" />
              <h3>{name}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
        <div className="actions">
          <Link className="action dark" to="/projects">
            View projects <ArrowRight />
          </Link>
          <Link className="more" to="/products">
            Compare products <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
