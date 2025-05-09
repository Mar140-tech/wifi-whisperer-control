
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WiFiStatusCard } from "./WiFiStatusCard";
import { ConnectedDevicesCard } from "./ConnectedDevicesCard";
import { NetworkDetailsCard } from "./NetworkDetailsCard";
import { NetworkScanCard } from "./NetworkScanCard";
import { SpeedTestCard } from "./SpeedTestCard";
import { SetupWizardCard } from "./SetupWizardCard";

export const WiFiDashboard = () => {
  return (
    <Tabs defaultValue="status" className="w-full">
      <TabsList className="grid grid-cols-3 md:grid-cols-6 mb-4">
        <TabsTrigger value="status">Status</TabsTrigger>
        <TabsTrigger value="devices">Devices</TabsTrigger>
        <TabsTrigger value="network">Network</TabsTrigger>
        <TabsTrigger value="scan">Scan</TabsTrigger>
        <TabsTrigger value="speedtest">Speed Test</TabsTrigger>
        <TabsTrigger value="setup">Setup</TabsTrigger>
      </TabsList>
      
      <TabsContent value="status" className="space-y-6">
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
          <WiFiStatusCard />
        </div>
      </TabsContent>
      
      <TabsContent value="devices" className="space-y-6">
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
          <ConnectedDevicesCard />
        </div>
      </TabsContent>
      
      <TabsContent value="network" className="space-y-6">
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
          <NetworkDetailsCard />
        </div>
      </TabsContent>
      
      <TabsContent value="scan" className="space-y-6">
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
          <NetworkScanCard />
        </div>
      </TabsContent>
      
      <TabsContent value="speedtest" className="space-y-6">
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
          <SpeedTestCard />
        </div>
      </TabsContent>
      
      <TabsContent value="setup" className="space-y-6">
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
          <SetupWizardCard />
        </div>
      </TabsContent>
    </Tabs>
  );
};
