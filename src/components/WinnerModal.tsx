import React from 'react';
import { PartyPopper, X } from 'lucide-react';
import { Button } from './Button';

const WINNER_SOUND_URL = 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3';

interface WinnerModalProps {
  winner: string;
  onClose: () => void;
}

export function WinnerModal({ winner, onClose }: WinnerModalProps) {
  const [show, setShow] = React.useState(false);

  // Format winner text to handle both single and multiple winners
  const formattedWinner = React.useMemo((): string => {
    if (!winner) return '';
    
    // Sanitize and format the winner text
    const sanitizedWinner = winner.replace(/[<>&"']/g, ''); // Basic XSS prevention
    
    return sanitizedWinner.split('\n').map(line => {
      const [team, ...valueParts] = line.split(':');
      const value = valueParts.join(':').trim();
      if (!value || value.trim() === 'undefined') return null;
      return `${team}: ${value.trim()}`;
    }).filter(Boolean).join('\n');
  }, [winner]);

  // Prevent memory leaks and ensure cleanup
  React.useEffect(() => {
    return () => {
      const container = document.getElementById('confetti-container');
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  React.useEffect(() => {
    if (!formattedWinner) return;
    
    // Reset state
    setShow(true);
    
    // Play sound with error handling
    try {
      const audio = new Audio(WINNER_SOUND_URL);
      audio.volume = 0.5;
      const playPromise = audio.play();
      if (playPromise) {
        playPromise.catch(() => {
          console.log('Sound playback prevented by browser');
        });
      }
    } catch (error) {
      console.log('Error playing sound:', error);
    }
    
    // Create confetti elements
    createConfetti();
  }, [formattedWinner]);

  const createConfetti = () => {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'];
    const confettiCount = 100;
    const container = document.getElementById('confetti-container');
    
    if (!container || !formattedWinner) return;
    
    // Clear existing confetti
    container.innerHTML = '';

    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'absolute w-2 h-2 rounded-full animate-confetti';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.top = '-10px';
      confetti.style.animationDelay = `${Math.random() * 2}s`;
      container.appendChild(confetti);
    }
    
    // Clean up confetti after animation
    setTimeout(() => {
      if (container) {
        container.innerHTML = '';
      }
    }, 4000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div id="confetti-container" className="fixed inset-0 pointer-events-none overflow-hidden" />
      <div 
        className={`bg-white rounded-lg shadow-xl max-w-md w-full transform transition-all duration-300 ${
          show ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
      >
        <div className="p-6 text-center">
          <div className="relative">
            <PartyPopper className="h-16 w-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
            <div className="absolute -top-2 -right-2">
              <div className="w-4 h-4 bg-yellow-500 rounded-full animate-ping" />
              <div className="w-4 h-4 bg-yellow-500 rounded-full absolute inset-0" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            🎉 We Have a Winner! 🎉
          </h2>
          <div className="text-xl text-blue-600 font-bold mb-6 whitespace-pre-line space-y-2">
            {formattedWinner ? formattedWinner.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            )) : 'Spinning...'}
          </div>
          <Button onClick={onClose} size="lg" className="w-full">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}