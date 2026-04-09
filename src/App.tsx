
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Philosophy from './components/Philosophy';
import Leadership from './components/Leadership';
import Insights from './components/Insights';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen flex flex-col font-inter">
        <Helmet>
          <title>VaultFinance - Institutional Wealth Management & Advisory</title>
          <meta name="description" content="Premier institutional financial services, wealth management, and corporate advisory. Secure your legacy with VaultFinance." />
        </Helmet>
        <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <About />
        <Philosophy />
        <Leadership />
        <Insights />
        <CTA />
      </main>
      <Footer />
    </div>
    </HelmetProvider>
  );
}

export default App;
