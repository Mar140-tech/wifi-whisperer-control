
import { Wifi, WifiOff, WifiLow, WifiZero } from 'lucide-react';
import { SignalStrength, WiFiStatus } from '@/utils/wifiUtils';

interface WiFiStatusIconProps {
  status: WiFiStatus;
  signalStrength: SignalStrength;
  size?: number;
  className?: string;
}

export const WiFiStatusIcon = ({ 
  status, 
  signalStrength, 
  size = 24,
  className = ""
}: WiFiStatusIconProps) => {
  if (status === 'disconnected') {
    return <WifiOff size={size} className={`text-destructive ${className}`} />;
  }

  switch (signalStrength) {
    case 'high':
      return <Wifi size={size} className={`text-green-500 ${className}`} />;
    case 'medium':
      return <WifiLow size={size} className={`text-yellow-500 ${className}`} />;
    case 'low':
      return <WifiZero size={size} className={`text-orange-500 ${className}`} />;
    case 'none':
    default:
      return <WifiOff size={size} className={`text-destructive ${className}`} />;
  }
};
