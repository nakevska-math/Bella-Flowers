import { Fragment } from 'react';
import { SHOP } from '../data/shop.js';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div>
          <h2 className="section-title align-left">About Bella</h2>
          <p>Bella is a small, family-run flower shop that loves seasonal blooms. We hand-tie every bouquet to order and source our flowers from local growers whenever we can.</p>
        </div>
        <div className="contact-card">
          <h3>Visit us</h3>
          <address>
            <p>{SHOP.street}<br />{SHOP.city}</p>
            <p>
              <a href={SHOP.phoneHref}>{SHOP.phone}</a><br />
              <a href={`mailto:${SHOP.email}`}>{SHOP.email}</a>
            </p>
          </address>
          <h3>Opening hours</h3>
          <dl className="hours">
            {SHOP.hours.map(([days, time]) => (
              <Fragment key={days}>
                <dt>{days}</dt><dd>{time}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
