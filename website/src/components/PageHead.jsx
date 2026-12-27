export default function PageHead({ index, eyebrow, title, intro, meta }) {
  return (
    <header className="page-head">
      <div className="container">
        <div className="page-head__top">
          <p className="eyebrow">
            {index && <span className="eyebrow__index">{index}</span>}
            {eyebrow}
          </p>
          {meta && <p className="micro">{meta}</p>}
        </div>
        <div className="page-head__grid">
          <h1 className="h1">{title}</h1>
          {intro && (
            <div className="page-head__aside">
              <p className="lede">{intro}</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
