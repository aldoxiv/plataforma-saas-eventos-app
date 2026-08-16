import React from 'react';
import { GuestRSVP, EventData } from '../../types';
import { X, CheckCircle2, QrCode, Calendar, Clock, MapPin, Sparkles, Download, Heart } from 'lucide-react';

interface RsvpSuccessModalProps {
  rsvp: GuestRSVP;
  eventData: EventData;
  onClose: () => void;
}

export const RsvpSuccessModal: React.FC<RsvpSuccessModalProps> = ({
  rsvp,
  eventData,
  onClose
}) => {
  const isConfirmed = rsvp.status === 'confirmado';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FDFBF7] rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-[#E7D8BE] relative max-h-[92vh] flex flex-col">
        
        {/* Top gold bar */}
        <div className="bg-[#2C2A29] px-6 py-4 text-[#FAF7F2] flex items-center justify-between border-b border-[#D6BE96]/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D6BE96]" />
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#E7D8BE]">
              {isConfirmed ? 'Passe VIP Confirmado' : 'Resposta Registrada'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#3D3A38] hover:bg-[#4E4A47] text-[#FAF7F2] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Card Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {isConfirmed ? (
            <>
              {/* Success Badge */}
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 rounded-full bg-[#EAE2D4] text-[#8C6D37] mx-auto flex items-center justify-center shadow-inner">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif-luxury font-medium text-[#1A1A1A]">
                  Presença Confirmada!
                </h3>
                <p className="text-xs text-[#6B655D]">
                  Estamos muito honrados em compartilhar esse dia inesquecível com você.
                </p>
              </div>

              {/* Digital Pass Ticket */}
              <div className="bg-[#F6EFE3] rounded-2xl p-4 border border-[#DECFB3] relative shadow-sm">
                <div className="flex justify-between items-start pb-3 border-b border-[#D8C7A8] border-dashed">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-[#8C7A65] font-semibold">
                      Convite Exclusivo
                    </span>
                    <h4 className="text-base font-serif-luxury font-bold text-[#1A1A1A]">
                      {rsvp.primaryName}
                    </h4>
                    {rsvp.companionNames.length > 0 && (
                      <p className="text-[11px] text-[#6B655D] mt-0.5">
                        + {rsvp.companionNames.join(', ')}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] uppercase tracking-wider text-[#8C7A65] block">
                      Código VIP
                    </span>
                    <span className="font-mono text-xs font-bold text-[#2C2A29] bg-[#E8D8BE] px-2 py-0.5 rounded">
                      {rsvp.code}
                    </span>
                  </div>
                </div>

                {/* Event info details */}
                <div className="grid grid-cols-2 gap-3 py-3 text-xs border-b border-[#D8C7A8] border-dashed">
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#8C7A65] flex items-center gap-1 font-medium">
                      <Calendar className="w-3 h-3 text-[#B89151]" /> Data
                    </span>
                    <p className="font-medium text-[#2C2A29]">24 de Outubro, 2026</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#8C7A65] flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3 text-[#B89151]" /> Horário
                    </span>
                    <p className="font-medium text-[#2C2A29]">{eventData.time} (Pontual)</p>
                  </div>
                  <div className="col-span-2 space-y-1">
                    <span className="text-[10px] text-[#8C7A65] flex items-center gap-1 font-medium">
                      <MapPin className="w-3 h-3 text-[#B89151]" /> Local
                    </span>
                    <p className="font-medium text-[#2C2A29] text-[11px]">
                      {eventData.locationName}
                    </p>
                  </div>
                </div>

                {/* QR Code section */}
                <div className="pt-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-white rounded-lg p-1 border border-[#D6BE96] flex items-center justify-center shadow-xs">
                      <QrCode className="w-12 h-12 text-[#2C2A29]" />
                    </div>
                    <div className="text-[10px] text-[#6B655D]">
                      <p className="font-medium text-[#2C2A29]">Apresente na Recepção</p>
                      <p>Check-in ágil pela equipe Mega Eventos</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-[#8C7A65] font-semibold bg-[#E8DCC8] px-2 py-1 rounded-full">
                    {rsvp.adultsCount + rsvp.childrenCount} Pessoa(s)
                  </span>
                </div>
              </div>

              {/* Dietary summary note */}
              {rsvp.dietaryRestrictions && (
                <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#E5DCCB] text-[11px] text-[#544E47]">
                  <strong className="text-[#2C2A29]">Observação Alimentar Registrada:</strong> {rsvp.dietaryRestrictions}
                </div>
              )}
            </>
          ) : (
            /* Declined Screen */
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#EBE4D6] text-[#7A7369] mx-auto flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif-luxury font-medium text-[#1A1A1A]">
                Sentiremos sua falta!
              </h3>
              <p className="text-xs text-[#6B655D] max-w-sm mx-auto leading-relaxed">
                Agradecemos por nos avisar com antecedência. Seu carinho e votos de felicidade significam muito para nós!
              </p>
            </div>
          )}

          {/* Action button */}
          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl bg-[#2C2A29] text-[#FAF7F2] text-xs font-semibold hover:bg-[#3D3A38] transition-all"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
};
