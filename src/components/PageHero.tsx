/** The blue title band at the top of inner pages, with one of Street's illustrations. */
export function PageHero({ title, intro, art = "rooster" }: { title: string; intro?: React.ReactNode; art?: "rooster" | "wheat" | "peppers" | "citrus" }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <div>
          <h1>{title}</h1>
          {intro ? <p className="lead">{intro}</p> : null}
        </div>
        <img className={`page-hero-art art-${art}`} src={`/illustrations/${art}.png`} alt="" aria-hidden="true" />
      </div>
    </section>
  );
}
