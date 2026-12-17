export type ShipmentStatus = 'In Transit' | 'Out for Delivery' | 'Delivered' | 'Delayed';

export type ShipmentEvent = {
  id: string;
  title: string;
  description: string;
  location: string;
  timestamp: string;
  completed: boolean;
};

export type Shipment = {
  id: string;
  trackingNumber: string;
  recipient: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  expectedDelivery: string;
  lastUpdate: string;
  events: ShipmentEvent[];
};