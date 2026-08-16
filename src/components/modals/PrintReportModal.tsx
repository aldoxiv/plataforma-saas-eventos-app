import React from 'react';
import { EventData, GuestRSVP, SupplierItem } from '../../types';
import { X, Printer, FileText, CheckCircle, AlertTriangle, Users, Building2 } from 'lucide-react';

interface PrintReportModalProps {
  eventData: EventData;
  guests: GuestRSVP[];
  suppliers: SupplierItem[];
  onClose: () => void;
}

export const PrintReportModal: React.FC<PrintReportModalProps> = ({
  eventData,
  guests,
  suppliers,
  onClose
}) => {
  const confirmedGuests = guests.filter(g => g.status === 'confirmado');
  const totalPeopleConfirmed = confirmedGuests.reduce((acc, g) => acc + g.adultsCount + g.childrenCount, 0);
  const dietaryAlerts = confirmedGuests.filter(g => g.dietaryRestrictions.trim().length > 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FDFBF7] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E7D8BE] relative max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-[#2C2A29] px-6 py-4 text-[#FAF7F2] flex items-center justify-between border-b border-[#D6BE96]/30">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#D6BE96]" />
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-[#FAF7F2]">
                Relatório Operacional de Cerimonial
              </h3>
              <p className="text-[10px] text-[#D6BE96]">
                Mega Eventos • {eventData.coupleName} • 24/10/2026
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-[#B89151] hover:bg-[#A37B3D] text-[#FAF7F2] text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir / Salvar PDF</span>
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-[#3D3A38] hover:bg-[#4E4A47] text-[#FAF7F2] flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Area */}
        <div className="p-6 overflow-y-auto space-y-6 text-[#2C2A29] bg-[#FFFFFF]">
          
          {/* Document Heading */}
          <div className="border-b border-[#E8DFD1] pb-4 flex justify-between items-start">
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#8C7A65]">
                Dossiê Oficial do Evento
              </span>
              <h2 className="text-2xl font-serif-luxury font-bold text-[#1A1A1A] mt-0.5">
                {eventData.coupleName}
              </h2>
              <p className="text-xs text-[#6B655D] mt-0.5">
                {eventData.locationName} • {eventData.locationAddress}
              </p>
            </div>
            <div className="text-right text-xs">
              <span className="inline-block px-2.5 py-1 rounded bg-[#F3ECDF] text-[#7E5A33] font-semibold text-[11px]">
                Status: Pronto para Execução
              </span>
              <p className="text-[10px] text-[#8C847A] mt-1">
                Data do Evento: 24/10/2026 • 16:30
              </p>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-[#F9F6F0] rounded-xl border border-[#EBE4D5]">
              <span className="text-[10px] uppercase font-semibold text-[#8C7A65] block">Total de Presentes</span>
              <span className="text-xl font-bold text-[#1A1A1A]">{totalPeopleConfirmed}</span>
              <span className="text-[10px] text-[#6B655D] block">de {eventData.totalInvited} convidados</span>
            </div>

            <div className="p-3 bg-[#F9F6F0] rounded-xl border border-[#EBE4D5]">
              <span className="text-[10px] uppercase font-semibold text-[#8C7A65] block">Restrições Alimentares</span>
              <span className="text-xl font-bold text-[#B89151]">{dietaryAlerts.length}</span>
              <span className="text-[10px] text-[#6B655D] block">notificadas ao Chef</span>
            </div>

            <div className="p-3 bg-[#F9F6F0] rounded-xl border border-[#EBE4D5]">
              <span className="text-[10px] uppercase font-semibold text-[#8C7A65] block">Fornecedores Ativos</span>
              <span className="text-xl font-bold text-[#1A1A1A]">{suppliers.length}</span>
              <span className="text-[10px] text-emerald-700 block">100% Contratados</span>
            </div>
          </div>

          {/* Section 1: Dietary & Special Requirements (Critical for Buffet) */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A] flex items-center gap-1.5 pb-2 border-b border-[#E8DFD1]">
              <AlertTriangle className="w-3.5 h-3.5 text-[#B89151]" />
              1. Mapa de Restrições Alimentares & Atenção Especial (Buffet)
            </h4>
            <div className="mt-2.5 overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-[#F4EFE6] text-[#524E48]">
                    <th className="p-2 rounded-l-lg font-semibold">Convidado</th>
                    <th className="p-2 font-semibold">Mesa</th>
                    <th className="p-2 font-semibold">Restrição / Alergia</th>
                    <th className="p-2 rounded-r-lg font-semibold">Contato</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBE4D5]">
                  {dietaryAlerts.map((guest) => (
                    <tr key={guest.id} className="hover:bg-[#FAF7F2]">
                      <td className="p-2 font-medium text-[#1A1A1A]">
                        {guest.primaryName}
                      </td>
                      <td className="p-2 text-[#6B655D]">{guest.tableAssigned || 'Pendente'}</td>
                      <td className="p-2 font-semibold text-[#A86414]">
                        {guest.dietaryRestrictions}
                      </td>
                      <td className="p-2 text-[#8C847A]">{guest.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 2: Suppliers Run Sheet */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A] flex items-center gap-1.5 pb-2 border-b border-[#E8DFD1]">
              <Building2 className="w-3.5 h-3.5 text-[#B89151]" />
              2. Cronograma de Chegada & Montagem de Fornecedores
            </h4>
            <div className="mt-2.5 space-y-2">
              {suppliers.map((sup) => (
                <div key={sup.id} className="flex items-center justify-between p-2.5 rounded-lg bg-[#FAF7F2] border border-[#EBE4D5] text-xs">
                  <div>
                    <span className="font-semibold text-[#1A1A1A]">{sup.name}</span>
                    <span className="text-[#8C7A65] ml-2 font-normal">({sup.category})</span>
                    <p className="text-[11px] text-[#6B655D] mt-0.5">
                      Responsável: {sup.contactPerson} • {sup.phone}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-medium text-[#2C2A29] bg-[#E8D8BE] px-2 py-0.5 rounded text-[11px]">
                      {sup.arrivalSchedule}
                    </span>
                    <p className="text-[10px] text-[#8C847A] mt-0.5">{sup.notes}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Signatures */}
          <div className="pt-6 border-t border-[#E8DFD1] grid grid-cols-2 gap-8 text-center text-xs text-[#6B655D]">
            <div className="space-y-6">
              <div className="border-b border-[#B8B0A2] w-48 mx-auto" />
              <p>Cerimonialista Chefe<br /><strong>Helena Vasconcellos • Mega Eventos</strong></p>
            </div>
            <div className="space-y-6">
              <div className="border-b border-[#B8B0A2] w-48 mx-auto" />
              <p>Responsável pelo Local<br /><strong>Villa Splendore Petrópolis</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
