
import { cn } from '@/lib/utils';
import { SignalStrength } from '@/utils/wifiUtils';

interface SignalStrengthIndicatorProps {
  strength: SignalStrength;
  className?: string;
}

export const SignalStrengthIndicator = ({ 
  strength,
  className
}: SignalStrengthIndicatorProps) => {
  // Define the number of bars to fill based on signal strength
  let filledBars = 0;
  switch (strength) {
    case 'high': filledBars = 4; break;
    case 'medium': filledBars = 3; break;
    case 'low': filledBars = 1; break;
    case 'none': filledBars = 0; break;
  }
  
  return (
    <div className={cn("flex items-end gap-0.5 h-5", className)}>
      {[1, 2, 3, 4].map((bar) => (
        <div 
          key={bar}
          className={cn(
            "w-1.5 rounded-sm transition-all duration-300",
            bar <= filledBars 
              ? "bg-primary" 
              : "bg-muted",
            `h-${bar * 5/4}`)
          }
          style={{ height: `${bar * 5}px` }}
        />
      ))}
    </div>
  );
};
