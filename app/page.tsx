import {
  Building2,
  CalendarCheck,
  CheckCircle2,
  Construction,
  Home,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "General Housekeeping",
    text: "Reliable recurring or one-time cleaning for homes and apartments.",
  },
  {
    icon: CalendarCheck,
    title: "Move-Out Cleaning",
    text: "Detailed cleaning designed to leave the property ready for inspection.",
  },
  {
    icon: Building2,
    title: "Office Cleaning",
    text: "Professional cleaning for offices, workspaces and commercial properties.",
  },
  {
    icon: Sparkles,
    title: "Multi-Tenant Cleaning",
    text: "Common-area and property cleaning for multi-unit residential buildings.",
  },
  {
    icon: Construction,
    title: "Post-Construction Cleaning",
    text: "Dust and debris cleanup after renovations, repairs or construction work.",
  },
  {
    icon: Wrench,
    title: "Lawn Maintenance & Small Repairs",
    text: "Practical maintenance support to help keep your property in good condition.",
  },
];

const trust = [
  ["Since 2015", "Established local experience"],
  ["Eco-Friendly", "Responsible cleaning products"],
  ["Flexible", "Services adapted to your needs"],
  ["Detail-Focused", "Work completed with care"],
];

export default function HomePage() {
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#top">
          <span className="brandMark">A</span>
          <span>Ariete Maintenance</span>
        </a>

        <nav className="navLinks">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#reviews">Reviews</a>
        </nav>

        <a className="button buttonSmall" href="tel:+17805662606">
          <Phone size={17} />
          Call Now
        </a>
      </header>

      <section id="top" className="hero">
        <div className="heroOverlay" />
        <div className="heroContent">
          <p className="eyebrow">Serving Edmonton and surrounding communities</p>
          <h1>Professional cleaning, done with care.</h1>
          <p className="heroText">
            Dependable residential and commercial cleaning with flexible service,
            thoughtful attention to detail and environmentally responsible products.
          </p>
          <div className="heroActions">
            <a className="button" href="#contact">
              Request a Free Quote
            </a>
            <a className="button buttonGhost" href="tel:+17805662606">
              <Phone size={19} />
              (780) 566-2606
            </a>
          </div>
        </div>
      </section>

      <section className="trustGrid sectionShell">
        {trust.map(([title, text]) => (
          <article className="trustItem" key={title}>
            <CheckCircle2 size={22} />
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </article>
        ))}
      </section>

      <section id="services" className="section sectionAlt">
        <div className="sectionShell">
          <div className="sectionHeading">
            <p className="eyebrow dark">Our services</p>
            <h2>Cleaning and maintenance for every kind of property.</h2>
            <p>
              From routine housekeeping to move-outs and commercial spaces, Ariete
              provides practical services tailored to each client.
            </p>
          </div>

          <div className="serviceGrid">
            {services.map(({ icon: Icon, title, text }) => (
              <article className="serviceCard" key={title}>
                <div className="iconBox">
                  <Icon size={26} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="sectionShell aboutGrid">
          <div className="aboutImage" role="img" aria-label="Professional cleaning team" />
          <div className="aboutCopy">
            <p className="eyebrow dark">About Ariete</p>
            <h2>Local experience. Flexible service. High standards.</h2>
            <p>
              Founded in 2015, Ariete Maintenance Services Inc. provides dependable,
              detail-oriented cleaning and maintenance services throughout Edmonton.
            </p>
            <p>
              What began as a small local operation has grown through a commitment to
              quality workmanship, flexibility and customer satisfaction. Ariete uses
              environmentally responsible cleaning products designed to protect clients,
              workers and the spaces they serve.
            </p>
            <div className="featureList">
              <span><ShieldCheck size={20} /> Professional and dependable</span>
              <span><Leaf size={20} /> Environmentally responsible</span>
              <span><Sparkles size={20} /> Thorough attention to detail</span>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="section sectionDark">
        <div className="sectionShell">
          <div className="sectionHeading light">
            <p className="eyebrow">Customer reviews</p>
            <h2>Trusted by local clients.</h2>
          </div>

          <div className="reviewGrid">
            <article className="reviewCard">
              <div className="stars" aria-label="5 out of 5 stars">
                {[1,2,3,4,5].map((n) => <Star key={n} size={19} fill="currentColor" />)}
              </div>
              <blockquote>
                “They did an amazing job on our windows inside and out at home.
                Professional and very detailed.”
              </blockquote>
              <strong>Erin</strong>
              <span>Google Review</span>
            </article>

            <article className="reviewCard">
              <div className="stars" aria-label="5 out of 5 stars">
                {[1,2,3,4,5].map((n) => <Star key={n} size={19} fill="currentColor" />)}
              </div>
              <blockquote>“Excellent.”</blockquote>
              <strong>Godspower Dinipre</strong>
              <span>Google Review</span>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" className="section contactSection">
        <div className="sectionShell contactGrid">
          <div>
            <p className="eyebrow dark">Get a free quote</p>
            <h2>Let’s make your space look its best.</h2>
            <p className="contactLead">
              Call Ariete Maintenance Services to discuss your property, preferred date
              and cleaning requirements.
            </p>

            <div className="contactDetails">
              <a href="tel:+17805662606">
                <Phone size={21} />
                <span><small>Call us</small>(780) 566-2606</span>
              </a>
              <div>
                <MapPin size={21} />
                <span><small>Service area</small>Edmonton, Alberta</span>
              </div>
              <div>
                <Mail size={21} />
                <span><small>Hours</small>Open daily until 8:30 p.m.</span>
              </div>
            </div>
          </div>

          <form
            className="quoteForm"
            action="mailto:"
            method="post"
            encType="text/plain"
          >
            <label>
              Name
              <input name="name" placeholder="Your name" required />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" placeholder="Your phone number" required />
            </label>
            <label>
              Service needed
              <select name="service" defaultValue="">
                <option value="" disabled>Select a service</option>
                {services.map((service) => (
                  <option key={service.title}>{service.title}</option>
                ))}
                <option>Post-Event Cleaning</option>
              </select>
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us briefly about your property and preferred date."
              />
            </label>
            <button className="button formButton" type="submit">
              Request a Quote
            </button>
            <small className="formNote">
              Demo form — connect the client’s email before launch.
            </small>
          </form>
        </div>
      </section>

      <footer>
        <div className="sectionShell footerInner">
          <div>
            <strong>Ariete Maintenance Services Inc.</strong>
            <p>Professional cleaning and property maintenance in Edmonton.</p>
          </div>
          <div className="footerRight">
            <a href="tel:+17805662606">(780) 566-2606</a>
            <span>© 2026 Ariete Maintenance Services Inc.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
