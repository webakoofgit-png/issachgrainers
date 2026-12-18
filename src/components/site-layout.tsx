import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown, ArrowUpRight, ArrowUp, Phone, Mail } from "lucide-react";
import { products, documents } from "@/lib/catalog";
function Logo() {
  return (
    <Link className="brand" to="/" aria-label="Access Floor – Isaac Grainger home">
      <span>Access Floor</span>
      <img src="/images/logo.png" alt="Isaac H. Grainger's" />
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open && !dropdown) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open, dropdown]);
  function close() {
    setOpen(false);
    setDropdown(false);
  }
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (open) toggle.current?.focus();
          close();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className="utility">
        <div className="wrap">
          <a href="tel:03301235567">
            <Phone size={14} />
            0330 123 5567
          </a>
          <a href="mailto:sales@isaacgrainger.co.uk">
            <Mail size={14} />
            sales@isaacgrainger.co.uk
          </a>
          <Link to="/team">Our team</Link>
          <Link to="/news">News &amp; events</Link>
        </div>
      </div>
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) close();
        }}
      >
        <Logo />
        <a className="quick-call" href="tel:03301235567" aria-label="Call sales">
          <Phone size={19} />
        </a>
        <Link className="action dark" to="/contact">
          Get in touch <ArrowUpRight />
        </Link>
        <button
          ref={toggle}
          className="toggle"
          aria-controls="main-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <X /> : <Menu />}
        </button>
        {open && <div aria-hidden="true" className="menu-shade" onClick={close} />}
        <nav id="main-menu" aria-label="Main" className={open ? "expanded" : ""}>
          <div className="catalog">
            <div className="catalog-main">
              <Link to="/products">Products</Link>
              <button
                aria-label="Product menu"
                aria-expanded={dropdown}
                onClick={() => setDropdown(!dropdown)}
              >
                <ChevronDown size={15} />
              </button>
            </div>
            {dropdown && (
              <div className="options">
                <Link to="/products">All products</Link>
                {products.map((product) => (
                  <Link key={product.slug} to="/products/$slug" params={{ slug: product.slug }}>
                    {product.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/about">About us</Link>
          <Link to="/sectors">Sectors</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/manufacturing">Manufacturing</Link>
          <Link to="/downloads">Downloads</Link>
          <Link className="nav-extra" to="/team">
            Our team
          </Link>
          <Link className="nav-extra" to="/news">
            News
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap footer-links">
        <div>
          <Logo />
          <address>
            Century Works
            <br />
            8 Gawne Lane, Cradley Heath
            <br />
            West Midlands, B64 5QY
            <br />
            United Kingdom
          </address>
          <a href="tel:03301235567">0330 123 5567</a>
          <a href="mailto:sales@isaacgrainger.co.uk">sales@isaacgrainger.co.uk</a>
        </div>
        <div>
          <h3>Products</h3>
          {products.map((product) => (
            <Link key={product.slug} to="/products/$slug" params={{ slug: product.slug }}>
              {product.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/about">About us</Link>
          <Link to="/team">Our team</Link>
          <Link to="/sectors">Sectors</Link>
          <Link to="/news">News &amp; events</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/manufacturing">Manufacturing</Link>
          <Link to="/downloads">Downloads</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="credentials">
          <h3>Partners</h3>
          <div className="marks partners">
            <img
              loading="lazy"
              src="/images/black-country-member.png"
              alt="Black Country Chamber of Commerce member"
            />
            <img
              loading="lazy"
              src="/images/fsb-member.png"
              alt="Federation of Small Businesses member"
            />
          </div>
          <h3>Accreditations</h3>
          <div className="marks">
            {[documents[6], documents[7], documents[8]].map(([label, file], i) => (
              <a
                key={file}
                download
                href={"/downloads/" + file + ".pdf"}
                aria-label={"Download " + label}
              >
                <img
                  loading="lazy"
                  src={
                    "/images/" + ["iso-9001.jpg", "iso-14001.jpg", "eco-platform-verified.png"][i]
                  }
                  alt={label}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap footer-base">
        <small>© {new Date().getFullYear()} Isaac H Grainger &amp; Son Ltd</small>
        <a href="#top" aria-label="Back to top">
          Back to top <ArrowUp size={17} />
        </a>
      </div>
    </footer>
  );
}

export function PageHeading({
  title,
  intro,
  image,
}: {
  title: string;
  intro: string;
  image: string;
}) {
  return (
    <section className="page-heading">
      <img src={"/images/" + image + ".jpg"} alt="" fetchPriority="high" />
      <div className="wrap">
        <div className="crumb">
          <Link to="/">Home</Link> / {title}
        </div>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}
