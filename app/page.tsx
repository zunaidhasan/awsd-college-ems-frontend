import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Messages from '@/components/Messages';
import Notices from '@/components/Notices';
import Highlights from '@/components/Highlights';
import Gallery from '@/components/Gallery';
import IctCorner from '@/components/IctCorner';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Messages />
        <Notices />
        <Highlights />
        <Gallery />
        <IctCorner />
      </main>
      <Footer />
    </>
  );
}
