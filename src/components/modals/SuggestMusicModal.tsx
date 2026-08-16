import React, { useState } from 'react';
import { MusicTrack } from '../../types';
import { Music, X, Disc, Sparkles, CheckCircle2, User, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface SuggestMusicModalProps {
  onClose: () => void;
  onSuggestMusic: (track: Omit<MusicTrack, 'id' | 'coverUrl' | 'duration'>) => void;
}

export const SuggestMusicModal: React.FC<SuggestMusicModalProps> = ({
  onClose,
  onSuggestMusic
}) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [moment, setMoment] = useState<MusicTrack['moment']>('Pista de Dança');
  const [suggestedBy, setSuggestedBy] = useState('');
  const [genre, setGenre] = useState('Pop / Dance');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !artist.trim() || !suggestedBy.trim()) return;

    onSuggestMusic({
      title: title.trim(),
      artist: artist.trim(),
      album: 'Sugestão dos Convidados (Spotify Live)',
      suggestedBy: suggestedBy.trim(),
      moment,
      genre
    });

    setIsSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-[#121212] text-white w-full max-w-md rounded-3xl p-6 sm:p-7 border border-[#282828] shadow-2xl relative overflow-hidden"
      >
        {/* Spotify inspired top badge & glow */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#1DB954]/20 rounded-full blur-2xl pointer-events-none" />
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#242424] hover:bg-[#333333] text-gray-400 hover:text-white transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {isSuccess ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#1DB954]/20 text-[#1DB954] flex items-center justify-center mx-auto border border-[#1DB954]/40">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-serif-luxury text-white">
                Música Enviada para o DJ!
              </h3>
              <p className="text-xs text-gray-300">
                Sua sugestão <strong>&ldquo;{title}&rdquo;</strong> foi adicionada à playlist oficial de Mariana & Ricardo.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 border-b border-[#282828] pb-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#1DB954] text-black flex items-center justify-center font-bold shadow-lg shadow-[#1DB954]/20">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                  Sugerir Música para a Pista
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                </h3>
                <p className="text-[11px] text-gray-400">
                  Playlist Oficial Spotify • Mariana & Ricardo
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Nome da Música: *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Danza Kuduro / Dancing Queen / Evidências"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-[#242424] border border-[#3E3E3E] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#1DB954] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Cantor(a) ou Banda: *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Don Omar / ABBA / Chitãozinho & Xororó"
                  value={artist}
                  onChange={(e) => setArtist(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-[#242424] border border-[#3E3E3E] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#1DB954] transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">
                    Momento Sugerido:
                  </label>
                  <select
                    value={moment}
                    onChange={(e) => setMoment(e.target.value as MusicTrack['moment'])}
                    className="w-full px-3 py-2 text-xs bg-[#242424] border border-[#3E3E3E] rounded-xl text-white focus:outline-none focus:border-[#1DB954]"
                  >
                    <option value="Pista de Dança">Pista de Dança (Ferver a pista!)</option>
                    <option value="Abertura da Pista">Abertura da Pista</option>
                    <option value="Jantar Romântico">Jantar & Degustação</option>
                    <option value="Entrada dos Noivos">Entrada Triunfal</option>
                    <option value="Valsa dos Noivos">Momento Romântico / Valsa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">
                    Estilo / Gênero:
                  </label>
                  <select
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#242424] border border-[#3E3E3E] rounded-xl text-white focus:outline-none focus:border-[#1DB954]"
                  >
                    <option value="Pop / Dance">Pop / Dance</option>
                    <option value="Funk / Eletrônico">Funk / Eletrônico</option>
                    <option value="Sertanejo / Piseiro">Sertanejo / Piseiro</option>
                    <option value="Rock / Flashback 80s/90s">Rock / Flashback 80s/90s</option>
                    <option value="Axé / Brasilidades">Axé / Brasilidades</option>
                    <option value="Jazz / Bossa / Acústico">Jazz / Bossa / Acústico</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Quem está sugerindo? (Seu Nome): *
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 absolute left-3 top-3 text-gray-500" />
                  <input
                    type="text"
                    required
                    placeholder="Ex: Tio Roberto / Madrinha Camila"
                    value={suggestedBy}
                    onChange={(e) => setSuggestedBy(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 text-xs bg-[#242424] border border-[#3E3E3E] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#1DB954] transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#1DB954]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Adicionar à Playlist do Casamento</span>
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
