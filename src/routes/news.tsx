import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-layout";
import { pageHead } from "@/lib/catalog";
import { ArrowRight } from "lucide-react";
const title = "News & events",
  intro = "Updates from the factory, our engineering team and the buildings we supply.";
export const Route = createFileRoute("/news")({
  head: () => pageHead(title, intro),
  component: Page,
});
const news = [
  [
    "Quality management",
    "ISO 9001 at Century Works",
    "quality-4-1b2",
    "The British Assessment Bureau audits the quality system each year. Our production teams inspect components at several stages, from steel selection to finished assembly.",
    "/downloads",
  ],
  [
    "Sustainability",
    "Solar energy for the factory",
    "sustainability-panels",
    "A 1,400 m² solar installation supplies electricity to the factory and offices. Alongside local sourcing and recycled materials, this reduces reliance on energy from outside the site.",
    "/manufacturing",
  ],
  [
    "British manufacturing",
    "Keeping production in the Black Country",
    "weld-1",
    "Manufacturing in Cradley Heath keeps specialist skills close to the design team. Engineers can review production changes directly with the people making the components.",
    "/about",
  ],
  [
    "Product development",
    "Beyond standard floor heights",
    "CAD",
    "Specialist ramp supports and custom assemblies help contractors solve changes in level. The design team also develops corrosion-resistant supports for exposed environments.",
    "/products",
  ],
  [
    "Project delivery",
    "Supporting commercial fit-outs",
    "despatching",
    "Stock held at Century Works supports phased deliveries for offices, data centres and specialist construction. The team coordinates dispatch with contractors and distributors.",
    "/projects",
  ],
] as const;
function Page() {
  return (
    <>
      <PageHeading title={title} intro={intro} image="newhead-3" />
      <section className="wrap blockpad">
        <div className="triptych showcase">
          {news.map(([topic, name, file, copy, to]) => (
            <div key={name}>
              <img loading="lazy" src={"/images/" + file + ".jpg"} alt="" />
              <small>{topic}</small>
              <h3>{name}</h3>
              <p>{copy}</p>
              <Link to={to} className="more">
                Explore {to.slice(1) === "about" ? "our history" : to.slice(1)} <ArrowRight />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
