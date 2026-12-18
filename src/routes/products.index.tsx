import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-layout";
import { pageHead } from "@/lib/catalog";
import { ProductGrid } from "@/components/catalog";
import { RangeTable } from "@/components/specifications";
const title = "Our products";
const intro = "Explore adjustable supports for raised floors, caravans and garden buildings.";
export const Route = createFileRoute("/products/")({
  component: Page,
  head: () => pageHead(title, intro),
});
function Page() {
  return (
    <>
      <PageHeading title={title} intro={intro} image="pedestals" />
      <section className="wrap blockpad">
        <ProductGrid />
      </section>
      <section className="tint">
        <div className="wrap blockpad">
          <RangeTable />
          <div className="actions">
            <Link
              to="/products/$slug"
              params={{ slug: "flooring-pedestals" }}
              className="action dark"
            >
              View ranges and finishes
            </Link>
            <Link to="/contact" className="more">
              Ask our team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
