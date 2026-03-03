import { useState, useEffect } from 'react';
import { OfferModal } from './components/OfferModal';
import { ProductCard } from './components/ProductCard';

function App() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowModal(true);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        <section className="products-section mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <ProductCard
              title="Conteúdo PRIVADO"
              price={14.90}
              oldPrice={97}
              discount="76"
              features={[
                '📹 Vídeos fazendo',
                '💬 Vídeos longos 👀',
                '🔒 Presente surpresa 🎁',
              ]}
              productType="content"
            />

            <ProductCard
              title="Chamada de Vídeo"
              price={49.90}
              oldPrice={197}
              discount="75"
              features={[
                '📞 Chamada exclusiva',
                '⏰ 30 minutos comigo',
                '💝 Momento especial 🔥',
              ]}
              productType="call"
            />
          </div>
        </section>
      </div>

      <OfferModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}

export default App;
