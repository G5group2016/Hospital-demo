import { useState, useEffect } from 'react';

/**
 * Animate a numeric value up to a target number using requestAnimationFrame.
 * @param {number} target - The final number value
 * @param {number} duration - Animation length in milliseconds
 * @param {boolean} trigger - Starts the animation when set to true
 */
export default function useCountUp(target, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) {
      setCount(0);
      return;
    }
    
    const end = parseInt(target, 10);
    if (isNaN(end) || end <= 0) {
      setCount(0);
      return;
    }

    let startTime = null;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressPercentage = Math.min(progress / duration, 1);
      
      // Easing function: easeOutQuad
      const easedProgress = progressPercentage * (2 - progressPercentage);
      
      setCount(Math.floor(easedProgress * end));

      if (progressPercentage < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [target, duration, trigger]);

  return count;
}
