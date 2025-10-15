import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';

interface TimerProps {
  duration: number; // in seconds
  onTimeout: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  autoStart?: boolean;
  paused?: boolean;
}

export const Timer: React.FC<TimerProps> = ({
  duration,
  onTimeout,
  className,
  size = 'md',
  autoStart = true,
  paused = false,
}) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(autoStart);
  
  // Calculate percentage for circle
  const percentage = (timeLeft / duration) * 100;
  
  // Determine color based on time left
  const getColor = () => {
    if (percentage > 66) return 'text-green-500';
    if (percentage > 33) return 'text-yellow-500';
    return 'text-red-500';
  };
  
  // Calculate size
  const getSize = () => {
    switch (size) {
      case 'sm': return 'w-12 h-12 text-sm';
      case 'lg': return 'w-24 h-24 text-xl';
      default: return 'w-16 h-16 text-base';
    }
  };
  
  // Control stroke width based on size
  const getStrokeWidth = () => {
    switch (size) {
      case 'sm': return 3;
      case 'lg': return 8;
      default: return 5;
    }
  };
  
  // Circle settings
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && !paused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      onTimeout();
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, onTimeout, paused]);
  
  // Update when props change
  useEffect(() => {
    if (paused) {
      setIsActive(false);
    } else if (autoStart) {
      setIsActive(true);
    }
  }, [paused, autoStart]);
  
  // Reset timer if duration changes
  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);
  
  return (
    <div 
      className={cn(
        'relative flex items-center justify-center',
        getSize(),
        className
      )}
    >
      <svg 
        className="absolute inset-0 transform -rotate-90"
        viewBox="0 0 100 100"
      >
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="transparent"
          stroke="#e6e6e6"
          strokeWidth={getStrokeWidth()}
        />
        {/* Progress circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={getStrokeWidth()}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={cn(
            'transition-all duration-1000 ease-linear',
            getColor()
          )}
        />
      </svg>
      <div className="font-medium">{timeLeft}</div>
    </div>
  );
};