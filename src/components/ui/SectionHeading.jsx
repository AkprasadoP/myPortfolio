/**
 * Section heading — the in-universe kicker ("case files", "patrol log")
 * sits in a comic caption box, then the plain-English title in poster type.
 * The title must make sense to a recruiter; the kicker is where the theme
 * lives.
 */
export const SectionHeading = ({ kicker, title, sub }) => {
  return (
    <div className="section-head">
      {kicker && <p className="caption-box">{kicker}</p>}
      <div className="section-head__row">
        <h2 className="section-head__title">{title}</h2>
        {sub && <p className="section-head__sub">{sub}</p>}
      </div>
    </div>
  );
};
