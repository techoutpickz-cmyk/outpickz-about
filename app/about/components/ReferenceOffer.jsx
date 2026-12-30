'use client';
import Image from 'next/image';
import { useState, useRef } from 'react';

const offers = [
  { id: 'curated', title: 'Curated Products', subtitle: 'Picked for practical value', description: 'We continuously explore and select products that provide practical value to customers — useful, innovative and relevant to everyday needs. We focus on quality, functionality and value across the growing Indian e-commerce market.', image: 'offer.webp', alt: 'Carefully selected everyday lifestyle products' },
  { id: 'shopping', title: 'Online Shopping', subtitle: 'Simple, convenient shopping', description: 'Discover a carefully selected range of everyday products through our online shopping platform. We focus on making product discovery and the overall shopping experience straightforward and convenient.', image: 'offer-shopping.webp', alt: 'Mobile online shopping and an open package' },
  { id: 'delivery', title: 'Pan-India Service', subtitle: 'Serving customers across India', description: 'We work towards making useful products accessible to customers across India, from major cities to smaller towns and regions. Our focus is a reliable and convenient shopping journey.', image: 'offer-delivery.webp', alt: 'Courier handing a parcel to a customer at a doorstep' },
  { id: 'payments', title: 'Secure Payments', subtitle: 'Shop with confidence', description: 'Our focus is on a secure and convenient checkout experience. We aim to make payment steps simple and clear, so customers can confidently complete their online orders.', image: 'offer-payment.webp', alt: 'Card and payment terminal' },
  { id: 'support', title: 'Customer Support', subtitle: 'A customer-first approach', description: 'We focus on helping customers throughout their shopping journey, from product enquiries to order-related support. We aim to make every interaction helpful, clear and reliable.', image: 'offer-support.webp', alt: 'Customer support headset and desk' },
];

export default function ReferenceOffer() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  function onKeyDown(event, index) {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % offers.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + offers.length - 1) % offers.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = offers.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="offer-feature op-reveal offer-tabs-ready" id="offer" aria-labelledby="offer-heading">
      <div className="offer-selector">
        <h2 className="offer-heading" id="offer-heading">What We <em>Offer</em></h2>
        <div className="offer-tab-list" role="tablist" aria-labelledby="offer-heading" aria-orientation="vertical">
          {offers.map((offer, index) => (
            <button key={offer.id} type="button"
              ref={node => { tabs.current[index] = node; }}
              className={`offer-tab ${active === index ? 'is-active' : ''}`}
              id={`offer-tab-${offer.id}`} role="tab"
              aria-controls={`offer-panel-${offer.id}`}
              aria-selected={active === index} tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)} onKeyDown={event => onKeyDown(event, index)}>
              <span className="offer-tab-icon"><Image src={`/about/icons/${offer.id}.webp`} width={27} height={27} alt="" /></span>
              <span className="offer-tab-label">{offer.title}</span>
              <span className="offer-chevron" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <div className="offer-panels">
        {offers.map((offer, index) => (
          <article key={offer.id} id={`offer-panel-${offer.id}`}
            className={`offer-panel ${active === index ? 'is-active' : ''}`}
            role="tabpanel" aria-labelledby={`offer-tab-${offer.id}`}
            tabIndex={0} hidden={active !== index}>
            <div className="offer-panel-copy">
              <h3>{offer.title}</h3>
              <p className="offer-subtitle">{offer.subtitle}</p>
              <p className="offer-description">{offer.description}</p>
            </div>
            <figure className="offer-panel-photo">
              <Image src={`/about/${offer.image}`} alt={offer.alt} fill quality={90}
                sizes="(max-width: 767px) 100vw, 33vw" />
            </figure>
          </article>
        ))}
      </div>
    </section>
  );
}
