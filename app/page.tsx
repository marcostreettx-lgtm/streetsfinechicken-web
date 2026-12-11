import type { Metadata } from "next";
import { social } from "@/lib/seo.ts";
import Link from "next/link";
import { BRUNCH_HOURS, HAPPY_HOUR, SITE } from "@/data/site.ts";
import { DISH_PHOTOS, HERO_PHOTO } from "@/data/photos.ts";
import { FAQ } from "@/data/faq.ts";
import { GOOGLE_REVIEWS_URL, REVIEWS } from "@/data/reviews.ts";
import { Hours } from "@/components/Hours.tsx";
import { JsonLd } from "@/components/JsonLd.tsx";
import { OrderButton } from "@/components/OrderButton.tsx";
import { MAP_EMBED } from "@/lib/map.ts";
import { faqSchema } from "@/lib/schema.ts";

export const metadata: Metadata = {
  // The Owner SEO report wants the page title to match the Google Business Profile name
  // ("Street's Fine Chicken") and name the area and the searches people make.
  title: { absolute: "Street's Fine Chicken | Southern Food & Fried Chicken in Oak Lawn, Dallas" },
  alternates: { canonical: "/" },
  ...social("Street's Fine Chicken | Southern Food & Fried Chicken in Oak Lawn, Dallas", SITE.description, "/"),
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <img className="hero-photo" src={HERO_PHOTO.src} alt={HERO_PHOTO.alt} fetchPriority="high" />
        <div className="hero-inner">
          <img className="hero-logo" src="/brand/logo.png" alt={`${SITE.name} logo`} width={1600} height={1139} />
          <h1>Southern Food &amp; Fried Chicken in Oak Lawn, Dallas</h1>
          <p className="hero-sub">Scratch-made comfort food, craft cocktails and weekend brunch on Cedar Springs Road.</p>
          <div className="btn-row">
            <OrderButton from="home-hero">Order Online</OrderButton>
            <Link className="btn" href="/menu">View Our Menu</Link>
          </div>
        </div>
      </section>
      <div className="pattern-band" aria-hidden="true" />

      <section className="section" aria-labelledby="featured-h">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">From our scratch kitchen</p>
              <h2 id="featured-h">Featured</h2>
            </div>
            <Link className="btn" href="/menu">View Menu</Link>
          </div>
          <ul className="featured">
            {DISH_PHOTOS.map((p) => (
              <li key={p.src}>
                <Link href={p.href}>
                  <img src={p.src} alt={p.alt} loading="lazy" width={600} height={600} />
                  <span>{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tint" id="our-story" aria-labelledby="story-h">
        <div className="container welcome">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 id="story-h">Comfort food at its finest in Dallas, TX</h2>
            <p className="lead">
              Street&rsquo;s Fine Chicken is a down-to-earth Southern kitchen on Cedar Springs Road in Oak Lawn, a few minutes from
              Uptown and Turtle Creek. We specialize in brined, fried, roasted and grilled chicken, with authentic French-style bird
              preparation and Southern sides made from scratch.
            </p>
            <p>
              Come in for crispy French fried chicken and jumbo tenders, chicken fried ribeye, Nashville-style Hell&rsquo;s Chicken,
              chicken and waffles and bowls of comfort like chicken pot pie and catfish and grits. We bring a modern twist to classic
              Southern dining: elevated comfort food, craft cocktails, weekend brunch and great memories.
            </p>
            <p>
              We&rsquo;re proud to have young people from our community working their very first jobs with us, and we hope to grow
              many of them into managers and owners.
            </p>
            <div className="btn-row">
              <Link className="btn btn-gold" href="/menu">View Our Menu</Link>
              <Link className="btn" href="/catering">Catering</Link>
            </div>
          </div>
          <img className="welcome-art" src="/illustrations/rooster.png" alt="Hand-drawn rooster illustration in Street's gold" width={502} height={889} />
        </div>
      </section>

      <section className="section" aria-labelledby="reviews-h">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Guest reviews</p>
              <h2 id="reviews-h">What our guests say</h2>
            </div>
            <a className="btn" href={GOOGLE_REVIEWS_URL}>Read Google Reviews</a>
          </div>
          <ul className="reviews">
            {REVIEWS.map((r) => (
              <li key={r.name}>
                <blockquote>
                  <p>&ldquo;{r.text}&rdquo;</p>
                </blockquote>
                <p className="review-by">
                  <strong>{r.name}</strong> on the {r.dish}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section band">
        <div className="container band-grid">
          <div className="band-card">
            <p className="eyebrow">Happy hour</p>
            <h2>{HAPPY_HOUR.when}</h2>
            <ul>
              {HAPPY_HOUR.deals.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <p>{HAPPY_HOUR.extra}</p>
            <Link className="btn btn-light" href="/menu/bar">Bar Menu</Link>
            <img className="band-medallion" src="/illustrations/medallion-white.png" alt="Street's rooster medallion" />
          </div>
          <div className="band-card">
            <p className="eyebrow">Weekend brunch</p>
            <h2>{BRUNCH_HOURS}</h2>
            <p>Chicken fried ribeye and eggs, the Show Bird, strawberry velvet French toast, mimosa carafes and bloody marys.</p>
            <Link className="btn btn-light" href="/menu/brunch">Brunch Menu</Link>
            <img className="band-medallion" src="/illustrations/medallion-blue.png" alt="Street's rooster medallion" />
          </div>
        </div>
      </section>

      <section className="section" id="visit" aria-labelledby="visit-h">
        <div className="container visit">
          <div className="visit-card">
            <p className="eyebrow">Our location</p>
            <h2 id="visit-h">Cedar Springs, Oak Lawn</h2>
            <p>
              {SITE.address.street}
              <br />
              {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
            </p>
            <p>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </p>
            <Hours />
            <div className="btn-row" style={{ marginTop: "1.5rem" }}>
              <a className="btn btn-primary" href={SITE.mapsUrl}>Get Directions</a>
              <a className="btn" href={SITE.social.instagram}>Instagram</a>
              <a className="btn" href={SITE.social.facebook}>Facebook</a>
            </div>
          </div>
          <iframe className="map-frame" title="Map to Street's Fine Chicken on Cedar Springs Rd. in Dallas" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="faq-h">
        <div className="container faq-wrap">
          <h2 id="faq-h">Frequently asked questions</h2>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <JsonLd data={faqSchema(FAQ)} />
    </>
  );
}
