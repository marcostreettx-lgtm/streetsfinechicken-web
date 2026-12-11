const ART_ALT = {
  rooster: "Hand-drawn rooster illustration",
  wheat: "Hand-drawn wheat illustration",
  peppers: "Hand-drawn chili pepper illustration",
  citrus: "Hand-drawn citrus illustration",
} as const;

/** The blue title band at the top of inner pages, with one of Street's illustrations. */
export function PageHero({ title, intro, art = "rooster" }: { title: string; intro?: React.ReactNode; art?: "rooster" | "wheat" | "peppers" | "citrus" }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <div>
          <h1>{title}</h1>
          {intro ? <p className="lead">{intro}</p> : null}
        </div>
        <img className={`page-hero-art art-${art}`} src={`/illustrations/${art}.png`} alt={ART_ALT[art]} />
      </div>
    </section>
  );
}
