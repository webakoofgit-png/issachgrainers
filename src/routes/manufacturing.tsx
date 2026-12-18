import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-layout";
import { pageHead } from "@/lib/catalog";
import { ArrowRight } from "lucide-react";
import { documents } from "@/lib/catalog";
import { Downloads } from "@/components/catalog";
const title = "Manufacturing";
const intro = "From design to final checks, our engineers work on site in Cradley Heath.";
export const Route = createFileRoute("/manufacturing")({
  component: Page,
  head: () => pageHead(title, intro),
});
function Page() {
  return (
    <>
      <PageHeading title={title} intro={intro} image="manufac-4" />
      <section id="manufacture" className="tint">
        <div className="wrap blockpad split">
          <div>
            <div className="eyebrow">Made to specification</div>
            <h2>Design &amp; manufacture</h2>
            <p>
              At Isaac H. Grainger, we manufacture on site, working closely with you through every
              stage of the process. Our Cradley Heath team can adapt a component to your project
              when a standard part won’t fit.
            </p>
            <p>
              We check quality throughout production, from sourcing steel to finishing individual
              parts. For non-standard heights, loads or finishes, talk directly to our engineering
              team.
            </p>
            <Link className="more" to="/contact">
              Discuss a bespoke part <ArrowRight />
            </Link>
          </div>
          <div className="factory-photos">
            <img
              loading="lazy"
              src="/images/newmanufacturepic.jpg"
              alt="Grainger manufacturing process"
            />
            <img
              loading="lazy"
              src="/images/design-new.jpg"
              alt="Work on the Grainger production line"
            />
          </div>
        </div>
      </section>
      <section className="wrap blockpad history">
        <div className="eyebrow">Design and development</div>
        <h2>From drawing to delivery</h2>
        <p>
          <b>01 · Technical review</b>Our engineers review loads, floor build-up, available void and
          site constraints with the contractor.
        </p>
        <p>
          <b>02 · System selection</b>We match the panel and stringer layout to a standard range or
          develop a bespoke design.
        </p>
        <p>
          <b>03 · Production</b>Our team rolls threads, cuts tubes and checks components during
          manufacture and assembly.
        </p>
        <p>
          <b>04 · Dispatch</b>Stock and packing schedules follow the installation programme so
          deliveries can arrive in phases.
        </p>
        <p>
          <b>05 · Site support</b>Engineers stay available during fitting to resolve questions about
          compatibility, adjustments and finishes.
        </p>
        <div className="photo-pair">
          <img loading="lazy" src="/images/design-define-requirement.jpg" alt="Design review" />
          <img loading="lazy" src="/images/despatching.jpg" alt="Dispatch at Century Works" />
        </div>
      </section>
      <section className="tint">
        <div className="wrap blockpad split">
          <div>
            <div className="eyebrow">Bespoke engineering</div>
            <h2>Special applications</h2>
            <p>
              For flood-prone locations we developed raised supports with corrosion-resistant
              finishes. For rotating vehicle displays we designed adjustable assemblies to
              accommodate the moving platform.
            </p>
            <Link className="more" to="/sectors">
              Sectors we supply <ArrowRight />
            </Link>
          </div>
          <img src="/images/CAD.jpg" loading="lazy" alt="Engineering design at Grainger" />
        </div>
      </section>
      <section className="wrap blockpad">
        <div className="eyebrow">Quality and sustainability</div>
        <h2>Standards and certificates</h2>
        <div className="triptych showcase">
          <div>
            <img loading="lazy" src="/images/quality-4-1b2.jpg" alt="" />
            <h3>Quality control</h3>
            <p>
              The British Assessment Bureau conducts annual audits of our ISO 9001 quality and ISO
              14001 environmental management systems.
            </p>
          </div>
          <div>
            <img loading="lazy" src="/images/sustainability-panels.jpg" alt="" />
            <h3>Renewable energy</h3>
            <p>
              Our 1,400 m² solar installation supplies the factory and offices. The grounds also
              include spaces for bees, birds and other wildlife.
            </p>
          </div>
          <div>
            <img loading="lazy" src="/images/weld-1.jpg" alt="" />
            <h3>Responsible materials</h3>
            <p>
              We source locally where possible, offer recycled and lower-carbon options, and use
              steel components that can be recovered at the end of their service life.
            </p>
          </div>
        </div>
        <Downloads items={documents.slice(6, 10)} />
      </section>
    </>
  );
}
