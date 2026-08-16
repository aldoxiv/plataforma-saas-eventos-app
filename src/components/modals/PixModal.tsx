import React, { useState } from 'react';
import { GiftQuota } from '../../types';
import { X, Copy, Check, QrCode, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PixModalProps {
  quota: GiftQuota;
  onClose: () => void;
  onConfirmDonation: (quotaId: string, amount: number, donorName: string, donorMsg: string) => void;
}

export const PixModal: React.FC<PixModalProps> = ({ quota, onClose, onConfirmDonation }) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(quota.suggestedValues[1] || quota.suggestedValues[0] || 250);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [donorName, setDonorName] = useState('');
  const [donorMessage, setDonorMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const pixKey = 'pix.casamento.isabella.gabriel@megaeventos.com.br';
  const effectiveAmount = isCustom ? Number(customAmount) || 0 : selectedAmount;

  const handleCopyPix = () => {
    navigator.clipboard?.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (effectiveAmount <= 0) return;

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#E8D8BE', '#B89151', '#2C2A29']
      });
    } catch {
      // safe fallback
    }

    onConfirmDonation(
      quota.id,
      effectiveAmount,
      donorName.trim() || 'Convidado Anônimo',
      donorMessage.trim()
    );
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FDFBF7] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E7D8BE] relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="relative bg-[#F4EFE6] px-6 py-5 border-b border-[#E8DFD1] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C7A65]">
              Cota de Presente
            </span>
            <h3 className="text-lg font-serif-luxury font-medium text-[#1A1A1A] line-clamp-1">
              {quota.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#EAE2D4] hover:bg-[#DDD3C2] text-[#4A4641] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {!isSubmitted ? (
            <form onSubmit={handleConfirm} className="space-y-5">
              {/* Quota preview card */}
              <div className="flex gap-4 items-center bg-[#F9F6F0] p-3.5 rounded-2xl border border-[#EBE4D5]">
                <img
                  src={quota.imageUrl}
                  alt={quota.title}
                  className="w-16 h-16 rounded-xl object-cover border border-[#D8CCA8]"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#6B655D] line-clamp-2 leading-relaxed">
                    {quota.description}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#8C6D37]">
                      Meta: R$ {quota.targetAmount.toLocaleString('pt-BR')}
                    </span>
                    <span className="text-[10px] text-[#8C847A]">
                      • Arrecadado: R$ {quota.currentAmount.toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Value Selector */}
              <div>
                <label className="block text-xs font-medium text-[#4A4641] mb-2">
                  Escolha o valor da sua contribuição:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {quota.suggestedValues.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(val);
                        setIsCustom(false);
                      }}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                        !isCustom && selectedAmount === val
                          ? 'bg-[#2C2A29] text-[#FAF7F2] border-[#2C2A29] shadow-sm'
                          : 'bg-[#FAF7F2] text-[#4A4641] border-[#E2D8C6] hover:bg-[#F2ECE0]'
                      }`}
                    >
                      R$ {val}
                    </button>
                  ))}
                </div>

                {/* Custom Amount toggle */}
                <div className="mt-2.5">
                  <button
                    type="button"
                    onClick={() => setIsCustom(!isCustom)}
                    className="text-xs text-[#8C6D37] hover:underline font-medium"
                  >
                    {isCustom ? '← Escolher valores sugeridos' : 'Outro valor personalizado?'}
                  </button>
                  {isCustom && (
                    <div className="mt-2 relative">
                      <span className="absolute left-3 top-2.5 text-xs text-[#8C847A] font-semibold">
                        R$
                      </span>
                      <input
                        type="number"
                        min="10"
                        step="10"
                        placeholder="Digite o valor desejado"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                        autoFocus
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* PIX Key Box */}
              <div className="bg-[#F3ECDF] p-4 rounded-2xl border border-[#E2D4BD] space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#5A4522] flex items-center gap-1.5">
                    <QrCode className="w-4 h-4 text-[#8C6D37]" />
                    Chave PIX Oficial (E-mail dos Noivos)
                  </span>
                  <span className="text-[10px] bg-[#E8D8BE] text-[#4A3B24] px-2 py-0.5 rounded-md font-medium">
                    Instantâneo
                  </span>
                </div>

                <div className="flex items-center gap-2 bg-[#FFFFFF] p-2 rounded-xl border border-[#D6BE96]">
                  <input
                    type="text"
                    readOnly
                    value={pixKey}
                    className="text-xs text-[#2C2A29] flex-1 bg-transparent outline-none truncate font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleCopyPix}
                    className="flex items-center gap-1 bg-[#2C2A29] text-[#FAF7F2] text-xs px-3 py-1.5 rounded-lg hover:bg-[#403D3B] transition-all"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Donor info */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-[#4A4641] mb-1">
                    Seu Nome (como aparecerá para os noivos):
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Padrinho Bruno & Carla"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-[#FFFFFF] border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#4A4641] mb-1">
                    Mensagem carinhosa aos noivos (opcional):
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Deixe uma mensagem especial que acompanhará este presente..."
                    value={donorMessage}
                    onChange={(e) => setDonorMessage(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-[#FFFFFF] border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37] resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={effectiveAmount <= 0}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#2C2A29] to-[#1A1A1A] text-[#FAF7F2] text-xs font-semibold tracking-wide hover:opacity-95 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Heart className="w-4 h-4 text-[#D6BE96]" />
                <span>Confirmar Presente de R$ {effectiveAmount.toLocaleString('pt-BR')}</span>
              </button>
            </form>
          ) : (
            /* Thank you screen */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#EAE2D4] text-[#8C6D37] mx-auto flex items-center justify-center shadow-inner">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-serif-luxury font-semibold text-[#1A1A1A]">
                  Gratidão pelo seu Carinho!
                </h4>
                <p className="text-xs text-[#6B655D] max-w-sm mx-auto leading-relaxed">
                  Sua contribuição de <strong className="text-[#1A1A1A]">R$ {effectiveAmount.toLocaleString('pt-BR')}</strong> para &ldquo;{quota.title}&rdquo; foi registrada com sucesso no mural dos noivos!
                </p>
              </div>

              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E2D8C6] text-left text-xs text-[#544E47] space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Comprovante Registrado com Sucesso</span>
                </div>
                <p className="text-[11px] text-[#7A7369]">
                  Isabella e Gabriel receberão sua mensagem e notificação instantânea.
                </p>
              </div>

              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-xl bg-[#2C2A29] text-[#FAF7F2] text-xs font-semibold hover:bg-[#3D3A38] transition-all"
              >
                Voltar à Lista de Presentes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
