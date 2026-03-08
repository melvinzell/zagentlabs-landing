import React from 'react';
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Zagent Labs - Lead Generation för Rekryteringsbolag</title>
        <meta name="description" content="AI-driven lead generation för rekryteringsföretag" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
          background: #0a0e27;
          color: #e0e0e0;
          line-height: 1.6;
        }

        a {
          color: #00d4ff;
          text-decoration: none;
        }

        a:hover {
          opacity: 0.8;
        }
      `}</style>

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        header {
          padding: 40px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          position: sticky;
          top: 0;
          background: rgba(10, 14, 39, 0.95);
          backdrop-filter: blur(10px);
          z-index: 1000;
        }

        nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 24px;
          font-weight: 700;
          color: #00d4ff;
          letter-spacing: 1px;
        }

        .nav-links {
          display: flex;
          gap: 40px;
          list-style: none;
        }

        .nav-links a {
          color: #b0b0b0;
          transition: color 0.3s;
        }

        .nav-links a:hover {
          color: #00d4ff;
        }

        /* Hero Section */
        .hero {
          padding: 120px 0;
          text-align: center;
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, rgba(255, 0, 150, 0.05) 100%);
          border-bottom: 1px solid rgba(0, 212, 255, 0.1);
        }

        .hero h1 {
          font-size: 56px;
          margin-bottom: 20px;
          line-height: 1.2;
          background: linear-gradient(135deg, #00d4ff, #ff00ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero p {
          font-size: 18px;
          color: #b0b0b0;
          margin-bottom: 40px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .cta-button {
          display: inline-block;
          padding: 16px 40px;
          background: linear-gradient(135deg, #00d4ff, #0099cc);
          color: #0a0e27;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.3s, box-shadow 0.3s;
          text-decoration: none;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
        }

        /* Features Section */
        .features {
          padding: 100px 0;
        }

        .features h2 {
          font-size: 42px;
          text-align: center;
          margin-bottom: 60px;
          color: #fff;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 40px;
        }

        .feature-card {
          padding: 40px;
          border: 1px solid rgba(0, 212, 255, 0.2);
          border-radius: 8px;
          background: rgba(0, 212, 255, 0.02);
          transition: all 0.3s;
        }

        .feature-card:hover {
          border-color: rgba(0, 212, 255, 0.5);
          background: rgba(0, 212, 255, 0.05);
          transform: translateY(-5px);
        }

        .feature-card h3 {
          font-size: 20px;
          margin-bottom: 15px;
          color: #00d4ff;
        }

        .feature-card p {
          color: #b0b0b0;
          font-size: 15px;
        }

        /* CTA Section */
        .cta-section {
          padding: 80px 0;
          text-align: center;
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, rgba(255, 0, 150, 0.1) 100%);
          border-radius: 8px;
          margin: 60px 0;
        }

        .cta-section h2 {
          font-size: 36px;
          margin-bottom: 20px;
          color: #fff;
        }

        .cta-section p {
          font-size: 18px;
          color: #b0b0b0;
          margin-bottom: 30px;
        }

        /* Footer */
        footer {
          padding: 40px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
          color: #808080;
          margin-top: 60px;
        }

        @media (max-width: 768px) {
          .hero h1 {
            font-size: 36px;
          }

          .nav-links {
            display: none;
          }

          .hero {
            padding: 60px 0;
          }

          .features {
            padding: 60px 0;
          }

          .cta-section {
            padding: 40px 0;
          }
        }
      `}</style>

      <header>
        <div className="container">
          <nav>
            <div className="logo">Zagent Labs</div>
            <ul className="nav-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#contact">Kontakt</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <h1>Fyll din pipeline med leads — automatiskt</h1>
            <p>Zagent Labs hjälper rekryteringsbolag att hitta och kontakta qualificerade kandidater via AI-driven prospecting.</p>
            <a href="#contact" className="cta-button">Starta en gratis demo</a>
          </div>
        </section>

        <section className="features" id="features">
          <div className="container">
            <h2>Så fungerar det</h2>
            <div className="feature-grid">
              <div className="feature-card">
                <h3>🤖 AI Prospecting</h3>
                <p>Vår AI identifierar och kvalificerar leads baserat på dina kriterier — helt automatiskt.</p>
              </div>
              <div className="feature-card">
                <h3>📧 Personaliserad Outreach</h3>
                <p>Skicka personliga e-postmeddelanden i skala utan att det känns massivt.</p>
              </div>
              <div className="feature-card">
                <h3>📊 Real-time Rapporter</h3>
                <p>Se exakt vilka leads som konverterar och optimera din strategi löpande.</p>
              </div>
              <div className="feature-card">
                <h3>⚡ Snabb Integration</h3>
                <p>Anslut din CRM och börja få leads inom dagar, inte veckor.</p>
              </div>
              <div className="feature-card">
                <h3>💰 ROI-fokuserad</h3>
                <p>Betala bara för resultat — ingen setup-kostnad, ingen låst kontrakt.</p>
              </div>
              <div className="feature-card">
                <h3>🔒 Dina data är säkra</h3>
                <p>Vi följer GDPR och lagrar aldrig dina leads utan ditt godkännande.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <h2>Redo att fylla din pipeline?</h2>
            <p>Låt oss visa dig hur Zagent Labs kan spara dig timmar varje vecka.</p>
            <a href="mailto:contact@zagentlabs.com" className="cta-button">Boka en demo</a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>&copy; 2026 Zagent Labs. Alla rättigheter förbehållna.</p>
        </div>
      </footer>
    </>
  );
}
