import React, {useMemo, useState} from 'react';
import {SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {ShipmentCard} from './src/components/ShipmentCard';
import {shipments} from './src/data/shipments';
import type {Shipment, ShipmentStatus} from './src/types/shipment';

type Filter = 'All' | ShipmentStatus;
const filters: Filter[] = ['All', 'In Transit', 'Out for Delivery', 'Delivered', 'Delayed'];

export default function App() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<Shipment | null>(null);

  const visibleShipments = useMemo(() => shipments.filter(item => {
    const matchesFilter = filter === 'All' || item.status === filter;
    const term = query.trim().toLowerCase();
    const matchesQuery = !term || [item.trackingNumber, item.recipient, item.origin, item.destination].some(value => value.toLowerCase().includes(term));
    return matchesFilter && matchesQuery;
  }), [filter, query]);

  const counts = useMemo(() => ({
    total: shipments.length,
    moving: shipments.filter(item => item.status === 'In Transit' || item.status === 'Out for Delivery').length,
    delayed: shipments.filter(item => item.status === 'Delayed').length,
    delivered: shipments.filter(item => item.status === 'Delivered').length,
  }), []);

  if (selected) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor="#F5F7FB" />
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => setSelected(null)} style={styles.backButton}>
            <Text style={styles.backText}>‹  All shipments</Text>
          </TouchableOpacity>
          <Text style={styles.eyebrow}>SHIPMENT DETAILS</Text>
          <Text style={styles.detailTitle}>{selected.trackingNumber}</Text>
          <View style={styles.detailPanel}>
            <Text style={styles.recipient}>{selected.recipient}</Text>
            <Text style={styles.muted}>{selected.origin}  →  {selected.destination}</Text>
            <Text style={styles.statusText}>{selected.status}</Text>
            <Text style={styles.detailLabel}>Expected delivery</Text>
            <Text style={styles.detailValue}>{selected.expectedDelivery}</Text>
          </View>
          <Text style={styles.sectionTitle}>Tracking history</Text>
          {selected.events.map((event, index) => (
            <View key={event.id} style={styles.eventRow}>
              <View style={styles.timeline}>
                <View style={[styles.dot, event.completed && styles.dotDone]} />
                {index !== selected.events.length - 1 && <View style={styles.line} />}
              </View>
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.muted}>{event.description}</Text>
                <Text style={styles.eventMeta}>{event.location} · {event.timestamp}</Text>
              </View>
            </View>
          ))}
          <Text style={styles.disclaimer}>Demo data only. This app does not connect to a real carrier or shipment service.</Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FB" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>OPERATIONS CONSOLE</Text>
        <Text style={styles.title}>Shipments</Text>
        <Text style={styles.subtitle}>A clear view of your delivery pipeline.</Text>

        <View style={styles.metrics}>
          <Metric label="Total" value={counts.total} />
          <Metric label="In motion" value={counts.moving} />
          <Metric label="Delayed" value={counts.delayed} />
          <Metric label="Delivered" value={counts.delivered} />
        </View>

        <TextInput
          accessibilityLabel="Search shipments"
          placeholder="Search tracking ID, recipient or city"
          placeholderTextColor="#94A3B8"
          value={query}
          onChangeText={setQuery}
          style={styles.search}
          autoCapitalize="none"
          returnKeyType="search"
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {filters.map(item => (
            <TouchableOpacity key={item} onPress={() => setFilter(item)} style={[styles.filter, filter === item && styles.filterActive]}>
              <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Recent shipments</Text>
          <Text style={styles.resultCount}>{visibleShipments.length} results</Text>
        </View>
        {visibleShipments.length ? visibleShipments.map(item => (
          <ShipmentCard key={item.id} shipment={item} onPress={() => setSelected(item)} />
        )) : (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No shipments found</Text>
            <Text style={styles.muted}>Try another search term or status filter.</Text>
          </View>
        )}
        <Text style={styles.disclaimer}>Independent portfolio demo · All shipment data is fictional.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Metric({label, value}: {label: string; value: number}) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#F5F7FB'},
  content: {padding: 20, paddingBottom: 36},
  eyebrow: {fontSize: 10, fontWeight: '800', letterSpacing: 1.5, color: '#64748B', marginTop: 10},
  title: {fontSize: 32, fontWeight: '800', color: '#172033', marginTop: 6},
  subtitle: {fontSize: 14, color: '#64748B', marginTop: 5, marginBottom: 20},
  metrics: {flexDirection: 'row', gap: 8, marginBottom: 18},
  metric: {flex: 1, backgroundColor: '#FFFFFF', padding: 12, borderRadius: 14, borderWidth: 1, borderColor: '#E8ECF2'},
  metricValue: {fontSize: 22, fontWeight: '800', color: '#172033'},
  metricLabel: {fontSize: 10, color: '#64748B', marginTop: 4},
  search: {backgroundColor: '#FFFFFF', borderRadius: 13, borderWidth: 1, borderColor: '#E2E8F0', paddingHorizontal: 14, paddingVertical: 13, color: '#172033', fontSize: 13},
  filters: {gap: 8, paddingVertical: 16},
  filter: {paddingHorizontal: 13, paddingVertical: 9, borderRadius: 20, backgroundColor: '#E9EEF5'},
  filterActive: {backgroundColor: '#172033'},
  filterText: {fontSize: 11, color: '#475569', fontWeight: '600'},
  filterTextActive: {color: '#FFFFFF'},
  listHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  sectionTitle: {fontSize: 18, fontWeight: '800', color: '#172033'},
  resultCount: {fontSize: 11, color: '#64748B'},
  backButton: {paddingVertical: 12},
  backText: {fontSize: 14, fontWeight: '700', color: '#2563EB'},
  detailTitle: {fontSize: 27, fontWeight: '800', color: '#172033', marginTop: 8, marginBottom: 18},
  detailPanel: {backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, borderWidth: 1, borderColor: '#E8ECF2', marginBottom: 24},
  recipient: {fontSize: 18, fontWeight: '800', color: '#172033', marginBottom: 8},
  muted: {fontSize: 12, color: '#64748B', lineHeight: 19},
  statusText: {fontSize: 13, fontWeight: '800', color: '#2563EB', marginTop: 14},
  detailLabel: {fontSize: 11, color: '#94A3B8', marginTop: 16},
  detailValue: {fontSize: 14, fontWeight: '700', color: '#334155', marginTop: 4},
  eventRow: {flexDirection: 'row', minHeight: 86},
  timeline: {width: 24, alignItems: 'center'},
  dot: {width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: '#CBD5E1', backgroundColor: '#F5F7FB', marginTop: 3},
  dotDone: {backgroundColor: '#2563EB', borderColor: '#2563EB'},
  line: {width: 2, flex: 1, backgroundColor: '#DCE3ED', marginVertical: 4},
  eventContent: {flex: 1, paddingBottom: 18},
  eventTitle: {fontSize: 14, fontWeight: '700', color: '#172033', marginBottom: 4},
  eventMeta: {fontSize: 10, color: '#94A3B8', marginTop: 5},
  empty: {padding: 24, backgroundColor: '#FFFFFF', borderRadius: 14, alignItems: 'center'},
  emptyTitle: {fontSize: 15, fontWeight: '700', color: '#172033', marginBottom: 6},
  disclaimer: {fontSize: 10, color: '#94A3B8', textAlign: 'center', marginTop: 20, lineHeight: 16},
});