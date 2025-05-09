
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { TabsList } from "./tabs/TabsList";
import { StatusTab } from "./tabs/StatusTab";
import { DevicesTab } from "./tabs/DevicesTab";
import { NetworkTab } from "./tabs/NetworkTab";
import { ScanTab } from "./tabs/ScanTab";
import { SpeedTestTab } from "./tabs/SpeedTestTab";
import { SetupTab } from "./tabs/SetupTab";

export const WiFiDashboard = () => {
  const tabs = [
    { value: "status", label: "Status" },
    { value: "devices", label: "Devices" },
    { value: "network", label: "Network" },
    { value: "scan", label: "Scan" },
    { value: "speedtest", label: "Speed Test" },
    { value: "setup", label: "Setup" },
  ];

  return (
    <Tabs defaultValue="status" className="w-full">
      <TabsList tabs={tabs} />
      
      <TabsContent value="status" className="space-y-6">
        <StatusTab />
      </TabsContent>
      
      <TabsContent value="devices" className="space-y-6">
        <DevicesTab />
      </TabsContent>
      
      <TabsContent value="network" className="space-y-6">
        <NetworkTab />
      </TabsContent>
      
      <TabsContent value="scan" className="space-y-6">
        <ScanTab />
      </TabsContent>
      
      <TabsContent value="speedtest" className="space-y-6">
        <SpeedTestTab />
      </TabsContent>
      
      <TabsContent value="setup" className="space-y-6">
        <SetupTab />
      </TabsContent>
    </Tabs>
  );
};
