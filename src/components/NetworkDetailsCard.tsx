
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useWiFiStore } from "@/utils/wifiUtils";
import { EditNetworkPanel } from "./EditNetworkPanel";

export const NetworkDetailsCard = () => {
  const { networkDetails } = useWiFiStore();
  const [isEditPanelOpen, setIsEditPanelOpen] = useState(false);

  return (
    <Card>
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
        <Button onClick={() => setIsEditPanelOpen(true)}>Configure Network</Button>
      </CardFooter>

      <EditNetworkPanel
        open={isEditPanelOpen}
        onOpenChange={setIsEditPanelOpen}
        networkDetails={networkDetails}
      />
    </Card>
  );
};
