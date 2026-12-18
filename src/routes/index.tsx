import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Factory,
  ShieldCheck,
  Settings2,
  Headset,
  Pause,
  Play,
} from "lucide-react";
import { ProductGrid } from "@/components/catalog";
export const Route = createFileRoute("/")({ component: Index });
const slideDuration = 6000;
const slides = [
  [
    "British engineering since 1864",
    "Raised Access",
    "Flooring",
    "Pedestals",
    "The UK's sole manufacturer of raised access flooring pedestals, tested and approved for all major systems.",
    "maxresdefault",
    "Explore products",
    "/products",
  ],
  [
    "Our manufacturing",
    "Designed and",
    "made in",
    "Britain",
    "Our UK engineers design and make standard and bespoke pedestals in Cradley Heath.",
    "design3new",
    "Our process",
    "/manufacturing",
  ],
  [
    "Caravan supports",
    "Adjustable",
    "Caravan",
    "Stands",
    "Compare six sizes of axle stand for static caravans, luxury lodges and mobile homes.",
    "caravan-stand",
    "Explore stands",
    "/products/caravan-stands",
  ],
  [
    "Our people",
    "Meet the team",
    "at",
    "Grainger’s",
    "Get to know the people behind our production, technical support and customer service.",
    "design-new",
    "Our team",
    "/team",
  ],
  [
    "Bespoke engineering",
    "Made to your",
    "exact",
    "specification",
    "Ask our engineers about custom heights, finishes and specialist floor supports.",
    "newmanufacturepic",
    "Get in touch",
    "/contact",
  ],
  [
    "Featured projects",
    "Supporting",
    "British",
    "landmarks",
    "Explore the flooring systems beneath The Shard, Birmingham Library and other landmark buildings.",
    "projects-back",
    "View projects",
    "/projects",
  ],
] as const;

const benefits = [
  [Factory, "UK Manufactured", "British made since 1864"],
  [ShieldCheck, "Tested & Approved", "All major flooring systems"],
  [Settings2, "Bespoke Solutions", "Made to your specification"],
  [Headset, "Technical Support", "Speak to our engineers"],
] as const;

function Hero() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [touching, setTouching] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPlaying(!motion.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);
  useEffect(() => {
    if (!playing || !visible || touching) return;
    const timer = window.setTimeout(
      () => setSlide((current) => (current + 1) % slides.length),
      slideDuration,
    );
    return () => window.clearTimeout(timer);
  }, [playing, visible, touching, slide]);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  function move(direction: number) {
    setSlide((current) => (current + direction + slides.length) % slides.length);
  }
  const [label, line, start, end, text, , cta, link] = slides[slide] ?? slides[0];
  return (
    <section
      className="feature"
      aria-label="Highlights"
      aria-roledescription="carousel"
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setPlaying(false);
      }}
      onTouchStart={(event) => {
        setTouching(true);
        const touch = event.touches[0];
        swipe.current =
          touch && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => {
        setTouching(false);
        swipe.current = null;
      }}
      onTouchEnd={(event) => {
        setTouching(false);
        const start = swipe.current;
        swipe.current = null;
        const end = event.changedTouches[0];
        if (!start || !end) return;
        const dx = end.clientX - start.x;
        if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(end.clientY - start.y))
          move(dx < 0 ? 1 : -1);
      }}
    >
      {slides.map(([, , , , , image], index) => (
        <img
          key={image}
          className="scene"
          data-active={index === slide}
          data-image={image}
          src={"/banner%20images/isaac-h-grainger-s.image." + image + ".Woblo.jpg"}
          fetchPriority={index === 0 ? "high" : "low"}
          alt=""
        />
      ))}
      <div className="wrap stage">
        <div className="copy" aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <div className="eyebrow">{label}</div>
          <h1>
            {line}
            <br />
            {start} <span>{end}</span>
          </h1>
          <p>{text}</p>
          <div className="actions">
            <Link
              {...(link === "/products/caravan-stands"
                ? { to: "/products/$slug" as const, params: { slug: "caravan-stands" } }
                : { to: link })}
              className="action"
            >
              {cta}
              <ArrowRight />
            </Link>
            <Link className="action outlined" to={link === "/contact" ? "/products" : "/contact"}>
              {link === "/contact" ? "View products" : "Talk to our team"}
            </Link>
          </div>
        </div>
        <div className="controls">
          <button aria-label="Previous slide" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next slide" onClick={() => move(1)}>
            <ArrowRight />
          </button>
          <strong>0{slide + 1}</strong>
          <div className="track">
            <div
              style={{
                width: 100 / slides.length + "%",
                transform: "translateX(" + slide * 100 + "%)",
              }}
            />
          </div>
          0{slides.length}
          <button
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause /> : <Play />}
          </button>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <section className="benefits">
        <div className="wrap grid4">
          {benefits.map(([Icon, title, text]) => (
            <div key={title}>
              <Icon />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap blockpad">
        <div className="eyebrow">Designed &amp; manufactured in the UK</div>
        <h2>Our product range</h2>
        <ProductGrid />
        <Link to="/products" className="more">
          All products <ArrowRight />
        </Link>
      </section>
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

            <Link className="more" to="/about">
              About Grainger <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap blockpad split">
        <div>
          <div className="eyebrow">Our projects</div>
          <h2>Landmark installations</h2>
          <p>
            From The Shard in London to Birmingham Library, explore the raised flooring systems
            behind six UK landmarks.
          </p>
          <Link className="more" to="/projects">
            View projects <ArrowRight />
          </Link>
        </div>
        <img
          className="landmark"
          src="/images/library.jpg"
          loading="lazy"
          alt="Birmingham Library"
        />
      </section>
      <section id="contact">
        <div className="wrap blockpad">
          <div className="eyebrow">Get in touch</div>
          <h2>Talk to our team</h2>
          <Link to="/contact" className="action fit">
            Contact us <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
