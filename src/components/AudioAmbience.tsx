import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles, Music } from 'lucide-react';

export const AudioAmbience: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const startChords = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Elegant harp-like / bell harmonic progression in D Major (D4, F#4, A4, C#5, E5, F#5)
      const notes = [293.66, 369.99, 440.0, 554.37, 659.25, 739.99, 880.0];
      
      const playNote = (freq: number, duration = 3.5, gainLevel = 0.04) => {
        if (!audioCtxRef.current) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        
        // Gentle attack, warm sustain and delicate decay
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(gainLevel, ctx.currentTime + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + duration);
      };

      // Play soft arpeggios
      let step = 0;
      const arpeggio = [0, 2, 4, 3, 5, 4, 2, 1];
      
      const interval = window.setInterval(() => {
        const noteIndex = arpeggio[step % arpeggio.length];
        const freq = notes[noteIndex];
        playNote(freq, 2.8, 0.035);
        
        // Add subtle harmonic octave above on selected beats
        if (step % 4 === 0) {
          playNote(freq * 2, 3.2, 0.015);
        }
        
        step++;
      }, 1400);

      timerRef.current = interval;
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const stopChords = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
    }
    setIsPlaying(false);
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopChords();
    } else {
      startChords();
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      id="btn-toggle-ambience"
      onClick={toggleSound}
      title={isPlaying ? 'Pausar trilha sonora suave' : 'Ouvir trilha sonora ambiente (Harpa & Piano)'}
      className={`relative inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border ${
        isPlaying
          ? 'bg-[#F2E8D5] text-[#7A5B2B] border-[#D4BA87] shadow-sm'
          : 'bg-[#F9F6F0] text-[#757069] border-[#E8DFD1] hover:bg-[#F2ECE0] hover:text-[#2C2A29]'
      }`}
    >
      {isPlaying ? (
        <>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B89151] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B89151]"></span>
          </span>
          <Music className="w-3.5 h-3.5 text-[#B89151] animate-pulse" />
          <span className="hidden sm:inline">Trilha Romântica</span>
          <Volume2 className="w-3.5 h-3.5 text-[#B89151]" />
        </>
      ) : (
        <>
          <Sparkles className="w-3.5 h-3.5 text-[#A39B8F]" />
          <span className="hidden sm:inline">Trilha Ambiente</span>
          <VolumeX className="w-3.5 h-3.5 text-[#A39B8F]" />
        </>
      )}
    </button>
  );
};
