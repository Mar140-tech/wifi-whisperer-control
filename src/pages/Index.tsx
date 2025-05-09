
import { WiFiDashboard } from "@/components/WiFiDashboard";

const Index = () => {
  return (
    <div className="container py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">WiFi Control Center</h1>
        <p className="text-muted-foreground">Monitor and manage your network connections</p>
      </header>
      
      <WiFiDashboard />
    </div>
  );
};

export default Index;
