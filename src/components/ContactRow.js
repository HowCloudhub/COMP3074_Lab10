import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function ContactRow({ user, onPress }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>{user.email}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 18, paddingVertical: 15, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  pressed: { backgroundColor: '#DDECF8' },
  name: { fontSize: 18, fontWeight: '600', color: '#102A43' },
  email: { marginTop: 4, color: '#475569' },
});
