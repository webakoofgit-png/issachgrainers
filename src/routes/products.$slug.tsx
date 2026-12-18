import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { products, pageHead } from "@/lib/catalog";
import { Specifications } from "@/components/specifications";
import { ArrowRight, ArrowLeft } from "lucide-react";
export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((item) => item.slug === params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => (loaderData ? pageHead(loaderData.name, loaderData.summary) : {}),
  component: ProductPage,
});
function ProductPage() {
  const product = Route.useLoaderData();
  return (
    <>
      <section className="tint">
        <div className="wrap blockpad product-detail split">
          <img src={"/images/" + product.image + ".jpg"} alt={product.name} />
          <div>
            <Link className="more" to="/products">
              <ArrowLeft size={18} /> All products
            </Link>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <a className="more first-sheet" href="#specifications">
              {product.slug === "pedestal-accessories"
                ? "Browse accessories"
                : "Compare specifications"}{" "}
              <ArrowRight />
            </a>
            <Link to="/contact" className="action dark fit">
              Discuss this product <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <div id="specifications">
        <Specifications slug={product.slug} />
      </div>
      <section className="enquire">
        <div className="wrap">
          <h2>Need help with your specification?</h2>
          <Link className="action" to="/contact">
            Talk to our team <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
