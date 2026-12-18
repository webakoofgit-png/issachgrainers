import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { documents } from "@/lib/catalog";
import { Downloads } from "./catalog";

const ranges = [
  [
    "M",
    "Light duty",
    "50–210 mm",
    "85 × 85 mm",
    "BS EN 12825 · Class 3",
    "Reception areas, education and Cat B office fit-outs. Compatible with loose-lay stringers.",
    "m-range-lifestyle1",
  ],
  [
    "E",
    "Light to medium",
    "50–475 mm",
    "85 × 85 mm",
    "BS EN 12825:2001",
    "E1–E6E are Class 6 and E7–E10 are Class 5. Used in offices, schools, hospitality and control rooms.",
    "e-range-lifestyle1",
  ],
  [
    "H",
    "Medium to heavy",
    "26–675 mm",
    "100 × 100 mm",
    "PSA MOB PF2 PS/SPU",
    "Cat A offices, retail and light industry. Loose-lay stringers across the range and screw-down stringers on H5E–H14.",
    "h-range-lifestyle",
  ],
  [
    "X",
    "Heavy duty",
    "75–1,525 mm",
    "100 × 100 mm",
    "PSA MOB PF2 PS/SPU",
    "Made to order for data centres, airports and service corridors. Accepts loose-lay and screw-down stringers.",
    "x-range-lifestyle",
  ],
] as const;
const accessories = [
  [
    "Speed adjuster",
    "speeed-adjuster",
    "A drill attachment for adjusting the pedestal head across a large floor.",
  ],
  [
    "Panel lifter",
    "panel-lifter",
    "Twin suction cups lift panels for maintenance and access to services.",
  ],
  [
    "Neoprene foam tape",
    "polyfoam",
    "10 mm closed-cell PVC and nitrile foam. Each self-adhesive roll covers 10 linear metres.",
  ],
  ["Foil tape", "foil-tape", "Single-sided adhesive tape supplied in 50 mm × 45 m rolls."],
  [
    "Pedestal caps",
    "caps",
    "Polyethylene caps locate the panel and dampen vibration. Conductive, non-conductive and lower-carbon options are available.",
  ],
  [
    "Fixings",
    "fixing-screws",
    "M6 × 45 mm panel screws, M6 × 40 mm nail-in anchors and M4 × 15 mm stringer screws.",
  ],
  [
    "Floor sealer",
    "sealer",
    "Red XP2640 and yellow XP2641 sealers control dust and bind surface laitance.",
  ],
  [
    "Ped Fix 1",
    "Ped-Fix-1-Pedestal-Adhesive",
    "A solvent-free polyurethane adhesive for securing pedestal bases.",
  ],
  [
    "Threadlock",
    "Threadlock",
    "A locking compound for threaded fasteners, including nuts, bolts and screws.",
  ],
  [
    "Stringers",
    "Stringers",
    "Galvanised U-channel steel in 1.5 mm and 2 mm thicknesses. Bespoke box sections measure 25 × 25 × 3 mm.",
  ],
  [
    "Air grilles",
    "grilles",
    "CFLG-C computer room grilles measure 599 × 599 mm as standard, with a 60 mm overall depth. Other sizes are available.",
  ],
] as const;
const levellers = [
  [
    "Mini",
    "swift-leveller-mini-bottom",
    "Hard surfaces",
    "For concrete, paving slabs and tarmac. The 120 × 120 mm base covers a 50–70 mm void.",
  ],
  [
    "Flexi",
    "swift-flexi-green",
    "Soft or mixed ground",
    "For grass, soil and gravel. A 150 × 150 mm base and 260 mm tube allow a 35–175 mm void.",
  ],
  [
    "Max",
    "swift-leveller-max-bottom",
    "Restricted access",
    "An adjustable support for taller voids and difficult positions. Requires a concrete fixing.",
  ],
  [
    "XL",
    "swift-leveller-xl-bottom",
    "Large garden buildings",
    "A concrete-fixed support for large timber frames and uneven sites. Ask the team to confirm the required clearance.",
  ],
] as const;
const stands = [
  ["A1", "a1-axle-stand", "195–260", "8,000"],
  ["A2", "a2-axle-stand", "255–325", "7,000"],
  ["A3", "a3-axle-stand", "320–390", "6,000"],
  ["A4", "a4-stand", "385–455", "6,000"],
  ["A5", "a5-stand", "450–520", "5,000"],
  ["A6", "a6-stand", "515–585", "5,000"],
] as const;

