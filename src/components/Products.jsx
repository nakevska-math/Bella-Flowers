import { BOUQUETS } from '../data/bouquets.js';

export default function Products({ onReserve }) {
  return (
    <section id="products" className="section">
      <div className="container">
        <h2 className="section-title">Our bouquets</h2>
        <p className="section-intro">A small selection of our favourites. Every bouquet is made fresh on the day.</p>
        <ul className="product-grid">
          {BOUQUETS.map((b) => (
            <li key={b.name} className="product-card">
              <div className={`product-image tone-${b.tone}`} role="img" aria-label={b.imageLabel}>
                <span aria-hidden="true">{b.emoji}</span>
              </div>
              <div className="product-body">
                <h3>{b.name}</h3>
                <p>{b.description}</p>
                <div className="product-footer">
                  <span className="price">€{b.price}</span>
                  <button type="button" className="btn btn-small" onClick={() => onReserve(b.name)}>
                    Reserve<span className="visually-hidden"> {b.name}</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
