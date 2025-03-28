import React, { useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../lib/store';

const SPINNING_SOUND_URL = 'https://assets.mixkit.co/sfx/preview/mixkit-slot-machine-spin-1995.mp3';
const WINNING_SOUND_URL = 'https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3';

// Function to play winning sound
const playWinSound = () => {
  const winSound = new Audio(WINNING_SOUND_URL);
  winSound.volume = 0.5;
  winSound.play().catch(() => {
    // Ignore audio play errors
  });
};

interface WheelCanvasProps {
  wheelId?: string;
  labels: string[];
  colors: string[];
  spinning: boolean;
  customSettings?: {
    spinDuration?: number;
    textSize?: number;
    fontFamily?: string;
    segmentWeights?: number[];
    animationStyle?: 'smooth' | 'bouncy' | 'elastic';
  };
  onSpinComplete: (selectedLabel: string, duration: number) => void;
}

export function WheelCanvas({ 
  wheelId, 
  labels, 
  colors, 
  spinning, 
  customSettings = {},
  onSpinComplete 
}: WheelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);
  const spinningRef = useRef(false);
  const speedRef = useRef(customSettings.spinDuration ? 0.5 / customSettings.spinDuration : 0.3);
  const spinningSound = useRef<HTMLAudioElement | null>(null);
  const animationFrameRef = useRef<number>();
  const spinStartTime = useRef<number>();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;

    // Draw pointer
    const drawPointer = () => {
      ctx.save();
      ctx.translate(centerX, 20);
      ctx.beginPath();
      ctx.moveTo(-15, 0);
      ctx.lineTo(15, 0);
      ctx.lineTo(0, 30);
      ctx.closePath();
      ctx.fillStyle = '#ef4444';
      ctx.fill();
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    };

    const drawWheel = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const sliceAngle = (2 * Math.PI) / labels.length;

      // Draw outer circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 3;
      ctx.stroke();

      labels.forEach((label, i) => {
        const startAngle = i * sliceAngle + rotationRef.current;
        const endAngle = startAngle + sliceAngle;

        // Draw slice
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.stroke();
        ctx.lineWidth = 1;

        // Draw text
        ctx.save();
        ctx.translate(centerX, centerY);
        
        const textRadius = radius - 30;
        const textAngle = startAngle + sliceAngle / 2;
        
        // Calculate text position
        const textX = Math.cos(textAngle) * textRadius;
        const textY = Math.sin(textAngle) * textRadius;
        
        // Move to text position
        ctx.translate(textX, textY);
        
        // Calculate rotation to keep text upright
        let rotation = textAngle + Math.PI / 2;
        if (rotation > Math.PI / 2 && rotation < 3 * Math.PI / 2) {
          rotation += Math.PI;
        }
        ctx.rotate(rotation);
        
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${customSettings.textSize || 18}px ${customSettings.fontFamily || 'Arial'}`;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 3;
        ctx.fillText(label, 0, 0);
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 0.5;
        ctx.strokeText(label, 0, 0);
        ctx.restore();
      });

      drawPointer();
    };

    const animate = () => {
      if (!spinningRef.current) return;

      let deceleration = 0.995;
      
      // Apply animation style
      switch(customSettings.animationStyle) {
        case 'bouncy':
          deceleration = 0.97;
          break;
        case 'elastic':
          deceleration = 0.985;
          break;
        default:
          deceleration = 0.995;
      }

      const minSpeed = 0.001;
      
      // Apply segment weights if provided
      if (customSettings.segmentWeights) {
        const totalWeight = customSettings.segmentWeights.reduce((a, b) => a + b, 0);
        const normalizedWeights = customSettings.segmentWeights.map(w => w / totalWeight);
        speedRef.current = Math.random() * 0.3 + 0.4 * (1 + normalizedWeights[0]);
      } else {
        speedRef.current = Math.random() * 0.3 + 0.4;
      }
      
      spinStartTime.current = Date.now();

      const spin = () => {
        rotationRef.current += speedRef.current;
        speedRef.current *= deceleration;
        const elapsedTime = Date.now() - spinStartTime.current!;

        // Force stop after 5 seconds
        if (speedRef.current > minSpeed && elapsedTime < 5000) {
          drawWheel();
          animationFrameRef.current = requestAnimationFrame(spin);
        } else {
          // Stop spinning
          spinningRef.current = false;
          stopSpinningSound();
          
          // Play winning sound
          playWinSound();
          
          // Play winning sound when wheel stops
          playWinSound();
          
          // Record spin result if we have a wheel ID
          if (wheelId && user) {
            const spinDuration = Date.now() - (spinStartTime.current || 0);
            supabase.from('wheel_spins').insert({
              wheel_id: wheelId,
              user_id: user.id,
              winner_label: winnerLabel,
              spin_duration: spinDuration
            }).then(({ error }) => {
              if (error) console.error('Error recording spin:', error);
            });
          }
          
          const spinDuration = Date.now() - (spinStartTime.current || 0);
          onSpinComplete(winnerLabel, spinDuration);
        }
      };

      spin();
    };

    const stopSpinningSound = () => {
      if (spinningSound.current) {
        spinningSound.current.pause();
        spinningSound.current = null;
      }
    };

    drawWheel();

    if (spinning && !spinningRef.current) {
      spinningRef.current = true;
      rotationRef.current = Math.random() * Math.PI * 2; // Random initial rotation
      speedRef.current = 0.5; // Fixed speed for consistent 5-second duration
      spinStartTime.current = Date.now();
      
      if (!spinningSound.current) {
        spinningSound.current = new Audio(SPINNING_SOUND_URL);
        spinningSound.current.loop = true;
        spinningSound.current.volume = 0.3;
        spinningSound.current.play().catch(() => {
          // Ignore audio play errors
        });
      }

      animate();
    }

    return () => {
      stopSpinningSound();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [labels, colors, spinning, onSpinComplete]);

  return (
    <div ref={containerRef} className="relative">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="max-w-full h-auto"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ transform: `rotate(${rotationRef.current}rad)` }} />
    </div>
  );
}