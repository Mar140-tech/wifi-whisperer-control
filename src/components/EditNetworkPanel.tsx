
import { useState } from "react";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription,
  SheetFooter 
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { NetworkConfig, NetworkDetails, useWiFiStore } from "@/utils/wifiUtils";
import { Loader2 } from "lucide-react";

interface EditNetworkPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  networkDetails?: NetworkDetails;
}

export function EditNetworkPanel({ open, onOpenChange, networkDetails }: EditNetworkPanelProps) {
  const { configureNetwork } = useWiFiStore();
  const { toast } = useToast();
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [config, setConfig] = useState<NetworkConfig>({
    ssid: networkDetails?.ssid || "",
    password: "",
    securityType: "WPA2-PSK",
    channel: networkDetails?.channel.toString() || "6",
    ipConfig: "dhcp",
    ipAddress: networkDetails?.ipAddress || "",
    gateway: networkDetails?.gateway || "",
    primaryDns: networkDetails?.dns[0] || "",
    secondaryDns: networkDetails?.dns[1] || "",
  });

  const handleChange = (key: keyof NetworkConfig) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({
      ...config,
      [key]: event.target.value,
    });
  };

  const handleSelectChange = (key: keyof NetworkConfig) => (value: string) => {
    setConfig({
      ...config,
      [key]: value,
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsConfiguring(true);
    
    try {
      await configureNetwork(config);
      toast({
        title: "Network Configured",
        description: "Your network settings have been updated successfully",
        variant: "default",
      });
      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Configuration Failed",
        description: "There was an error updating your network settings",
        variant: "destructive",
      });
    } finally {
      setIsConfiguring(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle>Configure Network</SheetTitle>
          <SheetDescription>
            Adjust your network settings below
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="ssid">Network Name (SSID)</Label>
              <Input
                id="ssid"
                value={config.ssid}
                onChange={handleChange("ssid")}
                placeholder="Enter network name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={config.password}
                onChange={handleChange("password")}
                placeholder="Enter network password"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="securityType">Security Type</Label>
              <Select
                value={config.securityType}
                onValueChange={handleSelectChange("securityType")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select security type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="WPA2-PSK">WPA2-PSK</SelectItem>
                  <SelectItem value="WPA3-PSK">WPA3-PSK</SelectItem>
                  <SelectItem value="WPA-PSK">WPA-PSK</SelectItem>
                  <SelectItem value="None">None</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="channel">Channel</Label>
              <Select
                value={config.channel}
                onValueChange={handleSelectChange("channel")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select channel" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((channel) => (
                    <SelectItem key={channel} value={channel.toString()}>
                      {channel} (2.4 GHz)
                    </SelectItem>
                  ))}
                  {[36, 40, 44, 48, 149, 153, 157, 161].map((channel) => (
                    <SelectItem key={channel} value={channel.toString()}>
                      {channel} (5 GHz)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ipConfig">IP Configuration</Label>
              <Select
                value={config.ipConfig}
                onValueChange={handleSelectChange("ipConfig")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select IP configuration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dhcp">DHCP (Automatic)</SelectItem>
                  <SelectItem value="static">Static IP</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {config.ipConfig === "static" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="ipAddress">IP Address</Label>
                  <Input
                    id="ipAddress"
                    value={config.ipAddress}
                    onChange={handleChange("ipAddress")}
                    placeholder="192.168.1.100"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gateway">Gateway</Label>
                  <Input
                    id="gateway"
                    value={config.gateway}
                    onChange={handleChange("gateway")}
                    placeholder="192.168.1.1"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="primaryDns">Primary DNS</Label>
                  <Input
                    id="primaryDns"
                    value={config.primaryDns}
                    onChange={handleChange("primaryDns")}
                    placeholder="8.8.8.8"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="secondaryDns">Secondary DNS</Label>
                  <Input
                    id="secondaryDns"
                    value={config.secondaryDns}
                    onChange={handleChange("secondaryDns")}
                    placeholder="8.8.4.4"
                  />
                </div>
              </>
            )}
          </div>

          <SheetFooter className="sm:justify-between">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              disabled={isConfiguring}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isConfiguring}>
              {isConfiguring ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating
                </>
              ) : 'Save Changes'}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
