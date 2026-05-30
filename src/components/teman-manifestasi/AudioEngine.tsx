'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface AudioEngineProps {
  isPlaying: boolean;
  volume: number;
  onToggle: () => void;
  onVolumeChange: (vol: number) => void;
}

export default function AudioEngine({ isPlaying, volume, onToggle, onVolumeChange }: AudioEngineProps) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const lfoGainRef = useRef<GainNode | null>(null);

  const startAudio = useCallback(() => {
    if (audioContextRef.current) return;

    const ctx = new AudioContext();
    audioContextRef.current = ctx;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 3);
    masterGain.connect(ctx.destination);
    gainNodeRef.current = masterGain;

    const frequencies = [108, 216, 324, 432, 435];
    const types: OscillatorType[] = ['sawtooth', 'triangle', 'sine', 'sine', 'sine'];
    const volumes = [0.15, 0.25, 0.2, 0.3, 0.1];

    const oscs: OscillatorNode[] = [];

    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = types[i];
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      oscGain.gain.setValueAtTime(volumes[i], ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      oscs.push(osc);
    });

    // LFO modulation on 432Hz and 435Hz
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.2, ctx.currentTime);
    lfoGain.gain.setValueAtTime(3, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(oscs[3].frequency);
    lfoGain.connect(oscs[4].frequency);
    lfo.start();

    lfoRef.current = lfo;
    lfoGainRef.current = lfoGain;
    oscillatorsRef.current = oscs;
  }, [volume]);

  const stopAudio = useCallback(() => {
    if (!audioContextRef.current || !gainNodeRef.current) return;
    const ctx = audioContextRef.current;
    const gain = gainNodeRef.current;

    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);

    setTimeout(() => {
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // already stopped
        }
      });
      if (lfoRef.current) {
        try {
          lfoRef.current.stop();
        } catch {
          // already stopped
        }
      }
      try {
        ctx.close();
      } catch {
        // already closed
      }
      audioContextRef.current = null;
      gainNodeRef.current = null;
      oscillatorsRef.current = [];
      lfoRef.current = null;
      lfoGainRef.current = null;
    }, 2000);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      startAudio();
    } else {
      stopAudio();
    }
  }, [isPlaying, startAudio, stopAudio]);

  // Update volume
  useEffect(() => {
    if (gainNodeRef.current && audioContextRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioContextRef.current.currentTime);
    }
  }, [volume]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        oscillatorsRef.current.forEach((osc) => {
          try {
            osc.stop();
          } catch {
            // ignore
          }
        });
        try {
          audioContextRef.current.close();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-white/5"
        aria-label={isPlaying ? 'Matikan Musik Meditasi 432Hz' : 'Nyalakan Musik Meditasi 432Hz'}
      >
        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-[var(--gold)]" />
        ) : (
          <VolumeX className="w-4 h-4 text-[var(--text-muted)]" />
        )}
        <span className="text-xs font-medium" style={{ color: isPlaying ? 'var(--gold)' : 'var(--text-muted)' }}>
          432Hz
        </span>
        {isPlaying && (
          <span className="flex items-end gap-[2px] h-4 wave-bar-active">
            <span className="w-[3px] bg-[var(--gold)] rounded-full" style={{ height: '4px' }} />
            <span className="w-[3px] bg-[var(--gold)] rounded-full" style={{ height: '4px' }} />
            <span className="w-[3px] bg-[var(--gold)] rounded-full" style={{ height: '4px' }} />
            <span className="w-[3px] bg-[var(--gold)] rounded-full" style={{ height: '4px' }} />
          </span>
        )}
      </button>
      {isPlaying && (
        <Slider
          value={[volume * 100]}
          onValueChange={(v) => onVolumeChange(v[0] / 100)}
          min={0}
          max={100}
          step={5}
          className="w-20"
        />
      )}
    </div>
  );
}
