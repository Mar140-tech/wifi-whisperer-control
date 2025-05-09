
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useWiFiStore } from "@/utils/wifiUtils";
import { Loader2 } from "lucide-react";

export const SetupWizardCard = () => {
  const [currentTab, setCurrentTab] = useState("basic");
  const [isConfiguring, setIsConfiguring] = useState(false);
  const { configureNetwork } = useWiFiStore();
  const { toast } = useToast();
  
  const [networkConfig, setNetworkConfig] = useState({
    ssid: "",
    password: "",
    securityType: "wpa2",
    channel: "6",
    ipConfig: "dynamic",
    ipAddress: "",
    gateway: "",
    primaryDns: "8.8.8.8",
    secondaryDns: "8.8.4.4"
  });

  const handleConfigSubmit = async () => {
    setIsConfiguring(true);
    
    try {
      await configureNetwork(networkConfig);
      toast({
        title: "Network Configured",
        description: "Your network settings have been updated successfully",
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Configuration Failed",
        description: "There was a problem updating your network settings",
        variant: "destructive",
      });
    }
    
    setIsConfiguring(false);
  };

  const handleChange = (field: string, value: string) => {
    setNetworkConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Network Setup Wizard</CardTitle>
        <CardDescription>Configure your WiFi network settings</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={currentTab} onValueChange={setCurrentTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Basic</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>
          
          <TabsContent value="basic" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="ssid">Network Name (SSID)</Label>
              <Input 
                id="ssid" 
                placeholder="Enter network name" 
                value={networkConfig.ssid}
                onChange={(e) => handleChange("ssid", e.target.value)} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="channel">Channel</Label>
              <Select 
                value={networkConfig.channel}
                onValueChange={(value) => handleChange("channel", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a channel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Channel 1 (2.4 GHz)</SelectItem>
                  <SelectItem value="6">Channel 6 (2.4 GHz)</SelectItem>
                  <SelectItem value="11">Channel 11 (2.4 GHz)</SelectItem>
                  <SelectItem value="36">Channel 36 (5 GHz)</SelectItem>
                  <SelectItem value="40">Channel 40 (5 GHz)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>
          
          <TabsContent value="security" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="securityType">Security Type</Label>
              <Select 
                value={networkConfig.securityType}
                onValueChange={(value) => handleChange("securityType", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select security type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None (Open Network)</SelectItem>
                  <SelectItem value="wep">WEP (Not Recommended)</SelectItem>
                  <SelectItem value="wpa">WPA-Personal</SelectItem>
                  <SelectItem value="wpa2">WPA2-Personal</SelectItem>
                  <SelectItem value="wpa3">WPA3-Personal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {networkConfig.securityType !== "none" && (
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="Enter network password" 
                  value={networkConfig.password}
                  onChange={(e) => handleChange("password", e.target.value)} 
                />
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="advanced" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="ipConfig">IP Configuration</Label>
              <Select 
                value={networkConfig.ipConfig}
                onValueChange={(value) => handleChange("ipConfig", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select IP configuration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dynamic">Dynamic (DHCP)</SelectItem>
                  <SelectItem value="static">Static IP</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {networkConfig.ipConfig === "static" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="ipAddress">IP Address</Label>
                  <Input 
                    id="ipAddress" 
                    placeholder="192.168.1.100" 
                    value={networkConfig.ipAddress}
                    onChange={(e) => handleChange("ipAddress", e.target.value)} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gateway">Gateway</Label>
                  <Input 
                    id="gateway" 
                    placeholder="192.168.1.1" 
                    value={networkConfig.gateway}
                    onChange={(e) => handleChange("gateway", e.target.value)} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="primaryDns">Primary DNS</Label>
                  <Input 
                    id="primaryDns" 
                    placeholder="8.8.8.8" 
                    value={networkConfig.primaryDns}
                    onChange={(e) => handleChange("primaryDns", e.target.value)} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="secondaryDns">Secondary DNS</Label>
                  <Input 
                    id="secondaryDns" 
                    placeholder="8.8.4.4" 
                    value={networkConfig.secondaryDns}
                    onChange={(e) => handleChange("secondaryDns", e.target.value)} 
                  />
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button 
          onClick={handleConfigSubmit} 
          className="w-full" 
          disabled={isConfiguring || !networkConfig.ssid || (networkConfig.securityType !== "none" && !networkConfig.password)}
        >
          {isConfiguring ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Applying Settings
            </>
          ) : 'Apply Settings'}
        </Button>
      </CardFooter>
    </Card>
  );
};
