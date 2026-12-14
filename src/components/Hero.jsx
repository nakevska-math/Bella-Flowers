import { GALLERY } from '../data/bouquets.js';

const imageUrl = (src) => import.meta.env.BASE_URL + encodeURI(src);

export default function Hero() {
  return (
    <section id="home" className="hero">
      <ul className="container hero-gallery" aria-label="Some of our bouquets">
        {GALLERY.map((img) => (
          <li key={img.src}>
            <img src={imageUrl(img.src)} width={img.width} height={img.height} alt={img.alt} />
          </li>
        ))}
      </ul>
      <div className="container hero-inner">
        <p className="eyebrow">Fresh flowers, made with love</p>
        <h1>Bouquets that say it beautifully</h1>
        <p className="hero-text">Hand-tied arrangements from seasonal blooms, ready for pickup or delivered to someone special.</p>
        <a href="#reserve" className="btn btn-primary">Reserve a bouquet</a>
      </div>
    </section>
  );
}
