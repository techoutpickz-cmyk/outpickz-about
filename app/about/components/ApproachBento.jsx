import Image from 'next/image';

export default function ApproachBento() {
  return (
    <section className="about-bento op-reveal" aria-label="Our approach, product selection and service">
      <article className="bento-card bento-feature" id="approach">
        <figure className="bento-media bento-feature-image">
          {/* Replace public/about/approach.webp with your own screenshot whenever ready. */}
          <Image src="/about/approach.webp" alt="Outpickz mobile shopping alongside parcels and lifestyle products" fill quality={90} sizes="(max-width: 767px) 100vw, 50vw" />
        </figure>
        <div className="bento-copy">
          <h2 className="bento-title">Our Approach to <em>E-Commerce</em></h2>
          <p>We leverage technology to build a responsive, customer-friendly, e-commerce platform that makes shopping simple, convenient, and reliable for customers across India.</p>
          <p>Our focus is on offering a smooth online shopping experience, a relevant product range, and a platform that customers can trust for their everyday needs.</p>
        </div>
      </article>

      <article className="bento-card bento-small bento-quality" id="quality">
        <div className="bento-copy">
          <h2 className="bento-title">Quality &amp; Product <em>Selection</em></h2>
          <p>We focus on selecting products that are practical, reliable, and relevant to our customers’ everyday needs, with an emphasis on quality, functionality, and overall value.</p>
        </div>
        <figure className="bento-media bento-side-image">
          <Image src="/about/quality.webp" alt="Shopping cart filled with delivery boxes" fill quality={90} sizes="(max-width: 767px) 100vw, 25vw" />
        </figure>
      </article>

      <article className="bento-card bento-small bento-india" id="india">
        <div className="bento-copy">
          <h2 className="bento-title">Serving Customers Across <em>India</em></h2>
          <p>We are committed to serving the diverse needs of customers across India, from major cities to smaller towns and regions, by making a wide range of useful and value-driven products available online.</p>
        </div>
        <figure className="bento-media bento-side-image bento-map">
          <Image src="/about/india-map.webp" alt="Illustrative orange India outline with delivery location pins" fill quality={90} sizes="(max-width: 767px) 100vw, 25vw" />
        </figure>
      </article>
    </section>
  );
}
