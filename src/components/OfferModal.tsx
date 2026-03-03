import { useState, useEffect } from 'react';
import { X, Clock, Rocket } from 'lucide-react';
import { pushinpayService } from '../services/pushinpayService';

interface OfferModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OfferModal = ({ isOpen, onClose }: OfferModalProps) => {
  const [showPayment, setShowPayment] = useState(false);
  const [pixCode, setPixCode] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowPayment(false);
      setPixCode('');
      setTransactionId('');
    }
  }, [isOpen]);

  const handleGeneratePix = async () => {
    setIsGenerating(true);

    const result = await pushinpayService.createPixPayment({
      amount: 14.90,
      productName: 'Conteúdo PRIVADO',
    });

    setIsGenerating(false);

    if (result.success && result.pixCode && result.transactionId) {
      setPixCode(result.pixCode);
      setTransactionId(result.transactionId);
      setShowPayment(true);
    } else {
      alert('Erro ao gerar PIX. Tente novamente.');
    }
  };

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(pixCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      alert('Erro ao copiar código PIX');
    }
  };

  const handleVerifyPayment = async () => {
    setIsVerifying(true);

    const result = await pushinpayService.checkPaymentStatus(transactionId);

    setIsVerifying(false);

    if (result.success && result.status === 'paid') {
      if (result.redirectUrl) {
        window.location.href = result.redirectUrl;
      } else {
        alert('Pagamento confirmado! Você receberá o acesso em breve.');
        onClose();
      }
    } else if (result.status === 'expired') {
      alert('Pagamento expirado. Gere um novo código PIX.');
    } else {
      alert('Pagamento ainda não identificado. Aguarde alguns segundos e tente novamente.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-2xl shadow-2xl overflow-hidden border border-zinc-800">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-zinc-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        {!showPayment ? (
          <div className="p-6">
            <div className="relative mb-6 rounded-xl overflow-hidden bg-zinc-800">
              <div className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">
                PRÉVIA
              </div>
              <video
                className="w-full aspect-video object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
              </video>
            </div>

            <h2 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
              Conteúdo PRIVADO
            </h2>

            <div className="bg-red-950/50 border border-red-900 rounded-lg px-4 py-3 mb-6 flex items-center gap-2">
              <Clock size={20} className="text-red-400" />
              <span className="text-red-400 font-semibold">Apenas R$ 14,90 HOJE</span>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-white">
                <span className="text-xl">📹</span>
                <span>Vídeos fazendo</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <span className="text-xl">💬</span>
                <span>Vídeos longos 👀</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <span className="text-xl">🔒</span>
                <span>Presente surpresa 🎁</span>
              </div>
            </div>

            <div className="bg-zinc-800/50 rounded-xl p-5 mb-6">
              <div className="flex items-end justify-between mb-2">
                <span className="text-zinc-500 text-sm line-through">R$ 97</span>
                <span className="text-4xl font-bold text-orange-500">R$ 14,90</span>
              </div>
              <div className="text-green-400 text-sm font-semibold text-right">
                76% OFF • Acesso Vitalício
              </div>
            </div>

            <button
              onClick={handleGeneratePix}
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 rounded-xl mb-3 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Rocket size={20} />
              {isGenerating ? 'GERANDO...' : 'GERAR PIX'}
            </button>

            <button
              onClick={onClose}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold py-3 rounded-xl transition-colors"
            >
              VER DEPOIS
            </button>

            <p className="text-center text-zinc-500 text-sm mt-4">
              Pagamento via PIX • Liberação Imediata
            </p>
          </div>
        ) : (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-center mb-6 text-orange-400">
              Pagamento via PIX
            </h2>

            <div className="bg-zinc-800 rounded-xl p-4 mb-6 text-center">
              <span className="text-lg font-semibold text-white">
                💰 Valor: R$ 14,90
              </span>
            </div>

            <div className="bg-zinc-900/50 rounded-xl p-5 mb-6 border border-zinc-800">
              <h3 className="font-bold text-white mb-3">Como pagar:</h3>
              <ol className="space-y-2 text-sm text-zinc-300">
                <li><span className="font-bold text-orange-400">1.</span> Copie o código PIX abaixo</li>
                <li><span className="font-bold text-orange-400">2.</span> Abra o app do seu banco</li>
                <li><span className="font-bold text-orange-400">3.</span> Escolha PIX Copia e Cola</li>
                <li><span className="font-bold text-orange-400">4.</span> Cole o código e confirme</li>
                <li><span className="font-bold text-orange-400">5.</span> Clique em "Verificar Pagamento"</li>
              </ol>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-zinc-400 mb-2">
                Código PIX:
              </label>
              <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 text-xs text-zinc-300 break-all font-mono">
                {pixCode}
              </div>
            </div>

            <button
              onClick={handleCopyPix}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl mb-3 flex items-center justify-center gap-2 transition-colors"
            >
              📋 {copied ? 'COPIADO!' : 'Copiar Código PIX'}
            </button>

            <button
              onClick={handleVerifyPayment}
              disabled={isVerifying}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ✔️ {isVerifying ? 'VERIFICANDO...' : 'Verificar Pagamento'}
            </button>

            <p className="text-center text-zinc-500 text-sm mt-4">
              Após pagar, clique em "Verificar Pagamento"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
