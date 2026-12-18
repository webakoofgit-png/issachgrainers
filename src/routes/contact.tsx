import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-layout";
import { pageHead } from "@/lib/catalog";
import { Phone, Mail, ArrowRight } from "lucide-react";
const title = "Contact us";
const intro = "Get help with product selection, technical specifications and bespoke components.";
export const Route = createFileRoute("/contact")({
  component: Page,
  head: () => pageHead(title, intro),
});
function Page() {
  return (
    <>
      <PageHeading title={title} intro={intro} image="contact-back" />
      <section className="wrap blockpad contact-grid">
        <div>
          <div className="eyebrow">Sales and technical support</div>
          <h2>Talk to our team</h2>
          <p className="lead">
            For a quote, include the product, quantity and delivery location. For a raised floor,
            tell us the finished floor height and required load grade if you know them.
          </p>
          <div className="actions">
            <a className="action" href="tel:03301235567">
              <Phone />
              0330 123 5567
            </a>
            <a className="action dark" href="mailto:sales@isaacgrainger.co.uk">
              <Mail />
              sales@isaacgrainger.co.uk
            </a>
          </div>
          <form
            className="enquiry"
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              const subject = "Enquiry about " + form.get("product");
              const body = [
                form.get("message"),
                "",
                form.get("name"),
                form.get("email"),
                form.get("phone"),
              ].join("\r\n");
              window.location.href =
                "mailto:sales@isaacgrainger.co.uk?subject=" +
                encodeURIComponent(subject) +
                "&body=" +
                encodeURIComponent(body);
            }}
          >
            <label>
              Name
              <input name="name" autoComplete="name" required maxLength={90} />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Phone (optional)
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              Product
              <select name="product">
                {[
                  "General enquiry",
                  "M range",
                  "E range",
                  "H range",
                  "X range",
                  "Ramp pedestals and heads",
                  "Pedestal accessories",
                  "Caravan stands",
                  "Swift Leveller",
                  "Bespoke parts",
                ].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              Project details
              <textarea name="message" rows={5} required maxLength={900} />
            </label>
            <small>Opens your email app with a draft for you to review and send.</small>
            <button type="submit" className="action dark">
              Prepare email <ArrowRight />
            </button>
          </form>
        </div>
        <aside className="tint">
          <div className="eyebrow">Head office</div>
          <h3>Isaac H Grainger &amp; Son Ltd</h3>
          <address>
            Century Works
            <br />
            8 Gawne Lane, Cradley Heath
            <br />
            West Midlands, B64 5QY
            <br />
            United Kingdom
          </address>
          <Link className="more" to="/downloads">
            Technical downloads <ArrowRight />
          </Link>
          <img src="/images/newhead-3.jpg" alt="Century Works" loading="lazy" />
          <Link className="more" to="/team">
            Meet the team <ArrowRight />
          </Link>
        </aside>
      </section>
    </>
  );
}
