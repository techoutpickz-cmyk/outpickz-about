'use client';
import {useState,useRef} from 'react';
import Image from 'next/image';
import {Gem,ShoppingCart,MapPin,ShieldCheck,Headset,Award,Users,Boxes,Truck,Zap,Search,Package,Handshake,ArrowRight,ChevronRight,Menu,CalendarDays,Rocket,Trophy} from 'lucide-react';
import './about.css';
import './reference-sections.css';
import './smooth-motion.css';
import './hero-slider.css';
import HeroSlider from './components/HeroSlider';
import useScrollMotion from './components/useScrollMotion';
import ReferenceOffer from './components/ReferenceOffer';
import ApproachBento from './components/ApproachBento';
import ProductCategories from './components/ProductCategories';
import './product-categories.css';
import './about-polish.css';
const benefits=[['Legally Registered Company','A duly registered Indian company operating in India.',Award],['Customer-Focused Support','We’re here to help, with responsive and friendly support.',Users],['Carefully Selected Products','A practical and relevant product range for everyday needs.',Boxes],['Secure & Convenient Payments','Shop with confidence using trusted payment options.',ShieldCheck],['Delivery Across India','Serving customers in cities, towns and regions across the country.',Truck],['Reliable Shopping Experience','A simple, transparent and hassle-free online shopping journey.',Zap]];
const journals=[['Shopping Tips','Smart Shopping Tips for a Better Experience','journal1'],['Product Guide','Choosing Useful Everyday Products','journal2'],['Online Safety','Online Shopping Safety Tips You Should Know','journal3']];
function Photo({name,alt='',className=''}){return <div className={'op-photo '+className}><Image src={'/about/'+name+(name === 'story-detail' ? '.jpg' : '.webp')} alt={alt} fill quality={90} priority={name === "hero"} sizes={["kitchen","electronics","beauty","essentials"].includes(name) ? "(max-width: 650px) 50vw, 25vw" : name.startsWith("journal") ? "(max-width: 650px) 100vw, 33vw" : "(max-width: 650px) 100vw, 50vw"} style={{objectFit:'cover'}}/></div>}
export default function About(){
  const [menu,setMenu]=useState(false);
  const pageRef=useRef(null);

  useScrollMotion(pageRef);

  return (
    <main className="op-about" ref={pageRef}>
      <header className="op-header">
        <a className="op-brand" href="/" aria-label="Outpickz home">
          <Image
            src="/about/logo.webp"
            width={184}
            height={68}
            alt="Outpickz"
          />
        </a>
        <button
          className="op-menu"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="op-main-nav"
          aria-label="Toggle menu"
        >
          <Menu />
        </button>
        <nav
          id="op-main-nav"
          aria-label="Main navigation"
          className={menu ? "op-open" : ""}
        >
          <a href="/">Home</a>
          <a href="/about" aria-current="page">
            About
          </a>
          <a href="#how">How It Works</a>
          <a href="/contact">Contact</a>
        </nav>
        <a className="op-outline" href="https://outpickz.com/Products">
          Shopping <ArrowRight size={15} />
        </a>
      </header>
      <HeroSlider />
      <div className="op-container container-fluid">
        <section className="op-story op-reveal">
          <div className="op-story-visual">
            <Photo
              name="story"
              className="op-story-back"
              alt="Order packing workbench"
            />
            <Photo
              name="story-detail"
              className="op-story-front"
              alt="Carefully packed everyday essentials"
            />
          </div>
          <div className="op-story-copy">
            <h2>
              About <em>Us</em>
            </h2>
            <p>
              Outpickz Pvt Ltd is a legally registered company operating in
              India and is part of the country’s expanding digital and
              e-commerce ecosystem. Our business is built around online retail,
              e-commerce, product discovery, and customer-centric shopping
              experiences.
            </p>
            <p>
              From discovering products online to receiving an order at your
              doorstep, we work to make every stage of the shopping journey
              straightforward and transparent. Our platform is designed to serve
              customers looking for convenient and reliable online shopping in
              India.
            </p>
          </div>
        </section>
        <section className="op-brand-story op-reveal">
          <div className="op-brand-copy">
            <span className="op-reference-pill">
              About Us <ArrowRight size={14} />
            </span>
            <span className="op-brand-eyebrow">THE NAME BEHIND THE BRAND</span>
            <h2>
              Our Brand,
              <br />
              <em>Our Promise</em>
            </h2>
            <p>
              Outpickz stands for Outstanding Pickz. We bring thoughtfully
              selected products into everyday life, with a focus on quality,
              convenience and genuine value.
            </p>
            <a className="op-reference-pill" href="#journey-title">
              Learn More <ArrowRight size={14} />
            </a>
          </div>
          <div className="op-brand-mark">
            <Image
              src="/about/brand-reference-mark.webp"
              alt="Outpickz — Shop Smarter. Live Better."
              width={1402}
              height={1122}
            />
          </div>
          <div className="op-logo-meanings">
            <div>
              <ShoppingCart size={28} />
              <strong>Shopping bag</strong>
              <span>Everyday shopping</span>
            </div>
            <div>
              <Zap size={28} />
              <strong>Motion lines</strong>
              <span>Speed and convenience</span>
            </div>
            <div>
              <span className="op-gradient-dot" />
              <strong>Orange gradient</strong>
              <span>Energy and optimism</span>
            </div>
          </div>
        </section>
        <section
          className="op-purpose op-reveal"
          aria-label="Our mission and vision"
        >
          <article>
            <div>
              <h2>Our Mission</h2>
              <p>
                To make everyday shopping simpler and more dependable by
                connecting customers across India with practical, carefully
                chosen products that offer genuine value.
              </p>
            </div>
            <Photo name="mission" alt="Packing an Outpickz order" />
          </article>
          <article>
            <div>
              <h2>Our Vision</h2>
              <p>
                To be a trusted, customer-centric e-commerce brand in India,
                known for quality, convenience, and a consistently better
                shopping experience.
              </p>
            </div>
            <Photo name="vision" alt="E-commerce warehouse shelves" />
          </article>
        </section>
        <section
          className="op-journey op-reveal"
          aria-labelledby="journey-title"
        >
          <div className="op-journey-art">
            <Image
              src="/about/journey.webp"
              alt="Shopping cart"
              width={1360}
              height={1156}
            />
          </div>
          <div className="op-journey-copy">
            <span className="op-reference-pill">
              Our Journey <ArrowRight size={14} />
            </span>
            <h2 id="journey-title">
              Our <em>Journey</em>
            </h2>
            <p>
              A remarkable journey of innovation, trust and growth — all for
              you.
            </p>
          </div>
          <div className="op-journey-steps">
            {[
              [
                "The Beginning",
                "A dream to make online shopping better.",
                CalendarDays,
              ],
              ["On Our Way", "Building Outpickz with a clear vision.", Rocket],
              ["With You", "Growing together with our customers.", Users],
              [
                "Beyond Limits",
                "Building a bigger and brighter future.",
                Trophy,
              ],
            ].map(([title, desc, Icon], index) => (
              <article key={title}>
                <Icon size={26} />
                <strong className="op-stage">
                  {["01", "02", "03", "04"][index]}
                </strong>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>
        <ReferenceOffer />
        <ProductCategories />
        <ApproachBento />
        <section className="op-founder-note op-reveal">
          <div>
            <h2>Our Founder & Managing Director</h2>
            <h3>
              <em>Bresto Saji</em>
            </h3>
            <strong>Founder & Managing Director, Outpickz Pvt Ltd</strong>
            <p>
              With a strong interest in technology and digital business, Bresto
              Saji founded Outpickz with the vision of building a modern
              e-commerce company that combines technology with a customer-first
              approach.
            </p>
          </div>
          <Photo
            name="founder-laptop"
            alt="Sunlit workspace with the Outpickz logo on a laptop screen"
          />
        </section>
        <section className="op-reveal">
          <h2 className="op-center">
            — Why Choose <em>Outpickz?</em>
          </h2>
          <div className="op-benefits">
            {benefits.map(([title, desc, Icon]) => (
              <article key={title}>
                <Icon size={34} />
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          id="how"
          className="op-how op-reveal"
          aria-labelledby="op-how-title"
        >
          <div className="op-how-intro">
            <h2 id="op-how-title">
              How Shopping with <em>Outpickz Works</em>
            </h2>
            <p>
              From finding your favourites to receiving them at your doorstep,
              we keep every step simple.
            </p>
            <a className="op-btn" href="https://outpickz.com/Products">
              Start Shopping <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <ol className="op-how-flow">
            {[
              [
                "Browse products",
                "Discover useful products and choose what fits your everyday needs.",
                Search,
              ],
              [
                "Place your order",
                "Add your favourites to your cart and complete your checkout.",
                ShoppingCart,
              ],
              [
                "Receive your order",
                "Your products are packed and delivered to your doorstep.",
                Package,
              ],
            ].map(([title, desc, Icon], i) => (
              <li className="op-how-step" key={title}>
                <div className="op-how-symbol">
                  <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div className="op-how-step-copy">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
                <span className="op-how-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ol>
        </section>
        <section className="op-future op-reveal">
          <div>
            <h2>
              Building the Future of <em>Indian E-Commerce</em>
            </h2>
            <p>
              Outpickz is continuously working towards becoming a stronger, more
              customer-centric e-commerce brand in India, with a focus on
              technology, trust, and long-term value for our customers.
            </p>
            <a
              className="op-btn op-future-action"
              href="https://outpickz.com/Products"
            >
              Explore More <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <Photo name="future" alt="E-commerce warehouse" />
        </section>
        <section className="op-reveal">
          <h2>
            — From the <em>Outpickz Journal</em>
          </h2>
          <div className="op-journal">
            {journals.map(([tag, title, img]) => (
              <article key={title}>
                <div className="op-journal-image">
                  <Photo name={img} alt={title} />
                  <span>{tag}</span>
                </div>
                <div>
                  <h3>{title}</h3>
                  <a href="/blogs">Read More →</a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="op-commit op-reveal">
          <Handshake size={48} />
          <div>
            <h3>Our Commitment to Customers</h3>
            <p>
              Our commitment is to bring you the best shopping experience — with
              quality products, reliable service, and a customer-first approach.
            </p>
          </div>
          <a className="op-btn" href="mailto:info@outpickz.com">
            Connect With Outpickz <ArrowRight size={16} />
          </a>
        </section>
      </div>
      <footer className="op-footer">
        <div>
          <Image
            className="op-footer-logo"
            src="/about/logo.webp"
            width={150}
            height={55}
            alt="Outpickz"
          />
          <p>Build your business. We’ll handle the rest.</p>
        </div>
        <div>
          <h3>Important Links</h3>
          <a className="op-footer-link" href="/track">
            <ChevronRight size={16} aria-hidden="true" />
            <span>Track Your Shipment</span>
          </a>
          <a className="op-footer-link" href="/creator-club">
            <ChevronRight size={16} aria-hidden="true" />
            <span>Creator Club</span>
          </a>
          <a className="op-footer-link" href="/dropshipping">
            <ChevronRight size={16} aria-hidden="true" />
            <span>Dropshipping</span>
          </a>
        </div>
        <div>
          <h3>Contact Us</h3>
          <a href="mailto:contactoutpickz@gmail.com">
            contactoutpickz@gmail.com
          </a>
        </div>
        <small>
          Copyright © 2026 Outpickz Private Limited. All Rights Reserved.
        </small>
      </footer>
    </main>
  );}
