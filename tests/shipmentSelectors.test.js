const assert = require('node:assert/strict');
const {test} = require('node:test');
const {shipments} = require('../src/data/shipments.ts');
const {
  filterShipments,
  getShipmentCounts,
} = require('../src/utils/shipmentSelectors.ts');

test('returns every shipment for an empty query and All filter', () => {
  assert.equal(filterShipments(shipments, '', 'All').length, 4);
});

test('filters by status', () => {
  const result = filterShipments(shipments, '', 'Delayed');
  assert.equal(result.length, 1);
  assert.equal(result[0].trackingNumber, 'LX-2048-733');
});

test('searches tracking number, recipient, origin, and destination', () => {
  assert.equal(filterShipments(shipments, 'lx-2048-731', 'All').length, 1);
  assert.equal(filterShipments(shipments, 'diya', 'All').length, 1);
  assert.equal(filterShipments(shipments, 'nagpur', 'All').length, 1);
  assert.equal(filterShipments(shipments, 'indore', 'All').length, 1);
});

test('trims whitespace and ignores letter casing', () => {
  assert.equal(filterShipments(shipments, '  MUMBAI  ', 'All').length, 2);
});

test('combines search and status filters', () => {
  const result = filterShipments(shipments, 'indore', 'Out for Delivery');
  assert.equal(result.length, 1);
  assert.equal(result[0].trackingNumber, 'LX-2048-732');
  assert.equal(filterShipments(shipments, 'indore', 'Delivered').length, 0);
});

test('calculates dashboard summary counts', () => {
  assert.deepEqual(getShipmentCounts(shipments), {
    total: 4,
    moving: 2,
    delayed: 1,
    delivered: 1,
  });
});
