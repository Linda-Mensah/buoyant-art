import {
  Navbar,
  Footer,
  BackToTop,
  Contact,
  Services,
  Gallery,
  About,
} from "./components";
import Hero from "./components/sections/Hero";

function App() {
  return (
    <div className="bg-charcoal text-off-white font-sans antialiased selection:bg-warm-stone selection:text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Contact />
      </main>
      <BackToTop />
      <Footer />
    </div>
  );
}

export default App;
