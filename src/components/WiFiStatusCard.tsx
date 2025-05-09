
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { WiFiStatusIcon } from "./WiFiStatusIcon";
import { SignalStrengthIndicator } from "./SignalStrengthIndicator";
import { useWiFiStore } from "@/utils/wifiUtils";
import { useToast } from "@/hooks/use-toast";

export const WiFiStatusCard = () => {
  const { 
    status, 
    signalStrength, 
    networkName, 
    enabled, 
    networkDetails,
    toggleWiFi,
  } = useWiFiStore();
  const { toast } = useToast();

  const handleToggleWiFi = () => {
    toggleWiFi();
    toast({
      title: enabled ? "WiFi Disabled" : "WiFi Enabled",
      description: enabled 
        ? "Your WiFi connection has been turned off" 
        : "Connecting to your network...",
      variant: enabled ? "destructive" : "default",
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>WiFi Status</CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">WiFi</span>
            <Switch 
              checked={enabled} 
              onCheckedChange={handleToggleWiFi}
            />
          </div>
        </div>
        <CardDescription>Current connection status and information</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <WiFiStatusIcon 
              status={status} 
              signalStrength={signalStrength} 
              size={48}
              className="animate-pulse"
            />
            <div>
              <h3 className="text-2xl font-semibold">{networkName || "Not Connected"}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge 
                  variant={status === 'connected' ? "default" : status === 'connecting' ? "outline" : "destructive"}
                  className="capitalize"
                >
                  {status}
                </Badge>
                {status !== 'disconnected' && (
                  <SignalStrengthIndicator strength={signalStrength} />
                )}
              </div>
            </div>
          </div>

          {status === 'connected' && (
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">IP Address</p>
                <p className="font-mono">{networkDetails.ipAddress}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Security</p>
                <p>{networkDetails.securityType}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Channel</p>
                <p>{networkDetails.channel} ({networkDetails.frequency})</p>
              </div>
              <div>
                <p className="text-muted-foreground">Gateway</p>
                <p className="font-mono">{networkDetails.gateway}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
