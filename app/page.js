
"use client";

const services = [
  ["01", "Social Media Management", "Build your brand presence and connect with your audience."],
  ["02", "Website Development", "Modern, responsive websites designed to convert visitors."],
  ["03", "Graphic Design", "Creative posts and visuals that make your brand stand out."],
  ["04", "SEO Optimization", "Improve your Google visibility and attract organic traffic."],
  ["05", "Video Editing & Reels", "Engaging video content that captures attention."],
  ["06", "Google & Meta Ads", "Smart advertising campaigns focused on real growth."],
  ["07", "E-commerce Management", "Build and manage your online store with confidence."]
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a href="#" className="logo">GLYDER<span>.</span></a>
        <div className="navlinks">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="navbtn" href="#contact">Let's Talk ↗</a>
      </nav>

      <section className="hero" id="home">
        <div className="tag">✦ DIGITAL GROWTH AGENCY</div>
        <h1>We Build Brands.<br />
          <span>We Create Impact.</span>
        </h1>
        <p>
          Your vision deserves a powerful digital presence.
          We help businesses grow through creative design,
          smart marketing and modern technology.
        </p>
        <div className="actions">
          <a href="#contact" className="primary">Start Your Project ↗</a>
          <a href="#services" className="secondary">Explore Services ↓</a>
        </div>
        <div className="herofoot">CREATIVITY · STRATEGY · GROWTH</div>
      </section>

      <section className="about" id="about">
        <div className="tag">✦ WHO WE ARE</div>
        <h2>More than an agency.<br />
          <span>Your growth partner.</span>
        </h2>
        <p>
          Glider Digitals is a digital marketing and creative
          agency helping businesses build strong online identities.
          We combine creativity, technology and strategy to turn
          ideas into meaningful digital experiences.
        </p>
      </section>

      <section className="services" id="services">
        <div className="tag">✦ WHAT WE DO</div>
        <h2>Our <span>Services</span></h2>
        <p className="sub">Everything your business needs to grow online.</p>
        <div className="servicegrid">
          {services.map(([number, name, description]) => (
            <article className="servicecard" key={number}>
              <span className="number">{number}</span>
              <h3>{name}</h3>
              <p>{description}</p>
              <a href="#contact">Let's discuss ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="why">
        <div className="tag">✦ WHY GLYDER</div>
        <h2>Big ideas.<br /><span>Meaningful results.</span></h2>
        <div className="whygrid">
          <div><b>01</b><h3>Creative Thinking</h3><p>Fresh ideas for a unique brand identity.</p></div>
          <div><b>02</b><h3>Smart Strategy</h3><p>Solutions built around your business goals.</p></div>
          <div><b>03</b><h3>Modern Solutions</h3><p>Digital experiences made for today's world.</p></div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="tag">✦ LET'S WORK TOGETHER</div>
        <h2>Ready to grow<br /><span>your business?</span></h2>
        <p>Let's turn your next big idea into reality.</p>
        <a className="primary" href="https://wa.me/923376267987">
          Chat on WhatsApp ↗
        </a>
        <a className="email" href="mailto:glyderdigital@gmail.com">
          glyderdigital@gmail.com
        </a>
      </section>

      <footer>
        <a href="#" className="logo">GLYDER<span>.</span></a>
        <p>Creative minds. Digital growth.</p>
        <p>© 2026 Glider Digitals. All rights reserved.</p>
      </footer>

      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #080b12; color: #f5f5f5;
          font-family: Arial, sans-serif; }
        a { text-decoration: none; color: inherit; }
        .nav { height: 82px; display: flex; align-items: center;
          justify-content: space-between; padding: 0 8%;
          border-bottom: 1px solid #242936; }
        .logo { font-size: 25px; font-weight: 900; letter-spacing: 2px; }
        .logo span, h1 span, h2 span { color: #b79aff; }
        .navlinks { display: flex; gap: 30px; color: #b9bdc8; font-size: 14px; }
        .navbtn { border: 1px solid #b79aff; padding: 12px 20px;
          border-radius: 30px; font-size: 13px; }
        .hero { min-height: 620px; padding: 125px 10% 70px;
          background: radial-gradient(ellipse at 80% 30%, #282044 0%, #080b12 55%); }
        .tag { color: #b79aff; font-size: 12px; letter-spacing: 3px;
          font-weight: bold; margin-bottom: 25px; }
        h1 { font-size: clamp(48px, 8vw, 88px); line-height: 1.08;
          letter-spacing: -4px; margin: 0 0 25px; }
        .hero p, .about p, .contact p { max-width: 580px;
          color: #aeb3c0; font-size: 17px; line-height: 1.9; }
        .actions { display: flex; gap: 15px; flex-wrap: wrap; margin-top: 35px; }
        .primary { display: inline-block; background: #b79aff; color: #100d18;
          padding: 16px 25px; border-radius: 5px; font-weight: bold; }
        .secondary { border: 1px solid #454052; padding: 16px 25px; border-radius: 5px; }
        .herofoot { margin-top: 85px; color: #77798a; letter-spacing: 4px; font-size: 11px; }
        .about, .services, .why, .contact { padding: 100px 10%; }
        h2 { font-size: clamp(36px, 6vw, 60px); line-height: 1.2;
          letter-spacing: -2px; margin: 0 0 25px; }
        .about { background: #10131d; }
        .services { background: #080b12; }
        .sub { color: #aeb3c0; margin-bottom: 45px; }
        .servicegrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        .servicecard { background: #111621; border: 1px solid #292d3b;
          padding: 30px; min-height: 230px; transition: .3s; }
        .servicecard:hover { border-color: #b79aff; transform: translateY(-5px); }
        .number { color: #b79aff; font-size: 13px; }
        .servicecard h3 { font-size: 20px; margin-top: 28px; }
        .servicecard p, .whygrid p { color: #9ba2b1; line-height: 1.7; font-size: 14px; }
        .servicecard a { color: #b79aff; font-size: 13px; }
        .why { background: #10131d; }
        .whygrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; margin-top: 45px; }
        .whygrid b { color: #b79aff; font-size: 28px; }
        .contact { text-align: center; background: radial-gradient(ellipse at center, #282044, #080b12 70%); }
        .contact p { margin: 0 auto 35px; }
        .email { display: block; margin-top: 25px; color: #b79aff; }
        footer { padding: 35px 10%; background: #05070c;
          border-top: 1px solid #292d3b; color: #858b9a; }
        footer p { font-size: 12px; }
        @media(max-width: 700px) {
          .nav { padding: 0 5%; height: 70px; }
          .navlinks { display: none; }
          .hero { padding: 100px 7% 50px; min-height: 560px; }
          h1 { letter-spacing: -2px; }
          .about, .services, .why, .contact { padding: 75px 7%; }
          .servicegrid, .whygrid { grid-template-columns: 1fr; }
          .servicecard { min-height: 190px; }
        }
      `}</style>
    </main>
  );
}
