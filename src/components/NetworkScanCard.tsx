
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SignalStrengthIndicator } from "./SignalStrengthIndicator";
import { Loader2, Lock, LockOpen } from "lucide-react";
import { useWiFiStore } from "@/utils/wifiUtils";
import { useToast } from "@/hooks/use-toast";
import { NetworkInfo } from "@/utils/wifiUtils";

export const NetworkScanCard = () => {
  const [isScanning, setIsScanning] = useState(false);
  const { availableNetworks, scanNetworks, connectToNetwork } = useWiFiStore();
  const { toast } = useToast();

  const handleScan = async () => {
    setIsScanning(true);
    await scanNetworks();
    setIsScanning(false);
    toast({
      title: "Scan Complete",
      description: `Found ${availableNetworks.length} networks in your area`,
      variant: "default",
    });
  };

  const handleConnect = (network: NetworkInfo) => {
    connectToNetwork(network.ssid);
    toast({
      title: "Connecting",
      description: `Connecting to ${network.ssid}...`,
      variant: "default",
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Network Scan</CardTitle>
          <Badge variant="outline">{availableNetworks.length} networks</Badge>
        </div>
        <CardDescription>Available WiFi networks in your area</CardDescription>
      </CardHeader>
      <CardContent>
        {isScanning ? (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 className="w-8 h-8 text-primary animate-spin mb-2" />
            <p className="text-muted-foreground">Scanning for networks...</p>
          </div>
        ) : availableNetworks.length > 0 ? (
          <ul className="space-y-2">
            {availableNetworks.map((network) => (
              <li key={network.bssid} className="p-3 border rounded-lg hover:bg-accent transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{network.ssid}</h3>
                      {network.secure ? <Lock className="w-4 h-4" /> : <LockOpen className="w-4 h-4" />}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {network.frequency} • Ch {network.channel}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <SignalStrengthIndicator strength={network.signalStrength} />
                    <Button 
                      size="sm"
                      variant="outline"
                      onClick={() => handleConnect(network)}
                    >
                      Connect
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-8 text-center text-muted-foreground">
            No networks found. Click scan to search for available networks.
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          onClick={handleScan} 
          disabled={isScanning}
        >
          {isScanning ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Scanning
            </>
          ) : 'Scan for Networks'}
        </Button>
      </CardFooter>
    </Card>
  );
};
