"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Boxes, BriefcaseBusiness, Check,
  ChevronDown, ChevronLeft, ChevronRight, Globe2, MapPin, Menu,
  PackageCheck, Phone, ShieldCheck, Truck, UsersRound, X,
} from "lucide-react";

const PHONE_ONE = "8197702225";
const PHONE_TWO = "9108359897";
const WA_NUMBER = "918197702225";
const waLink = (message: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
const imageUrl = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

const services = [
  { title: "Household shifting", icon: Boxes, image: "photo-1600518464441-9154a4dea21b", text: "Thoughtful home moves, planned around your belongings, timing and destination.", message: "Hello Balaji Packers and Movers, I would like to enquire about household shifting." },
  { title: "Office relocation", icon: BriefcaseBusiness, image: "photo-1497366754035-f200968a6e72", text: "A coordinated move for office furniture, equipment and everyday essentials.", message: "Hello Balaji Packers and Movers, I would like to enquire about office relocation." },
  { title: "Packing & unpacking", icon: PackageCheck, image: "photo-1600880292203-757bb62b4baf", text: "Careful packing and unpacking support to help keep goods protected in transit.", message: "Hello Balaji Packers and Movers, I would like to enquire about packing and unpacking." },
  { title: "Loading & unloading", icon: UsersRound, image: "photo-1586528116311-ad8dd3c8310d", text: "Practical loading and unloading assistance for household and commercial goods.", message: "Hello Balaji Packers and Movers, I would like to enquire about loading and unloading." },
  { title: "Furniture transportation", icon: Truck, image: "photo-1558618666-fcd25c85cd64", text: "Transport for furniture and bulky items, from a single delivery to a full move.", message: "Hello Balaji Packers and Movers, I would like to enquire about furniture transportation." },
  { title: "Commercial goods", icon: Boxes, image: "photo-1580674285054-bed31e145f59", text: "Goods transportation for business requirements and commercial cargo movement.", message: "Hello Balaji Packers and Movers, I would like to enquire about commercial goods transportation." },
  { title: "Long-distance transport", icon: Globe2, image: "photo-1519003722824-194d4455a60c", text: "Plan a longer journey for your goods, with a clear route and requirements.", message: "Hello Balaji Packers and Movers, I would like to enquire about long-distance transportation." },
  { title: "Interstate transport", icon: Truck, image: "photo-1601584115197-04ecc0da31d7", text: "Goods movement between Karnataka and destinations across India.", message: "Hello Balaji Packers and Movers, I would like to enquire about interstate transportation." },
];
const photos = [
  { label: "Transportation vehicles", image: "photo-1519003722824-194d4455a60c", size: "wide" },
  { label: "Goods transportation", image: "photo-1601584115197-04ecc0da31d7", size: "tall" },
  { label: "Packing activities", image: "photo-1600880292203-757bb62b4baf", size: "normal" },
  { label: "Loading & unloading", image: "photo-1586528116311-ad8dd3c8310d", size: "normal" },
  { label: "Household shifting", image: "photo-1600518464441-9154a4dea21b", size: "wide" },
];
const heroSlides = [
  { image: "photo-1601584115197-04ecc0da31d7", alt: "Cargo truck travelling on a highway" },
  { image: "photo-1519003722824-194d4455a60c", alt: "Commercial transport truck ready for a long-distance journey" },
  { image: "photo-1586528116311-ad8dd3c8310d", alt: "Goods being prepared for transport at a logistics warehouse" },
  { image: "photo-1600518464441-9154a4dea21b", alt: "Household belongings prepared for relocation" },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="section-label"><span />{children}</div>;
}

export default function Site({ copyrightYear }: { copyrightYear: number }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [formError, setFormError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (lightbox === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowLeft") setLightbox((current) => current === null ? null : (current + photos.length - 1) % photos.length);
      if (event.key === "ArrowRight") setLightbox((current) => current === null ? null : (current + 1) % photos.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    const mobile = String(data.get("mobile") ?? "").replace(/\D/g, "");
    if (mobile.length < 10 || mobile.length > 13) {
      setFormError(true);
      return;
    }
    const message = [
      "Hello Balaji Packers and Movers, I'd like to request a quotation.",
      `Name: ${data.get("name")}`, `Mobile: ${data.get("mobile")}`,
      `Pickup: ${data.get("pickup")}`, `Delivery: ${data.get("delivery")}`,
      `Service: ${data.get("service")}`, `Moving date: ${data.get("date") || "Not decided"}`,
      `Requirements: ${data.get("requirements") || "None shared"}`,
    ].join("\n");
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setFormError(false);
    setSubmitting(true);
    form.reset();
    window.setTimeout(() => setSubmitting(false), 1200);
  };

  return <>
    <header className="site-header">
      <div className="topline"><div className="container top-inner"><span><MapPin size={14} /> Mysore, Karnataka, India</span><span className="top-tagline">Safe Move... Our Promise...</span><span className="top-contact"><Phone size={13} /> <a href={`tel:${PHONE_ONE}`}>{PHONE_ONE}</a><i /><a href={`tel:${PHONE_TWO}`}>{PHONE_TWO}</a></span></div></div>
      <nav className="nav-wrap container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Balaji Packers and Movers home"><span className="brand-mark brand-logo-wrap"><Image src="/balaji-logo.svg" alt="" width={54} height={54} className="brand-logo" /></span><span className="brand-text"><strong>BALAJI</strong><small>PACKERS &amp; MOVERS</small></span></a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
             {[["Home", "#home"], ["About", "#about"], ["Services", "#services"], ["Transportation", "#transportation"], ["Contact", "#contact"]].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-quote" href="#contact" onClick={closeMenu}>Get a quote <ArrowUpRight size={16} /></a>
        </div>
      </nav>
    </header>

    <main>
      <section className="hero" id="home"><div className="hero-image" aria-label="Transportation and moving service photos">{heroSlides.map((slide, index) => <div className={`hero-image-slide ${heroSlide === index ? "is-active" : ""}`} key={slide.image} aria-hidden={heroSlide !== index}><Image src={imageUrl(slide.image, 1800)} alt={slide.alt} fill priority={index === 0} sizes="100vw" /></div>)}</div><div className="hero-shade"/><div className="container hero-content"><div className="hero-copy"><div className="eyebrow eyebrow-light"><span/> MYSORE ROOTED. INDIA CONNECTED.</div><h1>Moving your world,<br/><em>safely and reliably.</em></h1><p>Professional packers, movers and transportation services from Mysore to anywhere in India.</p><div className="hero-actions"><a className="button button-gold" href="#contact">Get a free quote <ArrowRight size={18}/></a><a className="button button-outline" href={`tel:${PHONE_ONE}`}><Phone size={17}/> Call us now</a></div><div className="hero-note"><span className="note-icon"><MapPin size={17}/></span><span>Local moves and long-haul goods transportation<br/><b>One dependable team for the journey.</b></span></div></div><div className="hero-side-note"><span>ON THE MOVE</span><i/> MYSORE · INDIA</div><div className="hero-vehicle-mark"><span><Truck size={18}/></span><b>BALAJI<small>PACKERS &amp; MOVERS</small></b></div></div><a className="scroll-hint" href="#trust"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a><div className="hero-coordinate">12.2958° N &nbsp; 76.6394° E</div><div className="hero-slide-controls" role="group" aria-label="Hero background slides">{heroSlides.map((slide, index) => <button key={slide.image} type="button" className={heroSlide === index ? "is-active" : ""} aria-label={`Show slide ${index + 1}: ${slide.alt}`} aria-pressed={heroSlide === index} onClick={() => setHeroSlide(index)} />)}</div></section>

      <section className="trust-strip" id="trust"><div className="container trust-grid">{[[ShieldCheck,"Safe goods handling"],[Truck,"Reliable transportation"],[PackageCheck,"Professional packing"],[Globe2,"Local & interstate service"]].map(([Icon,label]) => {const I = Icon as typeof ShieldCheck; return <div className="trust-item" key={label as string}><I size={21}/><span>{label as string}</span></div>;})}</div></section>

      <section className="about section-pad" id="about"><div className="container about-grid"><div className="about-visual"><Image src={imageUrl("photo-1519003722824-194d4455a60c", 1200)} alt="Freight truck ready for a long-distance goods journey" width={1200} height={800} sizes="(max-width: 760px) 100vw, 50vw" /><div className="visual-caption"><Truck size={20}/><span>Every journey, handled with care.</span></div><div className="image-index">01 <span>/</span> 04</div></div><div className="about-copy"><SectionLabel>ABOUT BALAJI</SectionLabel><h2>Every move matters.<br/><em>Every delivery counts.</em></h2><p className="lead">Balaji Packers and Movers is a Mysore-based relocation and goods transportation service, helping people and businesses move what matters.</p><p>From a household move across town to commercial goods travelling between states, we focus on careful handling, dependable coordination and service that puts the customer first.</p><div className="about-points"><div><Check size={17}/> Affordable, transparent quotations</div><div><Check size={17}/> Local and interstate logistics</div><div><Check size={17}/> Relocation and transportation</div></div><a className="text-link" href="#services">Explore our services <ArrowRight size={17}/></a></div></div></section>

      <section className="services section-pad" id="services"><div className="container"><div className="section-heading"><div><SectionLabel>HOW WE CAN HELP</SectionLabel><h2>Services for every<br/><em>kind of move.</em></h2></div><div className="heading-aside"><p>From a room across Mysore to a full commercial load across India, let&apos;s plan the right service for you.</p><a className="text-link" href="#contact">Discuss your requirements <ArrowRight size={16}/></a></div></div><div className="services-grid">{services.map((service,index) => {const Icon=service.icon; return <article className="service-card" key={service.title}><div className="service-image"><Image src={imageUrl(service.image, 700)} alt={`${service.title} service`} width={700} height={500} sizes="(max-width: 760px) 50vw, (max-width: 1000px) 50vw, 25vw" /><span className="service-number">0{index+1}</span><span className="service-icon"><Icon size={20}/></span></div><div className="service-body"><h3>{service.title}</h3><p>{service.text}</p><a href={waLink(service.message)} target="_blank" rel="noreferrer">Enquire now <ArrowUpRight size={15}/></a></div></article>;})}</div></div></section>

      <section className="transport" id="transportation"><div className="transport-photo"><Image src={imageUrl("photo-1601584115197-04ecc0da31d7", 1600)} alt="Cargo truck on a long-distance road" fill sizes="(max-width: 760px) 100vw, 65vw" /></div><div className="transport-overlay"/><div className="container transport-inner"><div className="transport-copy"><SectionLabel>GOODS TRANSPORTATION</SectionLabel><div className="transport-kicker">LOCAL <span>•</span> INTERCITY <span>•</span> INTERSTATE</div><h2>From Mysore to<br/><em>anywhere in India.</em></h2><p>Need a vehicle to transport your goods? Balaji Packers and Movers also provides goods transportation services for different distances and destinations across states.</p><ul>{["Goods transportation","Commercial cargo movement","Long-distance transportation","Interstate goods movement","Vehicle availability for your requirements"].map(item=><li key={item}><Check size={16}/>{item}</li>)}</ul><a className="button button-gold" href={waLink("Hello Balaji Packers and Movers, I need to book a vehicle for goods transportation. Please share availability and a quotation.")} target="_blank" rel="noreferrer">Book a transportation vehicle <ArrowRight size={18}/></a></div><div className="transport-stamp"><Truck size={29}/><span>GOODS<br/>IN MOTION</span><i>MY ↗ IN</i></div></div></section>

      <section className="why section-pad"><div className="container"><div className="why-heading"><SectionLabel>THE BALAJI DIFFERENCE</SectionLabel><h2>A better move starts<br/>with <em>the right people.</em></h2></div><div className="why-grid">{[[ShieldCheck,"Careful goods handling","We treat your belongings and cargo with attention at every step."],[Truck,"Reliable transportation","Clear coordination from pickup through to the delivery destination."],[PackageCheck,"Professional packing","Practical packing support to help prepare goods for the road."],[Check,"Transparent quotations","Understand the service and costs before your move gets underway."],[UsersRound,"Customer-focused service","Your schedule and specific requirements help shape the plan."],[Globe2,"Local & interstate coverage","Local Mysore moves, Karnataka routes and destinations across India."]].map(([Icon,title,desc],i)=>{const I=Icon as typeof ShieldCheck;return <article className="why-card" key={title as string}><div className="why-top"><I size={22}/><span>0{i+1}</span></div><h3>{title as string}</h3><p>{desc as string}</p></article>;})}</div></div></section>

      <section className="gallery section-pad" id="gallery"><div className="container"><div className="section-heading gallery-heading"><div><SectionLabel>A GLIMPSE OF THE JOURNEY</SectionLabel><h2>Work in motion.</h2></div><p>Sample imagery shown for illustration. We look forward to adding photographs of our own vehicles and work.</p></div><div className="gallery-grid">{photos.map((photo,index)=><button className={`gallery-tile ${photo.size}`} key={photo.label} onClick={()=>setLightbox(index)} aria-label={`View ${photo.label} photo`}><Image src={imageUrl(photo.image, 1000)} alt={photo.label} width={1000} height={800} sizes="(max-width: 760px) 50vw, 33vw" /><span className="gallery-caption"><span>{photo.label}</span><ArrowUpRight size={17}/></span></button>)}</div></div></section>

      <section className="contact section-pad" id="contact"><div className="container"><div className="contact-intro"><SectionLabel>LET&apos;S GET MOVING</SectionLabel><h2>Tell us what you<br/><em>need to move.</em></h2><p>Share a few details for a more useful conversation. Your enquiry opens in WhatsApp, ready for you to send.</p></div><div className="contact-grid"><div className="contact-info"><div className="contact-card"><div className="contact-icon"><MapPin size={21}/></div><div><small>FIND US</small><strong>Balaji Packers and Movers</strong><span>Mysore, Karnataka, India</span></div></div><div className="contact-card"><div className="contact-icon"><UsersRound size={21}/></div><div><small>CONTACT PERSON</small><strong>Dhananjay TC</strong><span>We&apos;re happy to discuss your move.</span></div></div><div className="contact-card"><div className="contact-icon"><Phone size={21}/></div><div><small>CALL EITHER NUMBER</small><strong><a href={`tel:${PHONE_ONE}`}>{PHONE_ONE}</a></strong><strong><a href={`tel:${PHONE_TWO}`}>{PHONE_TWO}</a></strong></div></div><div className="contact-actions"><a className="button button-navy" href={`tel:${PHONE_ONE}`}><Phone size={17}/> Call us</a><a className="button button-whatsapp" href={waLink("Hello Balaji Packers and Movers, I'd like to discuss a service enquiry.")} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={17}/></a></div><div className="map-placeholder"><div className="map-placeholder-grid"/><MapPin size={27}/><strong>Mysore, Karnataka</strong><span>Google Maps location placeholder</span><a href="https://maps.google.com/?q=Mysore,Karnataka,India" target="_blank" rel="noreferrer">Open map <ArrowUpRight size={14}/></a></div></div>
        <form className="enquiry-form" onSubmit={handleSubmit} onChange={()=>formError&&setFormError(false)}><div className="form-header"><div><span>ENQUIRY FORM</span><h3>Request a free quote</h3></div><span className="form-step">01 <i>/</i> 01</span></div><div className="form-row"><label>Customer name *<input name="name" autoComplete="name" placeholder="Your full name" required maxLength={80}/></label><label>Mobile number *<input name="mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" pattern="[0-9]{10,13}" required/></label></div><div className="form-row"><label>Pickup location *<input name="pickup" placeholder="City or PIN code" required maxLength={120}/></label><label>Delivery location *<input name="delivery" placeholder="City or PIN code" required maxLength={120}/></label></div><div className="form-row"><label>Type of service *<span className="select-wrap"><select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{["Household shifting","Office relocation","Packing and unpacking","Loading and unloading","Furniture transportation","Commercial goods transportation","Long-distance transportation","Interstate transportation"].map(s=><option key={s}>{s}</option>)}</select><ChevronDown size={17}/></span></label><label>Moving date<input name="date" type="date"/></label></div><label>Additional requirements<textarea name="requirements" rows={3} placeholder="Anything else we should know?" maxLength={1000}/></label><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>{formError&&<p className="form-error" role="alert">Please enter a valid mobile number (10–13 digits).</p>}<button className="button button-gold form-submit" type="submit" disabled={submitting}>{submitting ? "Opening WhatsApp…" : "Continue on WhatsApp"} <ArrowRight size={18}/></button><p className="form-privacy"><ShieldCheck size={14}/> Your details are used only to respond to this enquiry.</p></form>
      </div></div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><a className="brand brand-inverse" href="#home"><span className="brand-mark brand-logo-wrap"><Image src="/balaji-logo.svg" alt="" width={54} height={54} className="brand-logo" /></span><span className="brand-text"><strong>BALAJI</strong><small>PACKERS &amp; MOVERS</small></span></a><p>Safe Move... Our Promise...</p><span>Relocation and goods transportation from Mysore to destinations across India.</span></div><div className="footer-links"><strong>EXPLORE</strong><a href="#about">About us</a><a href="#services">Our services</a><a href="#transportation">Transportation</a><a href="#gallery">Gallery</a></div><div className="footer-links"><strong>GET IN TOUCH</strong><a href={`tel:${PHONE_ONE}`}>{PHONE_ONE}</a><a href={`tel:${PHONE_TWO}`}>{PHONE_TWO}</a><a href="#contact">Mysore, Karnataka</a><a href={waLink("Hello, I'd like to enquire about Balaji Packers and Movers services.")} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={13}/></a></div><div className="footer-cta"><span>HAVE A MOVE IN MIND?</span><h3>Let&apos;s plan it<br/>together.</h3><a href="#contact">Get a free quote <ArrowRight size={16}/></a></div></div><div className="footer-bottom"><span>© {copyrightYear} Balaji Packers and Movers. All rights reserved.</span><span className="social-placeholder"><a href="#contact" aria-label="Instagram social link placeholder">Instagram ↗</a><a href="#contact" aria-label="Facebook social link placeholder">Facebook ↗</a></span><span>SAFE MOVE... OUR PROMISE...</span></div></div></footer>

    <a className="floating-whatsapp" href={waLink("Hello Balaji Packers and Movers, I'd like to make an enquiry.")} target="_blank" rel="noreferrer" aria-label="Chat with Balaji Packers and Movers on WhatsApp"><span className="wa-glyph">◉</span><span>Chat with us</span></a>
    <a className="floating-call" href={`tel:${PHONE_ONE}`} aria-label={`Call Balaji Packers and Movers at ${PHONE_ONE}`}><Phone size={20}/></a>
    {lightbox!==null&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={()=>setLightbox(null)}><button className="lightbox-close" aria-label="Close gallery" onClick={()=>setLightbox(null)}><X/></button><button className="lightbox-arrow prev" aria-label="Previous photo" onClick={e=>{e.stopPropagation();setLightbox((lightbox+photos.length-1)%photos.length);}}><ChevronLeft/></button><div className="lightbox-content" onClick={e=>e.stopPropagation()}><Image src={imageUrl(photos[lightbox].image, 1500)} alt={photos[lightbox].label} width={1500} height={1000} sizes="90vw"/><span>{photos[lightbox].label} <small>{lightbox+1} / {photos.length}</small></span></div><button className="lightbox-arrow next" aria-label="Next photo" onClick={e=>{e.stopPropagation();setLightbox((lightbox+1)%photos.length);}}><ChevronRight/></button></div>}
  </>;
}
