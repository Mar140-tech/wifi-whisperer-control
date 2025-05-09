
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

export interface NetworkInfo {
  ssid: string;
  bssid: string;
  signalStrength: SignalStrength;
  secure: boolean;
  securityType: string;
  channel: number;
  frequency: string;
}

export interface SpeedTestResult {
  download: number;
  upload: number;
  ping: number;
  timestamp: Date;
}

export interface NetworkConfig {
  ssid: string;
  password: string;
  securityType: string;
  channel: string;
  ipConfig: string;
  ipAddress: string;
  gateway: string;
  primaryDns: string;
  secondaryDns: string;
}

interface WiFiState {
  status: WiFiStatus;
  signalStrength: SignalStrength;
  networkName: string;
  enabled: boolean;
  connectedDevices: ConnectedDevice[];
  networkDetails: NetworkDetails;
  availableNetworks: NetworkInfo[];
  speedTestResults: SpeedTestResult | null;
  toggleWiFi: () => void;
  connectToNetwork: (ssid: string) => void;
  disconnectDevice: (deviceId: string) => void;
  scanNetworks: () => Promise<void>;
  runSpeedTest: () => Promise<void>;
  configureNetwork: (config: NetworkConfig) => Promise<void>;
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

// Mock available networks
const mockAvailableNetworks: NetworkInfo[] = [
  {
    ssid: 'HomeNetwork',
    bssid: '00:11:22:33:44:55',
    signalStrength: 'high',
    secure: true,
    securityType: 'WPA2-PSK',
    channel: 6,
    frequency: '2.4 GHz',
  },
  {
    ssid: 'Neighbor_WiFi',
    bssid: 'AA:BB:CC:DD:EE:FF',
    signalStrength: 'medium',
    secure: true,
    securityType: 'WPA2-PSK',
    channel: 1,
    frequency: '2.4 GHz',
  },
  {
    ssid: 'Coffee Shop',
    bssid: '11:22:33:44:55:66',
    signalStrength: 'low',
    secure: false,
    securityType: 'None',
    channel: 11,
    frequency: '2.4 GHz',
  },
  {
    ssid: 'Guest_5G',
    bssid: '66:77:88:99:AA:BB',
    signalStrength: 'medium',
    secure: true,
    securityType: 'WPA3-PSK',
    channel: 36,
    frequency: '5 GHz',
  },
  {
    ssid: 'Office_Network',
    bssid: 'CC:DD:EE:FF:00:11',
    signalStrength: 'high',
    secure: true,
    securityType: 'WPA2-Enterprise',
    channel: 40,
    frequency: '5 GHz',
  },
];

export const useWiFiStore = create<WiFiState>((set, get) => ({
  status: 'connected',
  signalStrength: 'high',
  networkName: 'HomeNetwork',
  enabled: true,
  connectedDevices: mockDevices,
  networkDetails: mockNetworkDetails,
  availableNetworks: [],
  speedTestResults: null,
  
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

  // New functions below
  scanNetworks: async () => {
    // Simulate network scanning delay
    return new Promise((resolve) => {
      setTimeout(() => {
        set({ availableNetworks: mockAvailableNetworks });
        resolve();
      }, 3000);
    });
  },

  runSpeedTest: async () => {
    // Simulate speed test
    return new Promise((resolve) => {
      setTimeout(() => {
        const download = Math.floor(Math.random() * 80) + 20; // 20-100 Mbps
        const upload = Math.floor(Math.random() * 30) + 10; // 10-40 Mbps
        const ping = Math.floor(Math.random() * 30) + 5; // 5-35 ms
        
        set({ 
          speedTestResults: {
            download,
            upload,
            ping,
            timestamp: new Date()
          }
        });
        resolve();
      }, 5000);
    });
  },

  configureNetwork: async (config: NetworkConfig) => {
    // Simulate network configuration
    return new Promise((resolve) => {
      setTimeout(() => {
        // Update network details based on configuration
        set({
          networkDetails: {
            ssid: config.ssid,
            securityType: config.securityType.toUpperCase(),
            channel: parseInt(config.channel),
            frequency: parseInt(config.channel) > 14 ? "5 GHz" : "2.4 GHz",
            ipAddress: config.ipConfig === 'static' ? config.ipAddress : '192.168.1.100',
            gateway: config.ipConfig === 'static' ? config.gateway : '192.168.1.1',
            dns: [config.primaryDns, config.secondaryDns]
          },
          networkName: config.ssid,
          status: 'connected',
          signalStrength: 'high'
        });
        resolve();
      }, 2000);
    });
  }
}));
