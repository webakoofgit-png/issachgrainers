import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-layout";
import { pageHead } from "@/lib/catalog";
import { ArrowRight } from "lucide-react";
const title = "About us";
const intro =
  "Six generations of British engineering, from a Netherton smithy to raised access floors.";
export const Route = createFileRoute("/about")({
  component: Page,
  head: () => pageHead(title, intro),
});
function Page() {
  const principles = [
    [
      "warranty",
      "Warranty",
      "We check products throughout production against the manufacturing standards for each range.",
    ],
    [
      "flag",
      "British design",
      "Our UK team designs and manufactures the full range, from standard fittings to bespoke components.",
    ],
    [
      "quality",
      "Quality",
      "Our engineers check designs and finished components for consistent performance.",
    ],
    [
      "ethical",
      "Ethical sourcing",
      "We consider where materials come from and how our choices affect the environment.",
    ],
  ] as const;

  return (
    <>
      <PageHeading title={title} intro={intro} image="newhead-3" />
      <section id="why" className="tint">
        <div className="wrap blockpad split">
          <img loading="lazy" src="/images/design3new.jpg" alt="Inside the Grainger factory" />
          <div>
            <div className="eyebrow">About us</div>
            <h2>British engineering since 1864</h2>
            <p>
              Isaac H. Grainger’s is the sole UK manufacturer of raised access flooring pedestals.
              Our pedestals are tested and approved for use with all major raised access flooring
              systems.
            </p>
            <p>
              Whether you need standard components or a custom design, our engineers help you choose
              the right support, plan delivery and resolve installation questions.
            </p>
            <Link to="/manufacturing" className="more">
              How we manufacture <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="wrap principles">
          <h2>Why Graingers?</h2>
          <div className="grid4">
            {principles.map(([icon, title, copy]) => (
              <div key={icon}>
                <img src={"/images/" + icon + ".png"} alt="" loading="lazy" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap blockpad history">
        <div className="photo-pair archive">
          <img loading="lazy" src="/images/newheadold-2.jpg" alt="Grainger company archive" />
          <img loading="lazy" src="/images/sales-ledger.jpg" alt="Historic sales ledger" />
        </div>
        <div className="eyebrow">Since 1864</div>
        <h2>Our history</h2>
        <p>
          <b>1864</b> Stephen Grainger opened a smithy in Netherton, forging fittings for water, gas
          and steam pipes.
        </p>
        <p>
          <b>1905</b> The first Samuel Platt tapping machine brought mechanised threading into the
          workshop.
        </p>
        <p>
          <b>1931–1956</b> Mary Grainger took over after Isaac’s death. The next generation
          incorporated the business and expanded factory capacity.
        </p>
        <p>
          <b>1970s and 1980s</b> The company began supplying the raised access flooring industry.
          Ivan and Robin Grainger joined the business.
        </p>
        <p>
          <b>2000</b> After a century at Baptist End Works, production moved to Century Works in
          Cradley Heath.
        </p>
        <p>
          <b>2014–2024</b> Grainger celebrated 150 years in business and developed its ISO
          management systems. A sixth generation joined the family business.
        </p>
        <p>
          <b>2025</b> Swift Leveller brought adjustable foundations to sheds and garden buildings.
        </p>
      </section>
      <section className="tint">
        <div className="wrap blockpad split">
          <img
            loading="lazy"
            src="/images/international.jpg"
            alt="Grainger international operations"
          />
          <div>
            <div className="eyebrow">International supply</div>
            <h2>From the Black Country to global markets</h2>
            <p>
              Most production remains in the UK. Our facility in India adds capacity, and
              distributors and contractors coordinate supply across Europe, the Middle East, Asia
              and Africa.
            </p>
            <p>
              For international enquiries, include your project location, specification and delivery
              programme.
            </p>
            <a className="more" href="mailto:info@isaacgrainger.co.uk">
              info@isaacgrainger.co.uk <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap blockpad split">
        <div>
          <div className="eyebrow">People</div>
          <h2>Meet the team</h2>
          <p>Get to know the people who design, make and supply your flooring components.</p>
          <Link className="more" to="/team">
            Our team <ArrowRight />
          </Link>
          <Link className="more" to="/news">
            News and events <ArrowRight />
          </Link>
        </div>
        <img loading="lazy" src="/images/team1-4.jpg" alt="The Grainger team" />
      </section>
    </>
  );
}
