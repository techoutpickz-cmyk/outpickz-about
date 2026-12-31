import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const categories = [
  ['Electronics','electronics','Electronics'], ['Kitchen','kitchen','kitchen'], ['Home','home','Home'],
  ['Fashion','fashion','Fashion'], ['Automotive','automotive','Automotive'], ['Sports','sports','Sports'],
  ['Pets','pets','Pets'], ['Personal Care','personal-care','Beauty'], ['Jewellery','jewellery','jewellery'],
  ['Toys','toys','Toys'], ['Daily','daily','Daily'],
];
const shop = 'https://outpickz.com/Products';
export default function ProductCategories() {
  return <section className="op-category-section op-reveal" aria-labelledby="op-category-title">
    <div className="op-category-grid">
      <div className="op-category-intro">
        <div className="op-category-copy">
          <h2 id="op-category-title">Discover Our <em>Product Categories</em></h2>
          <p>Shop smarter. Live better.</p>
          <a className="op-btn" href={shop}>Explore All Categories <ArrowRight size={16}/></a>
        </div>
        <div className="op-category-intro-media"><Image src="/about/categories/intro.webp" alt="" fill sizes="(max-width:650px) 36vw, (max-width:1100px) 35vw, 25vw" className="op-category-intro-art" /></div>
      </div>
      {categories.map(([title, key, slug]) => <a key={key} className={`op-category-tile op-cat-${key}`} href={`https://outpickz.com/category/${slug}`}>
        <span className="op-category-label">{title}<ArrowRight size={17} aria-hidden="true"/></span>
        <div className="op-category-art"><Image src={`/about/categories/${key}.webp`} alt="" fill sizes="(max-width:650px) 45vw, (max-width:1000px) 30vw, 24vw" /></div>
      </a>)}
    </div>
  </section>;
}
