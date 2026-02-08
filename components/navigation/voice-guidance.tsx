// components/navigation/voice-guidance.tsx
'use client';

import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface VoiceGuidanceProps {
  isActive: boolean;
  instructions: string[];
  currentSegment: number;
  onInstructionChange?: (segmentIndex: number) => void;
}

export function VoiceGuidance({
  isActive,
  instructions,
  currentSegment,
  onInstructionChange,
}: VoiceGuidanceProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [lastSegment, setLastSegment] = useState(-1);

  useEffect(() => {
    if (isActive && !isMuted && currentSegment !== lastSegment) {
      const instruction = instructions[currentSegment];
      if (instruction && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(instruction);
        utterance.lang = 'fr-FR';
        utterance.rate = 1.0;
        utterance.volume = 1.0;
        
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        // Speak the instruction
        window.speechSynthesis.speak(utterance);
        
        // Update last spoken segment
        setLastSegment(currentSegment);
        onInstructionChange?.(currentSegment);
      }
    }
  }, [isActive, isMuted, currentSegment, instructions, lastSegment, onInstructionChange]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!isActive) return null;

  return (
    <div className="absolute bottom-4 left-4">
      <button
        onClick={() => setIsMuted(!isMuted)}
        className={`p-3 rounded-full backdrop-blur-sm ${
          isMuted ? 'bg-gray-800/80 text-gray-300' : 'bg-blue-600/80 text-white'
        } shadow-lg hover:scale-105 transition-all`}
        aria-label={isMuted ? 'Activer la voix' : 'Désactiver la voix'}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5" />
        ) : (
          <Volume2 className="w-5 h-5" />
        )}
      </button>
      
      {!isMuted && instructions[currentSegment] && (
        <div className="mt-2 bg-black/70 backdrop-blur-sm text-white text-sm rounded-lg px-3 py-2 max-w-xs shadow-lg animate-pulse">
          {instructions[currentSegment]}
        </div>
      )}
    </div>
  );
}