export function RangeTable() {
  return (
    <>
      <div className="eyebrow">Flooring pedestals</div>
      <h2>Compare the ranges</h2>
      <div className="range-list">
        <table aria-label="Pedestal specifications">
          <thead>
            <tr>
              {["Range", "Grade", "Void height", "Base plate", "Standard", "Datasheet"].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ranges.map(([code, grade, height, base, standard], i) => (
              <tr key={code}>
                <th scope="row">{code} range</th>
                <td>
                  <span aria-hidden="true">Grade</span>
                  {grade}
                </td>
                <td>
                  <span aria-hidden="true">Void height</span>
                  {height}
                </td>
                <td>
                  <span aria-hidden="true">Base plate</span>
                  {base}
                </td>
                <td>
                  <span aria-hidden="true">Standard</span>
                  {standard}
                </td>
                <td>
                  <a download href={"/downloads/" + documents[i]![1] + ".pdf"}>
                    Download {code} PDF
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="caption">
        Void height is measured below the panel. Check the individual datasheet for model dimensions
        before specifying.
      </p>
    </>
  );
}

export function Specifications({ slug }: { slug: string }) {
  if (slug === "flooring-pedestals")
    return (
      <>
        <section className="wrap blockpad">
          <RangeTable />
          <div className="grid4 showcase">
            {ranges.map(([code, grade, , , , summary, image]) => (
              <div key={code}>
                <img
                  src={"/images/" + image + ".jpg"}
                  loading="lazy"
                  alt={code + " range pedestal"}
                />
                <small>{grade}</small>
                <h3>{code} range</h3>
                <p>{summary}</p>
              </div>
            ))}
          </div>
          <p className="caption">
            All four ranges use a 90 mm steel top disc and a 3 mm locking nut. H and X are offered
            with a 50-year warranty and optional whisker-free finishes. Ask about warranty terms for
            your application.
          </p>
          <p className="caption">
            <b>Coming soon</b> · HP range, XP range and Green Steel
          </p>
        </section>
        <section className="tint">
          <div className="wrap blockpad">
            <div className="eyebrow">Surface protection</div>
            <h2>Pedestal finishes</h2>
            <div className="triptych showcase">
              {[
                [
                  "Zinc",
                  "zinc-finish-new",
                  "Silver · C2",
                  "Conductive indoor finish for low condensation risk. Standard supply, tested for 240 hours of salt spray.",
                ],
                [
                  "Zinc nickel",
                  "zinc-nickel",
                  "Grey · C4",
                  "Conductive, whisker-free coating for higher corrosion risk. 1,500 hours of salt spray testing.",
                ],
                [
                  "E-Cote",
                  "E-Cote-finish",
                  "Black · C5",
                  "Non-conductive topcoat over zinc nickel for outdoor or condensation-prone sites. 2,000 hours of salt spray testing.",
                ],
              ].map(([title, file, type, text]) => (
                <div key={title}>
                  <img loading="lazy" src={"/images/" + file + ".jpg"} alt="" />
                  <small>{type}</small>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <p className="caption">
              Allow 2–4 weeks for special zinc nickel and E-Cote finishes. Confirm current lead
              times with sales.
            </p>
          </div>
        </section>
      </>
    );
  if (slug === "pedestal-accessories")
    return (
      <>
        <section className="wrap blockpad">
          <div className="eyebrow">Installation and maintenance</div>
          <h2>Accessories by application</h2>
          <div className="triptych showcase">
            {accessories.map(([name, image, text]) => (
              <div key={name}>
                <img loading="lazy" src={"/images/" + image + ".jpg"} alt="" />
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="tint">
          <div className="wrap blockpad split">
            <img src="/images/threaded-tube-back.jpg" alt="Threaded tube" loading="lazy" />
            <div>
              <div className="eyebrow">Fabrication</div>
              <h2>Threaded tube</h2>
              <p>
                Self-colour or zinc-plated steel tube is available in ¼″, ⅜″, ½″, ¾″ and 1″ sizes.
                Brass options come in ½″ and ¾″.
              </p>
              <p>
                Order standard one-metre lengths or request cuts in 10 mm increments for fittings,
                lighting and framework.
              </p>
            </div>
          </div>
        </section>
        <section className="wrap blockpad">
          <h2>Safety data sheets</h2>
          <Downloads items={documents.slice(10)} />
        </section>
      </>
    );
  if (slug === "caravan-stands")
    return (
      <section className="wrap blockpad">
        <div className="eyebrow">Swift Leveller axle stands</div>
        <h2>Sizes and load limits</h2>
        <p className="lead">
          For static caravans, lodges and mobile homes. The British-made range has a salt-resistant
          E-Cote finish and a five-year guarantee.
        </p>
        <div className="stand-list">
          {stands.map(([model, image, height, load]) => (
            <div key={model}>
              <img src={"/images/" + image + ".jpg"} loading="lazy" alt={model + " stand"} />
              <h3>{model}</h3>
              <p>{height} mm</p>
              <b>{load} kg max.</b>
            </div>
          ))}
        </div>
        <p className="caption">
          Confirm the stand model, support locations and loading with your installer and the
          manufacturer before use.
        </p>
        <div className="tint test-panel" id="testing">
          <h3>Independent load testing</h3>
          <p>
            BTL tested the Grainger stand in March 2022 against an 8,000 kg criterion. The test
            specimen reached an ultimate load of 11,577.86 kg at failure. Use the individual model
            limits above for specification.
          </p>
          <Downloads items={documents.slice(4, 6)} />
        </div>
        <h3>Trade supply</h3>
        <p className="lead">
          Trade accounts and volume discounts are available for parks and suppliers. Contact sales
          to confirm next-day availability.
        </p>
      </section>
    );
  return (
    <section className="wrap blockpad">
      <div className="eyebrow">Garden buildings</div>
      <h2>Choose a Swift Leveller</h2>
      <p className="lead">
        For sheds, cabins, garden rooms and timber frames. The E-Cote finish resists weathering and
        the adjustable supports can reduce groundwork on uneven sites.
      </p>
      <div className="grid4 showcase">
        {levellers.map(([name, file, type, copy]) => (
          <div key={name}>
            <img loading="lazy" src={"/images/" + file + ".jpg"} alt={name} />
            <small>{type}</small>
            <h3>Swift {name}</h3>
            <p>{copy}</p>
          </div>
        ))}
      </div>
      <div className="photo-pair">
        <img
          loading="lazy"
          src="/images/swift-leveller-lifestyle.jpg"
          alt="Swift Leveller garden building application"
        />
        <img src="/images/swift-leveller-4-1.jpg" loading="lazy" alt="Swift Leveller range" />
      </div>
      <div className="tint test-panel">
        <h3>Planning a mixed-surface installation?</h3>
        <p>
          Mini and Flexi can be combined where a frame crosses paving and grass. The published Max
          and XL height ranges differ between the overview and individual specifications. Confirm
          the model, load and void height with the technical team before ordering.
        </p>
        <Link className="more" to="/contact">
          Check your specification <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
