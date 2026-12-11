import Link from "next/link";
import { BRUNCH_HOURS, HAPPY_HOUR, SITE } from "@/data/site.ts";
import { DISH_PHOTOS, HERO_PHOTO } from "@/data/photos.ts";
import { Hours } from "@/components/Hours.tsx";
import { OrderButton } from "@/components/OrderButton.tsx";
import { MAP_EMBED } from "@/lib/map.ts";

export default function Home() {
  return (
    <>
      <section className="hero">
        <img className="hero-photo" src={HERO_PHOTO.src} alt="" fetchPriority="high" />
        <div className="hero-inner">
          <h1>{SITE.name}</h1>
          <img className="hero-logo" src="/brand/logo.png" alt={SITE.name} width={1600} height={1139} />
          <div className="btn-row">
            <OrderButton from="home-hero" />
            <Link className="btn" href="/menu">View Our Menu</Link>
          </div>
        </div>
      </section>
      <div className="pattern-band" aria-hidden="true" />

      <section className="section">
        <div className="container welcome">
          <div>
            <p className="eyebrow">Welcome to Street&rsquo;s Fine Chicken</p>
            <h2>Comfort Food At Its Finest @ Dallas, TX</h2>
            <p className="lead">
              Looking for the best Southern comfort food in Dallas? At Street&rsquo;s Fine Chicken, we specialize in crispy fried
              chicken, savory sides, and authentic French-style bird preparation. Our menu brings a modern twist to classic Southern
              dining in the heart of Texas, on Cedar Springs Road.
            </p>
            <p>We feature classic comfort food with an elevated twist, craft cocktails and great memories.</p>
            <div className="btn-row">
              <Link className="btn btn-gold" href="/menu">View Our Menu</Link>
              <Link className="btn" href="/catering">Catering</Link>
            </div>
          </div>
          <img className="welcome-art" src="/illustrations/rooster.png" alt="" aria-hidden="true" width={502} height={889} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="center">
            <p className="eyebrow">From our scratch kitchen</p>
            <h2>Southern favorites</h2>
          </div>
          <div className="photo-grid" style={{ marginTop: "1.5rem" }}>
            {DISH_PHOTOS.map((p) => (
              <figure key={p.src}>
                <img src={p.src} alt={p.alt} loading="lazy" />
                <figcaption>{p.alt}</figcaption>
              </figure>
            ))}
          </div>
          <div className="center" style={{ marginTop: "2rem" }}>
            <OrderButton from="home-photos">Order Online</OrderButton>
          </div>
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
            <img className="band-medallion" src="/illustrations/medallion-white.png" alt="" aria-hidden="true" />
          </div>
          <div className="band-card">
            <p className="eyebrow">Weekend brunch</p>
            <h2>{BRUNCH_HOURS}</h2>
            <p>Chicken fried ribeye and eggs, the Show Bird, strawberry velvet French toast, mimosa carafes and bloody marys.</p>
            <Link className="btn btn-light" href="/menu/brunch">Brunch Menu</Link>
            <img className="band-medallion" src="/illustrations/medallion-blue.png" alt="" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="section" id="visit">
        <div className="container visit">
          <div className="visit-card">
            <p className="eyebrow">Our location</p>
            <h2>Cedar Springs</h2>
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
          <iframe className="map-frame" title="Map to Street's Fine Chicken on Cedar Springs Rd." src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </>
  );
}
