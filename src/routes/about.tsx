import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-layout";
import { pageHead } from "@/lib/catalog";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
const title = "About us";
const intro =
  "Six generations of British engineering, from a Netherton smithy to raised access floors.";
export const Route = createFileRoute("/about")({
  component: Page,
  head: () => pageHead(title, intro),
});
const milestones = [
  [
    "1864",
    "Stephen Grainger opened a smithy in Netherton, forging fittings for water, gas and steam pipes.",
  ],
  [
    "1905",
    "The workshop installed its first Samuel Platt tapping machine, bringing mechanised threading to the business.",
  ],
  [
    "1931–1956",
    "Mary Grainger took over after Isaac’s death. The next generation incorporated the business and expanded the factory.",
  ],
  [
    "1970s–1980s",
    "Grainger began supplying the raised access flooring industry. Ivan and Robin Grainger joined the business.",
  ],
  [
    "2000",
    "After a century at Baptist End Works, production moved to Century Works in Cradley Heath.",
  ],
  [
    "2014–2024",
    "Grainger marked its 150th anniversary and developed its ISO management systems. A sixth generation joined the family business.",
  ],
  ["2025", "Swift Leveller brought adjustable foundations to sheds and garden buildings."],
] as const;

const photographs = [
  [
    "newheadold-2",
    "The Grainger works",
    "Historic factory frontage with the Isaac H. Grainger & Son sign",
  ],
  ["sales-ledger", "The sales ledger", "Handwritten entries in Grainger’s sales ledger"],
  ["design3new", "On the factory floor", "A Grainger engineer welding a pedestal in the workshop"],
] as const;

function History() {
  const [photo, setPhoto] = useState(0);
  const [file, caption, alt] = photographs[photo] ?? photographs[0];
  function changePhoto(direction: number) {
    setPhoto((current) => (current + direction + photographs.length) % photographs.length);
  }
  return (
    <section id="history" className="wrap blockpad heritage" aria-labelledby="history-title">
      <div className="heritage-intro">
        <div className="eyebrow">Since 1864</div>
        <h2 id="history-title">Our history</h2>
        <p>
          Six generations of the Grainger family have made metal fittings in the Black Country, from
          forged pipework to the pedestals beneath Britain’s landmarks.
        </p>
        <figure className="heritage-gallery" aria-label="Grainger photographs">
          <img loading="lazy" src={"/images/" + file + ".jpg"} alt={alt} />
          <figcaption>
            <span aria-live="polite" aria-atomic="true">
              <small>
                0{photo + 1} / 0{photographs.length}
              </small>
              {caption}
            </span>
            <button aria-label="Previous photograph" onClick={() => changePhoto(-1)}>
              <ArrowLeft size={19} />
            </button>
            <button aria-label="Next photograph" onClick={() => changePhoto(1)}>
              <ArrowRight size={19} />
            </button>
          </figcaption>
        </figure>
      </div>
      <ol className="milestones" aria-label="Company milestones">
        {milestones.map(([period, description]) => (
          <li key={period}>
            <h3>{period}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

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

      <History />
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
