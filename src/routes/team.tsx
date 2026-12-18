import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-layout";
import { pageHead } from "@/lib/catalog";
import { ArrowRight } from "lucide-react";
const title = "Our team",
  intro =
    "Meet the people behind production, technical support and customer service at Century Works.";
export const Route = createFileRoute("/team")({
  head: () => pageHead(title, intro),
  component: Page,
});
const team = [
  ["Robin Grainger", "Works Director", "robin-grainger-new"],
  ["Ivan Grainger", "Finance Director", "ivan-grainger"],
  ["Amelia Grainger", "Operations Director Designate", "amelia-grainger"],
  ["Nathan Grainger", "Commercial Director Designate", "nathan-grainger"],
  ["Rebecca Grainger", "Sales and Marketing Director Designate", "rebecca-grainger2"],
  ["Ian Allcock", "Sales Manager", "ian-allcock-1500"],
  ["Sharon Dickinson", "General Manager", "sharon-dickinson"],
  ["Wendy Browning-Sampson", "HR Consultant", "wendy-browning"],
  ["Chris Griffiths", "Health & Safety and Quality Control Manager", "chris-griffiths"],
  ["Matt Rimmer", "Key Accounts Manager", "matt-rimmer"],
  ["Ashleigh Tuner", "Sales & Brand Developer", "ashley-tuner"],
  ["Paul Homer", "Assistant Operations Manager", "paul-homer"],
  ["Sienna Patel", "Sales & Marketing Support Executive", "siena-patel"],
  ["Yousuf Deen", "Purchases & Accounts Administrator", ""],
] as const;
function Page() {
  return (
    <>
      <PageHeading title={title} intro={intro} image="team1-4" />
      <section className="wrap blockpad">
        <div className="grid4 showcase staff">
          {team.map(([name, role, file]) => (
            <div key={name}>
              {file ? (
                <img src={"/images/" + file + ".jpg"} loading="lazy" alt="" />
              ) : (
                <div className="initials">YD</div>
              )}
              <h3>{name}</h3>
              <p>{role}</p>
            </div>
          ))}
        </div>
        <Link to="/contact" className="more">
          Contact the team <ArrowRight />
        </Link>
      </section>
    </>
  );
}
