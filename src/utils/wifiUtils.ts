
// This is a simulation of WiFi controls for a frontend demo
// In a real application, this would connect to system APIs

import { create } from 'zustand';

export type WiFiStatus = 'connected' | 'disconnected' | 'connecting';
export type SignalStrength = 'high' | 'medium' | 'low' | 'none';

export interface ConnectedDevice {
  id: string;
  name: string;
  macAddress: string;
  ipAddress: string;
  lastConnected: Date;
  signalStrength: SignalStrength;
}

export interface NetworkDetails {
  ssid: string;
  securityType: string;
  channel: number;
  frequency: string;
  ipAddress: string;
  gateway: string;
  dns: string[];
}

interface WiFiState {
  status: WiFiStatus;
  signalStrength: SignalStrength;
  networkName: string;
  enabled: boolean;
  connectedDevices: ConnectedDevice[];
  networkDetails: NetworkDetails;
  toggleWiFi: () => void;
  connectToNetwork: (ssid: string) => void;
  disconnectDevice: (deviceId: string) => void;
}

// Mock data
const mockDevices: ConnectedDevice[] = [
  {
    id: '1',
    name: 'Living Room TV',
    macAddress: 'AA:BB:CC:DD:EE:FF',
    ipAddress: '192.168.1.101',
    lastConnected: new Date(),
    signalStrength: 'high',
  },
  {
    id: '2',
    name: 'John\'s iPhone',
    macAddress: 'FF:EE:DD:CC:BB:AA',
    ipAddress: '192.168.1.102',
    lastConnected: new Date(Date.now() - 3600000), // 1 hour ago
    signalStrength: 'medium',
  },
  {
    id: '3',
    name: 'Office Laptop',
    macAddress: '11:22:33:44:55:66',
    ipAddress: '192.168.1.103',
    lastConnected: new Date(Date.now() - 1200000), // 20 mins ago
    signalStrength: 'high',
  },
];

const mockNetworkDetails: NetworkDetails = {
  ssid: 'HomeNetwork',
  securityType: 'WPA2-PSK',
  channel: 6,
  frequency: '2.4 GHz',
  ipAddress: '192.168.1.1',
  gateway: '192.168.1.1',
  dns: ['8.8.8.8', '8.8.4.4'],
};

export const useWiFiStore = create<WiFiState>((set, get) => ({
  status: 'connected',
  signalStrength: 'high',
  networkName: 'HomeNetwork',
  enabled: true,
  connectedDevices: mockDevices,
  networkDetails: mockNetworkDetails,
  
  toggleWiFi: () => {
    const currentlyEnabled = get().enabled;
    
    set({ enabled: !currentlyEnabled });
    
    if (!currentlyEnabled) {
      // Simulate connecting delay
      set({ status: 'connecting' });
      setTimeout(() => {
        set({ 
          status: 'connected',
          signalStrength: 'high',
        });
      }, 2000);
    } else {
      set({ 
        status: 'disconnected',
        signalStrength: 'none',
      });
    }
  },
  
  connectToNetwork: (ssid: string) => {
    set({ status: 'connecting' });
    
    // Simulate connecting delay
    setTimeout(() => {
      set({
        status: 'connected',
        networkName: ssid,
        signalStrength: 'high',
      });
    }, 2000);
  },
  
  disconnectDevice: (deviceId: string) => {
    set({
      connectedDevices: get().connectedDevices.filter(device => device.id !== deviceId),
    });
  },
}));
