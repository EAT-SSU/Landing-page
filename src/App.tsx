import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Features from './components/Features';
import Stats from './components/Stats';
import Updates from './components/Updates';
import Reviews from './components/Reviews';
import Faq from './components/Faq';
import Recruit from './components/Recruit';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Partners />
        <Features />
        <Stats />
        <Updates />
        <Reviews />
        <Faq />
        <Recruit />
      </main>
      <Footer />
    </>
  );
}
