import { Link } from "@tanstack/react-router";
import { Download, ArrowUpRight } from "lucide-react";
import { products, documents } from "@/lib/catalog";
export function Downloads({
  items = documents,
}: {
  items?: readonly (typeof documents)[number][];
}) {
  return (
    <div className="downloads">
      {items.map(([label, file]) => (
        <a key={file} download href={"/downloads/" + file + ".pdf"}>
          {label}
          <span>
            PDF <Download size={17} />
          </span>
        </a>
      ))}
    </div>
  );
}

export function ProductGrid() {
  return (
    <div className="grid4">
      {products.map((product) => (
        <Link
          className="product"
          key={product.slug}
          to="/products/$slug"
          params={{ slug: product.slug }}
        >
          <div>
            <img loading="lazy" alt="" src={"/images/" + product.image + ".jpg"} />
          </div>
          <h3>
            {product.name}
            <ArrowUpRight />
          </h3>
          <p>{product.summary}</p>
        </Link>
      ))}
    </div>
  );
}
