import type {Shipment, ShipmentStatus} from '../types/shipment';

export type ShipmentFilter = 'All' | ShipmentStatus;

export type ShipmentCounts = {
  total: number;
  moving: number;
  delayed: number;
  delivered: number;
};

export function filterShipments(
  items: Shipment[],
  query: string,
  filter: ShipmentFilter,
): Shipment[] {
  const term = query.trim().toLowerCase();

  return items.filter(item => {
    const matchesFilter = filter === 'All' || item.status === filter;
    const searchableValues = [
      item.trackingNumber,
      item.recipient,
      item.origin,
      item.destination,
    ];
    const matchesQuery =
      term.length === 0 ||
      searchableValues.some(value => value.toLowerCase().includes(term));

    return matchesFilter && matchesQuery;
  });
}

export function getShipmentCounts(items: Shipment[]): ShipmentCounts {
  return {
    total: items.length,
    moving: items.filter(
      item => item.status === 'In Transit' || item.status === 'Out for Delivery',
    ).length,
    delayed: items.filter(item => item.status === 'Delayed').length,
    delivered: items.filter(item => item.status === 'Delivered').length,
  };
}
