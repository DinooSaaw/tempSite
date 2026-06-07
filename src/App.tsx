import { FeaturedWatches } from './components/FeaturedWatches';
import { FeatureStrip } from './components/FeatureStrip';
import { FooterBand } from './components/FooterBand';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PromoGrid } from './components/PromoGrid';

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <Header />
      <main>
        <Hero />
        <PromoGrid />
        <FeatureStrip />
        <FeaturedWatches />
        <FooterBand />
      </main>
    </div>
  );
}
