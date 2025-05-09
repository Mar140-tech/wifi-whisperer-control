
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { WiFiStatusIcon } from "./WiFiStatusIcon";
import { SignalStrengthIndicator } from "./SignalStrengthIndicator";
import { ConnectedDevice, useWiFiStore } from "@/utils/wifiUtils";
import { useToast } from "@/components/ui/use-toast";

export const WiFiDashboard = () => {
  const { 
    status, 
    signalStrength, 
    networkName, 
    enabled, 
    connectedDevices,
    networkDetails,
    toggleWiFi,
    disconnectDevice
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

  const handleDisconnectDevice = (device: ConnectedDevice) => {
    disconnectDevice(device.id);
    toast({
      title: "Device Disconnected",
      description: `${device.name} has been disconnected from the network`,
      variant: "default",
    });
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Status Card */}
      <Card className="col-span-full md:col-span-1">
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

      {/* Device List */}
      <Card className="col-span-full md:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Connected Devices</CardTitle>
            <Badge variant="outline">{connectedDevices.length} devices</Badge>
          </div>
          <CardDescription>Devices currently connected to your network</CardDescription>
        </CardHeader>
        <CardContent>
          {connectedDevices.length > 0 ? (
            <ul className="space-y-4">
              {connectedDevices.map((device) => (
                <li key={device.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{device.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {device.ipAddress} • {device.macAddress}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <SignalStrengthIndicator strength={device.signalStrength} />
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDisconnectDevice(device)}
                      >
                        Disconnect
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              No devices currently connected
            </div>
          )}
        </CardContent>
      </Card>

      {/* Network Card */}
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Network Details</CardTitle>
          <CardDescription>Technical information about your network</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-medium">Basic Information</h3>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Network Name:</span>
                  <span className="font-medium">{networkDetails.ssid}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Security Type:</span>
                  <span className="font-medium">{networkDetails.securityType}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Channel:</span>
                  <span className="font-medium">{networkDetails.channel}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Frequency:</span>
                  <span className="font-medium">{networkDetails.frequency}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 font-medium">IP Configuration</h3>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span className="text-muted-foreground">IP Address:</span>
                  <span className="font-mono">{networkDetails.ipAddress}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Gateway:</span>
                  <span className="font-mono">{networkDetails.gateway}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Primary DNS:</span>
                  <span className="font-mono">{networkDetails.dns[0]}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Secondary DNS:</span>
                  <span className="font-mono">{networkDetails.dns[1]}</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">Refresh</Button>
          <Button>Configure Network</Button>
        </CardFooter>
      </Card>
    </div>
  );
};
