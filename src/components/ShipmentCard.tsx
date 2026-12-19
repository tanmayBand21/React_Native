import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import type {Shipment, ShipmentStatus} from '../types/shipment';

type Props = {
  shipment: Shipment;
  onPress: () => void;
};

const statusColors: Record<ShipmentStatus, string> = {
  'In Transit': '#2563EB',
  'Out for Delivery': '#7C3AED',
  Delivered: '#15803D',
  Delayed: '#B45309',
};

export function ShipmentCard({shipment, onPress}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View shipment ${shipment.trackingNumber}, ${shipment.status}`}
      onPress={onPress} style={({pressed}) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.topRow}>
        <Text style={styles.tracking}>{shipment.trackingNumber}</Text>
        <View style={[styles.badge, {backgroundColor: statusColors[shipment.status] + '18'}]}>
          <Text style={[styles.status, {color: statusColors[shipment.status]}]}>{shipment.status}</Text>
        </View>
      </View>
      <Text style={styles.recipient}>{shipment.recipient}</Text>
      <View style={styles.route}>
        <Text style={styles.place}>{shipment.origin}</Text>
        <Text style={styles.arrow}>→</Text>
        <Text style={styles.place}>{shipment.destination}</Text>
      </View>
      <Text style={styles.update} numberOfLines={1}>{shipment.lastUpdate}</Text>
      <Text style={styles.eta}>Expected: {shipment.expectedDelivery}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E8ECF2'},
  pressed: {opacity: 0.78},
  topRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  tracking: {fontSize: 12, fontWeight: '700', color: '#64748B', letterSpacing: 0.4},
  badge: {paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20},
  status: {fontSize: 11, fontWeight: '700'},
  recipient: {fontSize: 17, fontWeight: '700', color: '#172033', marginBottom: 12},
  route: {flexDirection: 'row', alignItems: 'center', marginBottom: 10},
  place: {fontSize: 13, fontWeight: '600', color: '#334155'},
  arrow: {marginHorizontal: 10, color: '#94A3B8'},
  update: {fontSize: 12, color: '#64748B', marginBottom: 5},
  eta: {fontSize: 12, color: '#334155', fontWeight: '600'},
});