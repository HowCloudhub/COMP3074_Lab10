import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DetailRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text selectable style={styles.value}>{value == null ? 'Not available' : String(value)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { marginBottom: 12 },
  label: { fontSize: 13, fontWeight: '700', color: '#334155' },
  value: { marginTop: 2, fontSize: 16, color: '#102A43' },
});
