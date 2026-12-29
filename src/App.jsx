import React from "react";

const services = [
  { number: "01", title: "Branded merchandise", copy: "Custom engraving on tumblers, drinkware and everyday pieces your customers and team will actually use." },
  { number: "02", title: "Business signage", copy: "Distinctive signs, plaques and displays that bring your name, space and brand to life." },
  { number: "03", title: "Custom projects", copy: "Thoughtful one-off work, from engraved mirrors and lake maps to recognition pieces and meaningful gifts." },
];

const projects = [
  { category: "BRANDED MERCHANDISE", title: "A better kind of company gift", note: "Engraved drinkware & branded pieces" },
  { category: "BUSINESS SIGNAGE", title: "Make your space unmistakably yours", note: "Custom signs & display pieces" },
  { category: "CUSTOM PROJECTS", title: "Made to mean something", note: "Mirrors, keepsakes & one-off work" },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function App() {
  return (
    <main>
      <div className="announcement">HALIBURTON HIGHLANDS, ONTARIO <span>·</span> PROUDLY CANADIAN-OWNED</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Studio One Eighteen home">
          <span className="brand-mark">118</span>
          <span className="brand-name">STUDIO ONE EIGHTEEN<small>COTTAGE COUNTRY LASERCRAFT</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">What we do</a>
          <a href="#work">Selected work</a>
          <a href="#about">Our approach</a>
        </nav>
        <a className="header-cta" href="#contact">Start a project <Arrow /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> CUSTOM ENGRAVING & SIGNAGE</p>
          <h1>Good work.<br/><em>Made personal.</em></h1>
          <p className="hero-intro">Distinctive engraving and custom pieces for businesses, brands and people across the Haliburton Highlands.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#contact">Tell us what you have in mind <Arrow /></a>
            <a className="text-link" href="#work">Explore our work <span>↓</span></a>
          </div>
          <div className="hero-foot"><span>01 / 03</span><span>DESIGNED WITH PURPOSE. MADE TO LAST.</span></div>
        </div>
        <div className="hero-visual" aria-label="Photograph of a finished custom engraving project to be added">
          <div className="photo-placeholder hero-photo">
            <span className="photo-index">STUDIO 118 / FEATURED WORK</span>
            <div className="placeholder-art"><span className="art-ring">118</span><span className="art-caption">YOUR<br/>BRAND<br/>HERE</span></div>
            <span className="photo-instruction">Replace with a strong photograph of your engraved work</span>
          </div>
          <div className="hero-stamp"><span>LOCAL</span><strong>BY DESIGN</strong><span>HALIBURTON · ON</span></div>
        </div>
      </section>

      <section className="trust-strip">
        <span>LOCALLY OWNED</span><i>✳</i><span>CRAFTED IN ONTARIO</span><i>✳</i><span>BUILT AROUND YOUR IDEA</span><i>✳</i><span>MADE TO BE KEPT</span>
      </section>

      <section className="section services" id="services">
        <div className="section-heading">
          <div><p className="eyebrow">WHAT WE BRING TO THE TABLE</p><h2>Thoughtful details.<br/><em>Lasting impressions.</em></h2></div>
          <p className="section-aside">From a single meaningful piece to a run of branded merchandise, we make custom work feel considered from the first conversation to the finished result.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => <article className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>
            <h3>{service.title}</h3><p>{service.copy}</p>
            <a href="#contact" aria-label={`Ask about ${service.title}`}>Discuss a project <Arrow /></a>
          </article>)}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="work-top"><div><p className="eyebrow">A FEW DIRECTIONS WE CAN TAKE</p><h2>Made for the<br/><em>real world.</em></h2></div><p>Every project starts with what you need it to do, who it's for and how you want it to feel.</p></div>
        <div className="project-grid">
          {projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.title}>
            <div className="project-image"><span className="photo-index">STUDIO 118 / 0{index + 1}</span><span className="project-placeholder-label">PROJECT PHOTOGRAPH</span><span className="project-image-note">Your finished work goes here</span></div>
            <div className="project-meta"><span>{project.category}</span><span>0{index + 1}</span></div>
            <h3>{project.title}</h3><p>{project.note}</p>
          </article>)}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-image"><span className="photo-index">THE STUDIO / HALIBURTON HIGHLANDS</span><div className="about-monogram">118<span>°</span></div><p>LOCAL ROOTS. PERSONAL WORK.</p></div>
        <div className="about-copy"><p className="eyebrow">A SMALL STUDIO WITH A PERSONAL APPROACH</p><h2>Not off the shelf.<br/><em>Made for you.</em></h2><p>Studio One Eighteen is a Canadian-owned engraving studio in the Haliburton Highlands. We work with local businesses and individuals to create custom pieces with care, precision and a little character.</p><p>Good work starts with a conversation. Tell us what you're trying to make, and we'll help you figure out the right way to bring it to life.</p><a className="text-link dark-link" href="#contact">A little more about working with us <Arrow /></a></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy"><p className="eyebrow"><span className="eyebrow-line" /> HAVE SOMETHING IN MIND?</p><h2>Let's make<br/><em>something good.</em></h2><p>Tell us a little about your idea. Whether you have a clear plan or just the beginning of one, we'd be glad to hear about it.</p>
          <div className="contact-details"><span>EMAIL</span><a href="mailto:support@studio118.ca">support@studio118.ca</a><span>BASED IN</span><strong>Haliburton Highlands, Ontario</strong></div>
        </div>
        <div className="contact-panel">
          <span className="form-kicker">START A CONVERSATION</span>
          <h3>What are you thinking?</h3>
          <p>For now, send us an email with a few details about your project. We'll get back to you to talk through the next steps.</p>
          <a className="button button-gold" href="mailto:support@studio118.ca?subject=Studio%20118%20Project%20Enquiry">Email Studio 118 <Arrow /></a>
          <span className="form-note">A direct line to the people doing the work.</span>
        </div>
      </section>

      <footer className="site-footer"><a className="footer-brand" href="#top">STUDIO ONE EIGHTEEN <span>118</span></a><span>COTTAGE COUNTRY LASERCRAFT · HALIBURTON, ONTARIO</span><a href="mailto:support@studio118.ca">GET IN TOUCH <Arrow /></a><small>© {new Date().getFullYear()} STUDIO ONE EIGHTEEN. MADE IN ONTARIO.</small></footer>
    </main>
  );
}
