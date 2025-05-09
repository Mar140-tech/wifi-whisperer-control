
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SignalStrengthIndicator } from "./SignalStrengthIndicator";
import { ConnectedDevice, useWiFiStore } from "@/utils/wifiUtils";
import { useToast } from "@/hooks/use-toast";

export const ConnectedDevicesCard = () => {
  const { connectedDevices, disconnectDevice } = useWiFiStore();
  const { toast } = useToast();

  const handleDisconnectDevice = (device: ConnectedDevice) => {
    disconnectDevice(device.id);
    toast({
      title: "Device Disconnected",
      description: `${device.name} has been disconnected from the network`,
      variant: "default",
    });
  };

  return (
    <Card>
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
  );
};
